const spans = [220, 456, 692];
const margin = 128;
const mobile = matchMedia('(max-width: 700px)');
const views = new Map();

function image(url) {
  const img = new Image();
  img.src = url;
  return img.decode().then(() => img);
}

const wallpaper = window.ehomeweiHeroSurface;
const maps = Promise.all(spans.map(async width => {
  const base = 'assets/widget-content/lens-' + width;
  const [displacement, light] = await Promise.all([
    image(base + '-displacement.png'), image(base + '-light.png')
  ]);
  return {width, displacement, light};
}));

function blurredWallpaper(img, view, row, blur) {
  const size = view.width + 2 * margin;
  const width = Math.ceil(size);
  const height = Math.ceil(row.height + 2 * margin);
  const crop = document.createElement('canvas');
  crop.width = width;
  crop.height = height;
  const ctx = crop.getContext('2d');
  const scale = mobile.matches
    ? Math.max(view.width / img.width, view.height / img.height)
    : view.width / img.width;
  const imageWidth = img.width * scale;
  const imageHeight = img.height * scale;
  const left = view.left - row.left + margin + (view.width - imageWidth) / 2;
  const top = view.top - row.top + margin + (mobile.matches ? (view.height - imageHeight) / 2 : 0);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, left, top, imageWidth, imageHeight);

  const cached = document.createElement('canvas');
  cached.width = width;
  cached.height = height;
  const output = cached.getContext('2d');
  output.fillStyle = '#000';
  output.fillRect(0, 0, width, height);
  output.filter = 'blur(' + blur + 'px)';
  output.drawImage(crop, 0, 0);
  return cached;
}

const vertexSource = `
attribute vec2 corner;
uniform vec4 rect;
uniform vec2 surface;
varying vec2 uv;
void main() {
  uv = corner;
  vec2 p = (rect.xy + corner * rect.zw) / surface;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
}`;

const fragmentSource = `
precision highp float;
uniform vec4 rect;
uniform vec2 sampleSize;
uniform float scale;
uniform float useLens;
uniform sampler2D backdrop;
uniform sampler2D displacement;
uniform sampler2D lighting;
varying vec2 uv;
void main() {
  float radius = 18.0 * scale;
  vec2 distanceToEdge = abs((uv - 0.5) * rect.zw) - (0.5 * rect.zw - radius);
  float distance = length(max(distanceToEdge, 0.0)) +
    min(max(distanceToEdge.x, distanceToEdge.y), 0.0) - radius;
  float alpha = 1.0 - smoothstep(-0.45, 0.45, distance);
  vec2 offset = (texture2D(displacement, uv).rg - vec2(128.0 / 255.0)) * 21.0 * scale * useLens;
  vec2 point = (rect.xy + uv * rect.zw + vec2(128.0) + offset) / sampleSize;
  vec3 color = mix(texture2D(backdrop, point).rgb, vec3(136.0 / 255.0), 0.16);
  color += (texture2D(lighting, uv).rgb * 1.2 - vec3(0.60235294116)) * useLens;
  gl_FragColor = vec4(clamp(color, 0.0, 1.0) * alpha, alpha);
}`;

function makeWebGL(canvas, artwork) {
  const gl = canvas.getContext('webgl', {alpha: true, antialias: false, depth: false});
  if (!gl) return null;
  function shader(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    return shader;
  }
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const uniforms = Object.fromEntries(['rect', 'surface', 'sampleSize', 'scale', 'useLens',
    'backdrop', 'displacement', 'lighting'].map(name => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(uniforms.backdrop, 0);
  gl.uniform1i(uniforms.displacement, 1);
  gl.uniform1i(uniforms.lighting, 2);

  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, 'corner');
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  function texture(surface) {
    const tex = gl.createTexture();
    upload(tex, surface);
    return tex;
  }
  function upload(tex, surface) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, surface);
  }
  const lens = new Map(artwork.map(a => [a.width, [texture(a.displacement), texture(a.light)]]));
  const frost = [gl.createTexture(), gl.createTexture()];
  return {
    resize(width, height, cached) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.surface, width, height);
      gl.uniform2f(uniforms.sampleSize, cached[0].width, cached[0].height);
      cached.forEach((surface, i) => upload(frost[i], surface));
    },
    paint(panes, offset, width) {
      gl.clear(gl.COLOR_BUFFER_BIT);
      let lastMap, lastFrost;
      for (const pane of panes) {
        const x = pane.x + offset;
        if (x >= width || x + pane.width <= 0) continue;
        const map = lens.get(pane.span || 220);
        if (map !== lastMap) {
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, map[0]);
          gl.activeTexture(gl.TEXTURE2);
          gl.bindTexture(gl.TEXTURE_2D, map[1]);
          lastMap = map;
        }
        if (pane.frost !== lastFrost) {
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, frost[pane.frost]);
          lastFrost = pane.frost;
        }
        gl.uniform4f(uniforms.rect, x, pane.y, pane.width, pane.height);
        gl.uniform1f(uniforms.scale, pane.scale);
        gl.uniform1f(uniforms.useLens, pane.span ? 1 : 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
  };
}

function makeCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  let backdrop, height;
  return {
    resize(width, cssHeight, cached) {
      height = cssHeight;
      backdrop = cached;
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    },
    paint(panes, offset, width) {
      ctx.clearRect(0, 0, width, height);
      for (const pane of panes) {
        const x = pane.x + offset;
        if (x >= width || x + pane.width <= 0) continue;
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(x, pane.y, pane.width, pane.height, 18 * pane.scale);
        ctx.clip();
        ctx.drawImage(backdrop[pane.frost], -margin, -margin);
        ctx.fillStyle = 'rgba(136,136,136,.16)';
        ctx.fillRect(x, pane.y, pane.width, pane.height);
        ctx.restore();
      }
    }
  };
}

class CarouselGlass {
  constructor(row, img, artwork) {
    this.row = row;
    this.img = img;
    this.track = row.querySelector('.track');
    this.wall = row.closest('#n5130-31853,.intro');
    let canvas = document.createElement('canvas');
    let renderer;
    try { renderer = makeWebGL(canvas, artwork); } catch { renderer = null; }
    if (!renderer) {
      canvas = document.createElement('canvas');
      renderer = makeCanvas(canvas);
    }
    canvas.className = 'glass-paint';
    canvas.setAttribute('aria-hidden', 'true');
    canvas.addEventListener('webglcontextlost', () => {
      this.stop();
      this.row.classList.remove('glass-projected');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.renderer = makeWebGL(canvas, artwork);
      this.layoutKey = '';
      this.refit();
      this.wake();
    });
    this.canvas = canvas;
    this.renderer = renderer;
    this.row.prepend(canvas);
    this.row.addEventListener('click', () => this.wake());
    this.intersection = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      if (this.visible) this.wake(); else this.stop();
    });
    this.intersection.observe(row);
  }

  refit() {
    const row = this.row.getBoundingClientRect();
    if (!row.width || !row.height) return;
    const wall = this.wall.getBoundingClientRect();
    const density = Math.min(devicePixelRatio, 1.5);
    this.left = row.left;
    this.animation = this.track.getAnimations()[0];
    const layoutKey = [row.width, row.height, wall.width, wall.height,
      wall.left - row.left, wall.top - row.top, density].map(n => n.toFixed(2)).join(',');
    if (layoutKey === this.layoutKey) return;
    this.layoutKey = layoutKey;
    const track = this.track.getBoundingClientRect();
    this.width = row.width;
    const panes = this.track.querySelectorAll('.widget-glass,.control-tile');
    this.panes = Array.from(panes, node => {
      const box = node.getBoundingClientRect();
      return {x: box.left - track.left, y: box.top - row.top, width: box.width, height: box.height,
        scale: box.width / node.offsetWidth, span: Number(node.dataset.span),
        frost: node.hasAttribute('data-frost') || node.classList.contains('control-tile') ? 1 : 0};
    });
    const scale = this.panes[0].scale;
    const cached = [40, 35].map(blur => blurredWallpaper(this.img, wall, row, blur * scale));
    this.canvas.width = Math.ceil(row.width * density);
    this.canvas.height = Math.ceil(row.height * density);
    this.renderer.resize(row.width, row.height, cached);
    this.row.classList.add('glass-projected');
    this.lastOffset = undefined;
  }

  paint = () => {
    this.frame = 0;
    if (!this.visible || document.hidden || !this.row.classList.contains('glass-projected')) return;
    const offset = this.track.getBoundingClientRect().left - this.left;
    if (offset !== this.lastOffset) {
      this.renderer.paint(this.panes, offset, this.width);
      this.lastOffset = offset;
    }
    if (this.animation?.playState === 'running') this.wake();
  };

  wake() {
    if (!this.frame && this.visible && !document.hidden) this.frame = requestAnimationFrame(this.paint);
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }
}

Promise.all([wallpaper, maps]).then(([img, artwork]) => {
  let active;
  function resize() {
    const row = document.querySelector((mobile.matches ? '.mobile' : '.stage') + ' .carousel');
    if (active?.row !== row) active?.stop();
    if (!views.has(row)) views.set(row, new CarouselGlass(row, img, artwork));
    active = views.get(row);
    active.refit();
    active.wake();
  }
  let lastLightUpdate = 0;
  window.addEventListener('hero-light-frame', () => {
    if (!active?.visible || performance.now() - lastLightUpdate < 400) return;
    lastLightUpdate = performance.now();
    active.layoutKey = '';
    active.refit();
    active.wake();
  });
  let resizeFrame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resize);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) active?.stop(); else active?.wake();
  });
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => active?.wake());
  resize();
}).catch(() => {
  // Keep the CSS glass fallback if projection cannot start.
});

