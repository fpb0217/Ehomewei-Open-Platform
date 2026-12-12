import './styles/base.css'
import './styles/hero.css'
import './styles/website-layout.css'
import { createApp } from 'vue'
import App from './App.vue'
createApp(App).mount(document.body)

// The immutable preview module discovers its own shadow hosts after Vue mounts.
const preview = document.createElement('script')
preview.type = 'module'
preview.src = '/assets/product-carousel/carousel.js?preview=feature-demos'
document.head.append(preview)
