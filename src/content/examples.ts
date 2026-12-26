export const examples = [
  {
    id: 'example-1',
    title: '模拟钢琴',
    prompt:
      '根据该制作工具包的指引和要求，制作一张宽度占四格的精美模拟钢琴卡片，点击琴键可发出对应音高的声音。视觉风格可参考工具包里的素材，不需要添加没有必要的小字说明，右上角加一个“Little Star”按钮，点击后自动弹奏小星星。直接交付一个可直接导入应用的 ZIP 文件放到我桌面即可，命名为“DIY_piano”。',
    preview: '/assets/examples/DIY_piano.jpg',
    alt: '四格模拟钢琴卡，月夜湖景下排列黑白琴键，右上角为 Little Star 播放按钮',
    layout: 'stacked',
  },
] as const
export type Example = (typeof examples)[number]
