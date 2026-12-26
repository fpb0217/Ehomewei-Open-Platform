import { createApp, h, ref, computed } from 'vue'
import { CardGlassFrame } from '@desktop/ui'
import { displayScheduleLocalDate } from '@desktop/contracts'
import { appLocale, setAppLocale, t } from '@desktop/ui/i18n'
import { MESSAGES } from '@product-messages'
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

const english = computed(() => appLocale.value === 'en-US')

// Only the standalone preview's copy of the client dictionary is affected.
const compactEnglish = {
  'common.sampleTechDeptMeeting': 'Team meeting',
  'common.sampleSubmitCompetitorAnalysis': 'Submit analysis',
  'common.sampleAttendProductReviewMeeting': 'Product review',
  'common.sampleReplyClientProjectEmails': 'Reply to clients',
  'common.sampleSendCooperationInvite': 'Invite Prof. Li to collaborate',
  'schedule.sampleClientPlanDiscussion': 'Client proposal',
  'common.sampleGuangdongShenzhen': 'Shenzhen',
  'common.tomorrow': 'Tmr',
  'common.dayAfterTomorrow': 'In 2d',
  'common.partlyCloudy': 'Cloudy',
  'weather.lowest': 'Low ',
  'weather.highest': 'High '
}
for (const [key, en] of Object.entries(compactEnglish)) MESSAGES[key].en = en

const cards = [
  ['weather', '天气', 'Weather'],
  ['todo', '待办', 'To-do'],
  ['browser-wide', '浏览器 三宽', 'Browser'],
  ['todo-details', '待办 双宽', 'Task details'],
  ['quick-apps', '快捷方式', 'Shortcuts'],
  ['music-details', '音乐 双宽', 'Music and lyrics'],
  ['system-details', '系统参数 双宽', 'System stats'],
  ['system-settings', '控制中心', 'Control Center'],
  ['stopwatch', '秒表', 'Stopwatch'],
  ['music', '音乐 单宽', 'Music'],
  ['calculator', '计算器', 'Calculator'],
  ['schedule-calendar', '日历', 'Calendar'],
  ['schedule-agenda', '日程 三宽', 'Weekly schedule'],
  ['timer', '计时器', 'Timer']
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
    const readOnly = async () => { throw new Error('Read-only preview') }
    provideDisplayScheduleRuntime({ items: ref(scheduleExamples()), add: readOnly, delete: readOnly })

    return () => h('div', { class: 'product-cards', lang: appLocale.value }, cards.map(([id, name, enName]) => {
      // Keep the original Chinese expanded agenda. The client's English editor preview
      // supplies the Day / Week toolbar, dates, event titles and scrolling indicators.
      const component = id === 'schedule-agenda' && !english.value
        ? h(CardGlassFrame, { width: AGENDA_EXPANDED_WIDTH / 2 }, {
          default: () => h(ScheduleAgendaRuntimeCard, { active: false, expanded: true, expandable: true })
        })
        : h(EditableWidget, { componentId: id, quickAppsSlots, quickAppsCatalog })
      return h('div', { key: id, role: 'img', 'aria-label': english.value ? enName : name, 'data-card': id }, [
        h('div', { inert: true }, [component])
      ])
    }))
  }
}

const breakpoint = matchMedia('(max-width: 700px)')
const mounted = new Map()

function mountPreview(element, component, className) {
  if (mounted.has(element)) return
  const shadow = element.shadowRoot ?? element.attachShadow({ mode: 'open' })
  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  const styleUrl = new URL(/* @vite-ignore */ './carousel.css', import.meta.url)
  styleUrl.search = new URL(import.meta.url).search
  stylesheet.href = styleUrl.href
  const host = document.createElement('div')
  host.className = className
  shadow.replaceChildren(stylesheet, host)
  const app = createApp(component)
  app.mount(host)
  mounted.set(element, app)
}

const assistantPreview = {
  render() {
    return h(AiAssistantCard, {
      greeting: english.value ? 'How can I help?' : t('assistant.goodMorningHowCanIHelp'),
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
          label: t(slider.dataset.sliderDemo === 'brightness' ? 'knob.brightness' : 'knob.volume'),
          variant: slider.dataset.sliderDemo,
          modelValue: value.value,
          'onUpdate:modelValue': (nextValue) => { value.value = nextValue }
        })
      }
    }, 'product-slider-preview')
  }
}

export function mountProductPreviews(locale) {
  setAppLocale(locale)
  breakpoint.addEventListener('change', showProductCards)
  showProductCards()
  return {
    setLocale: setAppLocale,
    dispose() {
      breakpoint.removeEventListener('change', showProductCards)
      for (const [element, app] of mounted) {
        app.unmount()
        element.shadowRoot.replaceChildren()
      }
      mounted.clear()
    }
  }
}
