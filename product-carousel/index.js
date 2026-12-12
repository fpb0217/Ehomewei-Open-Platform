import { createApp, h, ref } from 'vue'
import { CardGlassFrame } from '@desktop/ui'
import { displayScheduleLocalDate } from '@desktop/contracts'
import { setAppLocale } from '@desktop/ui/i18n'
import AiAssistantCard from '@product-desktop/components/widgets/AiAssistantCard.vue'
import SystemSettingsSlider from '@product-desktop/components/widgets/SystemSettingsSlider.vue'
import EditableWidget from '@product-desktop/components/component-settings/EditableWidget.vue'
import ScheduleAgendaRuntimeCard from '@product-display/runtime/cards/ScheduleAgendaRuntimeCard.vue'
import { provideDisplayScheduleRuntime } from '@product-display/runtime/schedules/controller'
import { AGENDA_EXPANDED_WIDTH } from '@product-display/runtime/schedules/agenda'
import {
  BUILT_IN_QUICK_APP_DEFINITIONS,
  createDefaultQuickAppsSlots
} from '@product-desktop/models/quickApps'
import './style.css'

setAppLocale('zh-CN')

const cards = [
  ['weather', '天气'],
  ['todo', '待办'],
  ['browser-wide', '浏览器 三宽'],
  ['todo-details', '待办 双宽'],
  ['quick-apps', '快捷方式'],
  ['music-details', '音乐 双宽'],
  ['system-details', '系统参数 双宽'],
  ['system-settings', '控制中心'],
  ['stopwatch', '秒表'],
  ['music', '音乐 单宽'],
  ['calculator', '计算器'],
  ['schedule-calendar', '日历'],
  ['schedule-agenda', '日程 三宽'],
  ['timer', '计时器']
]

const quickAppsSlots = createDefaultQuickAppsSlots()
const quickAppsCatalog = BUILT_IN_QUICK_APP_DEFINITIONS.map((app) => ({
  ...app, sourceName: app.name, iconSource: 'favicon'
}))

function scheduleExamples() {
  const sunday = new Date()
  sunday.setDate(sunday.getDate() - sunday.getDay())
  return [
    [1, '代码审查', 540, 600, 'low'],
    [1, '产品需求评审', 630, 720, 'high'],
    [2, '1:1 面谈', 570, 600, 'medium'],
    [3, '日程设定', 630, 665, 'low'],
    [4, '项目进度讨论', 670, 710, 'medium'],
    [4, '设计评审', 730, 785, 'low'],
    [5, '发布准备', 540, 600, 'medium']
  ].map(([day, title, startMinute, endMinute, priority], index) => {
    const date = new Date(sunday)
    date.setDate(date.getDate() + day)
    return {
      id: String(index), title, startMinute, endMinute, priority,
      date: displayScheduleLocalDate(date), createdAt: sunday.toISOString()
    }
  })
}

const preview = {
  setup() {
    const readOnly = async () => { throw new Error('此处为只读组件预览') }
    provideDisplayScheduleRuntime({ items: ref(scheduleExamples()), add: readOnly, delete: readOnly })

    return () => h('div', { class: 'product-cards' }, cards.map(([id, name]) => {
      const component = id === 'schedule-agenda'
        ? h(CardGlassFrame, { width: AGENDA_EXPANDED_WIDTH / 2 }, {
          default: () => h(ScheduleAgendaRuntimeCard, { active: false, expanded: true, expandable: true })
        })
        : h(EditableWidget, { componentId: id, quickAppsSlots, quickAppsCatalog })
      return h('div', { key: id, role: 'img', 'aria-label': name, 'data-card': id }, [
        h('div', { inert: true }, [component])
      ])
    }))
  }
}

const breakpoint = matchMedia('(max-width: 700px)')
const mounted = new WeakSet()

function mountPreview(element, component, className) {
  if (mounted.has(element)) return
  mounted.add(element)
  const shadow = element.attachShadow({ mode: 'open' })
  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  const styleUrl = new URL(/* @vite-ignore */ './carousel.css', import.meta.url)
  styleUrl.search = new URL(import.meta.url).search
  stylesheet.href = styleUrl.href
  const host = document.createElement('div')
  host.className = className
  shadow.append(stylesheet, host)
  createApp(component).mount(host)
}

const assistantPreview = {
  render() {
    return h(AiAssistantCard, {
      greeting: '早上好，有什么可以帮您？',
      interactive: false
    })
  }
}

function showProductCards() {
  const root = document.querySelector(breakpoint.matches ? '.mobile' : '.stage')
  for (const set of root.querySelectorAll('.carousel .set')) {
    mountPreview(set, preview, 'product-carousel-mount')
  }
  for (const assistant of root.querySelectorAll('[data-assistant-demo]')) {
    mountPreview(assistant, assistantPreview, 'product-assistant-preview')
  }
  for (const slider of root.querySelectorAll('[data-slider-demo]')) {
    mountPreview(slider, {
      setup() {
        const value = ref(Number(slider.dataset.value))
        return () => h(SystemSettingsSlider, {
          label: slider.dataset.label,
          variant: slider.dataset.sliderDemo,
          modelValue: value.value,
          'onUpdate:modelValue': (nextValue) => { value.value = nextValue }
        })
      }
    }, 'product-slider-preview')
  }
}

breakpoint.addEventListener('change', showProductCards)
showProductCards()
