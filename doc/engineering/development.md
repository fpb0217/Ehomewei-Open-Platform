# 开发与内容维护

工程依赖由 pnpm-lock.yaml 锁定。图片和字体放在 `public/assets`，可下载的 ZIP 放在 `public/downloads`，路径相对站点根目录。保留原版 CSS 选择器优先级，未经视觉对照不要合并两套布局。公共交互放在 composables 或 services，展示组件使用 script setup 和严格类型。

## 内容修改

| 位置                      | 用途                                     |
| ------------------------- | ---------------------------------------- |
| src/content/messages.ts   | 中英文页面文案、控制中心、按钮和状态反馈 |
| src/content/toolkit.ts    | 工具包资源标识、展示版本、日期           |
| src/content/prompts.ts    | 默认提示词，保留换行                     |
| src/content/examples.ts   | 示例 ID、标题、图片、替代文本、复制内容  |
| src/content/features.ts   | 四项能力的标题及说明，顺序与展示图对应   |
| src/services/downloads.ts | 只维护核验过的资源地址                   |

新增示例时提供中英文两份文案，共用唯一 ID，单独确认图片与提示词。正文和剪贴板读取同一字符串。工具包版本、网站 package 版本和客户端提交分别维护。修改内容后检查两端实际换行、复制值和下载目标。

### 工具包

导航栏提供语言选择，“快速配置”使用 `toolkit` 下载配置。将原包保存到 `public/downloads/Ehomewei-Card-Kit.zip`。换包时读取包内 `ehomewei-custom-card/kit-info.json`，按以下步骤核对。

1. 在 `src/content/toolkit.ts` 中将版本显示为 `V` 加 `kitVersion`，日期取 `exportedAt` 的月日（`MM-DD`）。在 `src/services/downloads.ts` 中用不带 `V` 的版本作为下载地址的缓存参数。
2. 核验原包后，更新 `tests/unit/site.spec.ts` 中的 SHA-256、`tests/e2e/home.spec.ts` 中的下载和展示预期、`tests/visual/compare.mjs` 中的对照页文案。保留原版快照及哈希清单。
3. 在桌面和移动布局中分别用中文、英文验证下载文件名和内容。同步核对 README 和[发布前检查](release.md)中的版本与日期。

### 模拟钢琴

示例区仅展示模拟钢琴，使用 `stacked` 布局。标题行右侧放复制与下载按钮，下方依次显示提示词和完整预览。桌面端按固定坐标布局，增减示例时需同步调整示例区高度、页脚位置和 `.stage` 高度。

钢琴卡片与提示词面板在 `src/styles/website-layout.css` 中共用半透明底色和内描边。视觉测试通过 `tests/visual/piano.mjs` 从原版对照页同一布局的“系统控制能力”卡片读取这两项样式。调整外观时，在桌面和移动端确认页面光晕能透过卡片，且提示词仍清晰可读。

模拟钢琴使用制作目录中的 `work/original.zip`（1.0.0，四格），原样复制为 `public/downloads/DIY_piano.zip`。按包内 `manifest.json` 的 `preview` 字段取出 `tray.jpg`，原样保存为 `public/assets/examples/DIY_piano.jpg`。页面只加载静态图，按需请求 ZIP。更新时核对版本、图片尺寸、原包和图片的 SHA-256（见 `tests/unit/site.spec.ts`），同步更新 `src/services/downloads.ts` 和 `tests/e2e/home.spec.ts` 中的版本。若文案或布局有意变更，核对 `tests/visual/piano.mjs` 中的对照页和[视觉验收](../design/baseline.md)中的预期差异。

在桌面和移动布局下点击“下载组件 ZIP”，确认浏览器直接接管下载，文件名为 `DIY_piano.zip`。浏览器可以按个人设置询问保存位置。自动化测试检查下载地址、建议文件名和实际文件内容。

## 质量检查

分别使用 `pnpm format:check`、`pnpm lint`、`pnpm typecheck`、`pnpm test:unit`。浏览器测试使用 `pnpm test:dev` 和构建后的 `pnpm test:e2e`。ESLint 零警告，格式例外限于静态资产、继承的 CSS、原始绘图素材与工具。执行 `pnpm check:precommit` 前安装 Playwright 浏览器。

GitHub Actions 在 push 和 pull_request 时以只读权限运行完整检查。失败时上传测试与截图证据，不部署。CI 在 Ubuntu 上运行，本地 Windows 还会额外检查 Edge。视觉对照在同一环境中渲染原版与当前版。
