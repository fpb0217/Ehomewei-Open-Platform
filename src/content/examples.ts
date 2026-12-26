const piano = {
  id: 'example-1',
  preview: '/assets/examples/DIY_piano.jpg',
  layout: 'stacked',
} as const
export const examples = [
  {
    ...piano,
    title: '模拟钢琴',
    prompt:
      '根据该制作工具包的指引和要求，制作一张宽度占四格的精美模拟钢琴卡片，点击琴键可发出对应音高的声音。视觉风格可参考工具包里的素材，不需要添加没有必要的小字说明，右上角加一个“Little Star”按钮，点击后自动弹奏小星星。直接交付一个可直接导入应用的 ZIP 文件放到我桌面即可，命名为“DIY_piano”。',
    alt: '四格模拟钢琴卡，月夜湖景下排列黑白琴键，右上角为 Little Star 播放按钮',
  },
] as const
export const englishExamples = [
  {
    ...piano,
    title: 'Piano',
    prompt:
      'Follow the kit guidelines to build a piano widget four slots wide. Play the correct note when each key is pressed. Match the kit style and skip extra labels. Add a "Little Star" button at the top right to play "Twinkle, Twinkle, Little Star". Save the ready-to-import ZIP to my desktop as DIY_piano.zip.',
    alt: 'Four-slot piano with black and white keys against a moonlit lake and a Little Star button at the top right',
  },
] as const
export type Example = (typeof examples | typeof englishExamples)[number]
