# EHOMEWEI 自定义组件开放平台

独立静态网站，工程版本 0.1.0。使用 Vue 3、TypeScript 和 Vite。开发、测试和生产构建无需 Electron、客户端仓库或私有包。

导航栏和“快速配置”区域的“下载工具包”按钮均下载 [Ehomewei-Card-Kit.zip](public/downloads/Ehomewei-Card-Kit.zip) 原包，页面显示 V0.20.3 和 12-25。“从示例开始”仅提供模拟钢琴 [DIY_piano.zip](public/downloads/DIY_piano.zip) 1.0.0 原包。下载由浏览器处理，是否询问保存位置由浏览器设置决定。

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

- `pnpm check:precommit` 依次执行格式、静态检查、单测、类型检查与构建、开发环境触控和生命周期、浏览器交互及视觉测试。先关闭占用 4173 的预览服务。
- `pnpm baseline:serve` 启动[原版对照](http://127.0.0.1:4176/)。
- `pnpm test:visual` 在构建后对比 12 种视口。对照页同步工具包版本与日期，示例区仅展示模拟钢琴，详见[视觉验收](doc/design/baseline.md)。原始基准单独使用 `pnpm baseline:update` 录制。
- `pnpm test:profile` 对比原版与生产构建的资源、动画、滚动和生命周期采样。结果保存在 artifacts/profile。

参阅[维护文档](doc/README.md)和[首轮验收记录](doc/acceptance.md)。提交和发布前请阅读 [AGENTS.md](AGENTS.md)。
