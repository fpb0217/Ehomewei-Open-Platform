// DeepSeek Harness background shader, as delivered by the public Harness page.
const harnessShaders = [
  '#version 300 es\nin vec4 a_position;\nvoid main() { gl_Position = a_position; }\n',
  '#version 300 es\nprecision mediump float;\nuniform vec2 u_loop1, u_loop2, u_loop3, u_loop4;\nuniform vec2 u_resolution;\nuniform vec2 u_grainResolution;\nconst vec3 u_c1=vec3(0.);\nconst vec3 u_c2=vec3(0.);\nconst vec3 u_c3=vec3(32.,74.,126.)/255.;\nconst vec3 u_c4=vec3(206.,200.,187.)/255.;\nconst vec3 u_c5=vec3(0.);\nconst float u_scale=1.2;\nconst vec2 u_offset=vec2(-1.24,-.48);\nconst float u_grain=.005;\nconst vec2 u_lightPos=vec2(.89,.46);\nuniform float u_lightCore;\nuniform float u_lightHalo;\nconst float u_vignette=.38;\nconst float u_bloomThreshold=.61;\nconst float u_bloomRange=.18;\nconst float u_bloomStrength=.4;\nout vec4 fragColor;\n\nvec3 mod289v3(vec3 x){return x-floor(x*(1./289.))*289.;}\nvec4 mod289v4(vec4 x){return x-floor(x*(1./289.))*289.;}\nvec4 permute(vec4 x){return mod289v4(((x*34.)+1.)*x);}\nvec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}\n\nfloat snoise(vec3 v){\n  const vec2 C=vec2(1./6.,1./3.);\n  const vec4 D=vec4(0.,.5,1.,2.);\n  vec3 i=floor(v+dot(v,C.yyy));\n  vec3 x0=v-i+dot(i,C.xxx);\n  vec3 g=step(x0.yzx,x0.xyz);\n  vec3 l=1.-g;\n  vec3 i1=min(g.xyz,l.zxy);\n  vec3 i2=max(g.xyz,l.zxy);\n  vec3 x1=x0-i1+C.xxx;\n  vec3 x2=x0-i2+C.yyy;\n  vec3 x3=x0-D.yyy;\n  i=mod289v3(i);\n  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));\n  float n_=.142857142857;\n  vec3 ns=n_*D.wyz-D.xzx;\n  vec4 j=p-49.*floor(p*ns.z*ns.z);\n  vec4 x_=floor(j*ns.z);\n  vec4 y_=floor(j-7.*x_);\n  vec4 x=x_*ns.x+ns.yyyy;\n  vec4 y=y_*ns.x+ns.yyyy;\n  vec4 h=1.-abs(x)-abs(y);\n  vec4 b0=vec4(x.xy,y.xy);\n  vec4 b1=vec4(x.zw,y.zw);\n  vec4 s0=floor(b0)*2.+1.;\n  vec4 s1=floor(b1)*2.+1.;\n  vec4 sh=-step(h,vec4(0.));\n  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;\n  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;\n  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);\n  vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);\n  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));\n  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;\n  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);\n  m=m*m;\n  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));\n}\n\nfloat hash(vec2 p){\n  vec3 p3=fract(vec3(p.xyx)*.1031);\n  p3+=dot(p3,p3.yzx+33.33);\n  return fract((p3.x+p3.y)*p3.z);\n}\n\nfloat fbm(vec3 p){\n  float v=0.,amp=.6;vec3 shift=vec3(100.);\n  for(int i=0;i<1;i++){v+=amp*snoise(p);p=p*2.+shift;amp*=.4;}\n  return v;\n}\n\nfloat fluidNoise(vec2 uv){\n  float n1=fbm(vec3(uv*.6,0.) + vec3(u_loop1.y,0.,u_loop1.x));\n  float n2=fbm(vec3(uv*.6+5.2,1.3) + vec3(0.,u_loop1.y,u_loop1.x));\n  vec2 w1=vec2(n1,n2)*.6;\n  float n3=fbm(vec3((uv+w1)*.7+1.7,3.1) + vec3(u_loop2.y,0.,u_loop2.x));\n  float n4=fbm(vec3((uv+w1)*.7+9.2,5.7) + vec3(0.,u_loop2.y,u_loop2.x));\n  vec2 w2=vec2(n3,n4)*.5;\n  return fbm(vec3((uv+w1+w2)*.5,0.) + vec3(u_loop3.y,0.,u_loop3.x));\n}\n\nvec2 curlish(vec2 uv){\n  float eps=.02;\n  float n=snoise(vec3(uv*.8,0.) + vec3(0.,u_loop3.y,u_loop3.x));\n  float nx=snoise(vec3((uv+vec2(eps,0.))*.8,0.) + vec3(0.,u_loop3.y,u_loop3.x));\n  float ny=snoise(vec3((uv+vec2(0.,eps))*.8,0.) + vec3(0.,u_loop3.y,u_loop3.x));\n  return vec2(-(ny-n)/eps,(nx-n)/eps)*.003;\n}\n\nvoid main(){\n  float aspect=u_resolution.x/u_resolution.y;\n  vec2 uv=gl_FragCoord.xy/u_resolution;\n  vec2 suv=vec2(uv.x*aspect, uv.y) * u_scale + u_offset;\n\n  vec2 curl=curlish(suv);\n  vec2 uvD=suv+curl*12.;\n  float f=fluidNoise(uvD);\n  float swirl=snoise(vec3(uvD*.8+f*1.5,0.) + vec3(u_loop4.y,0.,u_loop4.x))*.5+.5;\n  float n=f*.5+.5;\n  vec3 col=mix(u_c1,u_c2,smoothstep(.2,.5,n));\n  col=mix(col,u_c3,smoothstep(.35,.65,n+swirl*.25));\n  col=mix(col,u_c4,smoothstep(.6,.85,swirl)*.55);\n  col=mix(col,u_c5,smoothstep(.5,.8,n*swirl)*.35);\n\n  if(u_grain>0.0){\n    vec2 flowOffset = (uvD - suv) * u_grainResolution.y;\n    vec2 gp = floor((uv * u_grainResolution + flowOffset) / 5.0);\n    float gr=hash(gp)*2.-1.;\n    col+=gr*u_grain;\n  }\n\n  // Self-luminance bloom: bright fluid regions become their own light spots,\n  // so glow follows the flow and mouse disturbance instead of a fixed point\n  float luma=dot(col,vec3(.299,.587,.114));\n  float bloom=smoothstep(u_bloomThreshold-u_bloomRange,u_bloomThreshold+u_bloomRange,luma);\n  col+=(col*.85+vec3(.15,.145,.13))*bloom*u_bloomStrength;\n\n  // Virtual light source: soft warm core (same side as helm lighting)\n  float ld=length((uv-u_lightPos)*vec2(aspect,1.));\n  float core=exp(-ld*ld*4.5);\n  float halo=exp(-ld*1.8);\n  col+=vec3(1.,.97,.9)*core*u_lightCore+vec3(.72,.8,1.)*halo*u_lightHalo;\n\n  float vig=1.-smoothstep(.35,.75,length(uv-.5));\n  col=mix(col*(1.-u_vignette),col,vig);\n  fragColor=vec4(col,1.);\n}\n',
]
// Render the reference effect at the size of this site's hero. The composited
// canvas is also the source used by the carousel glass renderer.
export function initializeHero(signal: AbortSignal) {
  const surface = document.createElement('canvas')
  surface.className = 'hero-fluid'
  surface.setAttribute('aria-hidden', 'true')

  const output = surface.getContext('2d')!
  const buffer = document.createElement('canvas')
  const gl = buffer.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  })
  let program: WebGLProgram | null = null
  if (gl) {
    program = gl.createProgram()!
    for (const [index, source] of harnessShaders.entries()) {
      const shader = gl.createShader(index ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
      gl.deleteShader(shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) program = null
  }
  const timeScale = 1.44
  const periods = [3000, 3300, 3900, 4200]
  const speeds = [0.0102, 0.0085, 0.17 * 0.04, 0.17 * 0.035]
  let loops: (WebGLUniformLocation | null)[] = [],
    resolution: WebGLUniformLocation | null = null,
    grainResolution: WebGLUniformLocation | null = null
  if (program && gl) {
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const uniform = (name: string) => gl.getUniformLocation(program!, name)
    loops = periods.map((_, i) => uniform('u_loop' + (i + 1)))
    resolution = uniform('u_resolution')
    grainResolution = uniform('u_grainResolution')
    const coarse = matchMedia('(hover: none), (pointer: coarse)').matches
    gl.uniform1f(uniform('u_lightCore'), coarse ? 0 : 0.14)
    gl.uniform1f(uniform('u_lightHalo'), coarse ? 0 : 0.2)
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let hero: HTMLElement,
    mask: CanvasGradient,
    frame = 0,
    time = 0,
    last = 0,
    due = 0,
    visible = true
  function draw(now: number) {
    frame = 0
    if (document.hidden || !visible) return
    if (now >= due || motion.matches) {
      if (last && !motion.matches) time += (Math.min(now - last, 100) / 1000) * timeScale
      last = now
      due = now + 1000 / 30 - (Math.max(0, now - due) % (1000 / 30))
      if (program && gl && !gl.isContextLost()) {
        periods.forEach((period, i) => {
          const angle = ((time % period) / period) * 2 * Math.PI
          const radius = (speeds[i] * period) / (2 * Math.PI)
          gl.uniform2f(loops[i], radius * Math.sin(angle), radius * (1 - Math.cos(angle)))
        })
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
        output.drawImage(buffer, 0, 0)
      } else {
        output.save()
        output.scale(surface.width, surface.height)
        output.translate(0.89, 0.46)
        output.scale(1.26, 0.85)
        const gradient = output.createRadialGradient(0, 0, 0, 0, 0, 1)
        gradient.addColorStop(0, '#777f89')
        gradient.addColorStop(0.35, '#204a7e')
        gradient.addColorStop(0.75, '#000')
        output.fillStyle = gradient
        output.fillRect(-2, -2, 4, 4)
        output.restore()
      }
      output.fillStyle = mask
      output.fillRect(0, 0, surface.width, surface.height)
      window.dispatchEvent(new Event('hero-light-frame'))
    }
    if (program && !motion.matches) frame = requestAnimationFrame(draw)
  }
  function wake() {
    if (signal.aborted) return
    cancelAnimationFrame(frame)
    last = 0
    due = 0
    frame = requestAnimationFrame(draw)
  }
  function fit() {
    const next = document.querySelector<HTMLElement>(
      innerWidth <= 700 ? '.mobile .intro' : '#n5130-31853',
    )!
    if (next !== hero) {
      if (hero) observer.unobserve(hero)
      hero = next
      hero.prepend(surface)
      observer.observe(hero)
      visible = true
    }
    const rect = hero.getBoundingClientRect()
    const ratio = Math.min(devicePixelRatio, 1.5)
    const w = Math.max(1, rect.width * ratio),
      h = Math.max(1, rect.height * ratio)
    const scale = Math.min(1, 1400 / w, Math.sqrt(1e6 / (w * h)))
    surface.width = buffer.width = Math.max(1, Math.floor(w * scale))
    surface.height = buffer.height = Math.max(1, Math.floor(h * scale))
    mask = output.createLinearGradient(0, 0, 0, surface.height)
    mask.addColorStop(0, 'rgba(0,0,0,0.011765)')
    mask.addColorStop(0.0898, 'rgba(0,0,0,.090196)')
    mask.addColorStop(1, '#000')
    if (program && gl) {
      gl.viewport(0, 0, buffer.width, buffer.height)
      gl.uniform2f(resolution, buffer.width, buffer.height)
      gl.uniform2f(grainResolution, w, h)
    }
    surface.dataset.renderer = program ? 'webgl2' : 'gradient'
    scrollBlur()
    wake()
  }
  function scrollBlur() {
    if (hero) {
      const r = hero.getBoundingClientRect()
      surface.style.setProperty(
        '--scroll-blur',
        (motion.matches ? 0 : 20 * Math.min(1, Math.max(0, -r.top / r.height) / 0.6)) + 'px',
      )
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.target === hero) visible = e.isIntersecting
    wake()
  })
  fit()
  addEventListener('resize', fit, { signal })
  addEventListener('scroll', scrollBlur, { passive: true, signal })
  document.addEventListener('visibilitychange', wake, { signal })
  motion.addEventListener(
    'change',
    () => {
      scrollBlur()
      wake()
    },
    { signal },
  )
  signal.addEventListener(
    'abort',
    () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      surface.remove()
      gl?.getExtension('WEBGL_lose_context')?.loseContext()
    },
    { once: true },
  )
  return surface
}
