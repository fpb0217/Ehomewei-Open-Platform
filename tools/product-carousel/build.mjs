import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const site = fileURLToPath(new URL('../../', import.meta.url))
if (!process.argv[2]) throw new Error('请显式提供客户端仓库路径')
const product = resolve(process.argv[2])
const display = resolve(product, 'apps/display')
const desktop = resolve(product, 'apps/desktop/src/renderer/src')
const requireFromDisplay = createRequire(resolve(display, 'package.json'))
const viteEntry = resolve(dirname(requireFromDisplay.resolve('vite/package.json')), 'dist/node/index.js')
const { build, loadConfigFromFile } = await import(pathToFileURL(viteEntry))
const { config } = await loadConfigFromFile(
  { command: 'build', mode: 'production' },
  resolve(display, 'vite.config.ts')
)

await build({
  configFile: false,
  root: site,
  base: './',
  publicDir: false,
  plugins: config.plugins.filter((plugin) => plugin.name === 'vite:vue'),
  // The document's html element is outside each preview's shadow root.
  css: {
    postcss: {
      plugins: [{
        postcssPlugin: 'preview-locale',
        Rule(rule) {
          rule.selector = rule.selector.replace(/\bhtml(?=(?::is\()?\[lang=)/g, '.product-cards')
        }
      }]
    }
  },
  resolve: {
    alias: [
      ...config.resolve.alias,
      { find: '@product-messages', replacement: resolve(product, 'packages/ui/src/i18n/messages.ts') },
      { find: '@product-display', replacement: resolve(display, 'src') },
      { find: '@product-desktop', replacement: desktop },
      { find: 'vue', replacement: requireFromDisplay.resolve('vue/dist/vue.runtime.esm-bundler.js') },
      { find: /^@desktop\/ui$/, replacement: resolve(product, 'packages/ui/src/index.ts') },
      { find: /^@desktop\/contracts$/, replacement: resolve(product, 'packages/contracts/src/index.ts') },
      { find: /^@desktop\/ui\/i18n$/, replacement: resolve(product, 'packages/ui/src/i18n/index.ts') }
    ],
    dedupe: []
  },
  build: {
    outDir: resolve(site, 'artifacts/product-carousel'),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      input: resolve(site, 'tools/product-carousel/index.js'),
      output: {
        entryFileNames: 'carousel.js',
        assetFileNames: (asset) => asset.names.some((name) => name.endsWith('.css'))
          ? 'carousel.css'
          : '[name]-[hash][extname]'
      }
    }
  }
})
