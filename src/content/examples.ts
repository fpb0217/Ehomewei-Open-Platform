import { defaultPrompt } from './prompts'
export const examples = [
  {
    id: 'example-1',
    title: '会议快捷卡',
    prompt: defaultPrompt,
    preview: '/assets/figma-update/example-1.png',
    alt: '计算器组件静态示意',
  },
  {
    id: 'example-2',
    title: '会议快捷卡',
    prompt: defaultPrompt,
    preview: '/assets/figma-update/example-2.png',
    alt: '计算器组件静态示意',
  },
] as const
export type Example = (typeof examples)[number]
