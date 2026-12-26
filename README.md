# EHOMEWEI 自定义组件开放平台

独立静态网站，工程版本 0.1.0。使用 Vue 3、TypeScript 和 Vite。开发、测试和生产构建无需 Electron、客户端仓库或私有包。

右上角可切换中文 / English。首次访问时英文浏览器默认使用英文，其他语言默认使用中文。手动选择保存在当前浏览器，禁用本地存储时仅对当前页面生效。轮播、四个功能区、提示词和复制内容同步切换。

首屏流光在轮播下方过渡到深蓝背景，光晕缓慢移动，透过功能卡片和模拟钢琴卡片延伸至页脚。系统开启“减少动态效果”时，下方背景保持静止。

通过“快速配置”区域的“下载工具包”（英文为 Get toolkit）下载 [Ehomewei-Card-Kit.zip](public/downloads/Ehomewei-Card-Kit.zip) 原包，页面显示 V0.20.3 和 12-25。“从示例开始”仅提供模拟钢琴 [DIY_piano.zip](public/downloads/DIY_piano.zip) 1.0.0 原包。下载由浏览器处理，是否询问保存位置由浏览器设置决定。

## 本地开发

使用 Node.js 24（项目范围为 >=22 <25，需满足 Vite 版本要求）、pnpm 11.16.0 和系统 tar。首次使用时运行

```bash
pnpm install --frozen-lockfile
pnpm exec playwright install chromium firefox webkit
pnpm dev
```

访问 [开发服务器](http://127.0.0.1:5173/)。如果 5173 被占用，以终端打印的实际端口为准。Windows 浏览器测试还使用已安装的 Edge。

```bash
pnpm build
pnpm preview
```

[生产预览](http://127.0.0.1:4173/) 使用 dist。部署时将该目录放在站点根路径。开发预览和生产预览均只绑定本机。

## 验收

双语轮播已更新。涉及原版对照的命令（包括 `pnpm check:precommit`）需要包含原版文件树的 Git 检出目录。建议完整克隆仓库。日常开发和生产构建仍只需站点自身的文件和依赖。

- `pnpm check:precommit` 依次执行格式、静态检查、单测、类型检查与构建、开发环境触控和生命周期、浏览器交互及视觉测试。先关闭占用 4173 的预览服务。
- `pnpm baseline:serve` 启动[原版对照](http://127.0.0.1:4176/)。
- `pnpm test:visual` 在构建后对比 12 种视口。中文对照页同步首屏至页脚的深蓝渐变、语言选择框、移动端横向裁剪、工具包版本与日期，示例区仅展示模拟钢琴，详见[视觉验收](doc/design/baseline.md)。原始基准单独使用 `pnpm baseline:update` 录制。
- `pnpm test:profile` 在中文环境下对比原版与生产构建的资源、动画、滚动和生命周期采样。结果保存在 artifacts/profile。

参阅[维护文档](doc/README.md)和[首轮验收记录](doc/acceptance.md)。提交和发布前请阅读 [AGENTS.md](AGENTS.md)。
