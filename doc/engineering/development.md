# 开发与内容维护

工程依赖由 pnpm-lock.yaml 锁定。静态资源放在 public/assets，路径相对站点根目录。保留原版 CSS 选择器优先级，未经视觉对照不要合并两套布局。公共交互放在 composables 或 services，展示组件使用 script setup 和严格类型。

## 内容修改

| 位置                      | 用途                                    |
| ------------------------- | --------------------------------------- |
| src/content/toolkit.ts    | 工具包资源标识、展示版本、日期          |
| src/content/prompts.ts    | 默认提示词，保留换行                    |
| src/content/examples.ts   | 示例 ID、标题、图片、替代文本、复制内容 |
| src/content/features.ts   | 四项能力的标题及说明，顺序与展示图对应  |
| src/services/downloads.ts | 只维护核验过的资源地址                  |

新增示例时使用唯一 ID，单独确认图片与提示词。当前示例沿用默认提示词，可按需独立赋值。正文和剪贴板读取同一字符串。工具包版本、网站 package 版本和客户端提交分别维护。修改内容后检查两端实际换行、复制值和下载目标。

## 质量检查

分别使用 `pnpm format:check`、`pnpm lint`、`pnpm typecheck`、`pnpm test:unit`。浏览器测试使用 `pnpm test:dev` 和构建后的 `pnpm test:e2e`。ESLint 零警告，格式例外限于静态资产、继承的 CSS、原始绘图素材与工具。执行 `pnpm check:precommit` 前安装 Playwright 浏览器。

GitHub Actions 在 push 和 pull_request 时以只读权限运行完整检查。失败时上传测试与截图证据，不部署。Linux 和 Windows 各自在相同环境中渲染原版与当前版。
