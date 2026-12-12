# 原版与视觉验收

原始交付 EHOMEWEI-开放平台-前端源码.zip 共 288 个文件，展开后 32,062,594 字节。ZIP 的 SHA-256 为 `BB35B557E224130FD99F3FA4B50B5E0FA59B82D1B002A107CED7524ADAF25D53`。逐文件清单见 [original.sha256](../../tests/visual/original.sha256)。

原始入口先放置全局内联 CSS，再引用 hero.css 和 website-layout.css。hero.js 建立首屏资源，随后是 SVG 滤镜、产品预览 module、延迟执行的边缘渐隐与交互脚本。页面末尾内联缩放、暂停、提示、跳转、下载和复制。产品预览在 Shadow DOM 内加载自己的 CSS。原版没有引用 glass-projection.js。

## 恢复和录制

1. `pnpm baseline:serve` 通过 git archive 从 Git 树 `26395b7e31e97f8f48d709effbf68adbfc35a431` 恢复原始文件至临时目录并启动 4176。该标识为文件树对象。在没有该 Git 对象的导出目录下，工具解开仅包含原始非资产文件的 original-source.tar.gz，复用 public/assets，并核对全部 288 项 SHA-256。资产未来升级后应保留完整 Git 历史。
2. 完成浏览器安装后，显式运行 `pnpm baseline:update` 从原始入口录制。普通 `pnpm test:visual` 不覆盖 original。无已存基准时自动在 reference 目录生成当次原版对照。current 存放当次生产构建截图。
3. 浏览器环境按系统及 Chromium 版本隔离，固定中文、上海时区、日期、sRGB、设备像素比 1 和减少动态效果。静态测试关闭 GPU 加速，等待图片、字体和预览挂载，暂停页面与 Shadow DOM 动画。比较所有 RGBA 像素、元素边界、字体、行高与颜色。差异写为 diff 图片，不屏蔽动态区域。
4. 在 1440 和 390 两种宽度追加导航、首屏、轮播、功能区、工具包、提示词、示例、页脚分区截图。全页还覆盖 2560、1920、1366、1024、768、701、700、699、430、360。
5. 另行运行 `pnpm test:profile` 在正常运动模式比较 WebGL 渲染、动画周期、滚动关键帧、前后台冻结恢复及反复跨越断点。记录预热后 15 秒内的主线程任务耗时、事件监听数量与 JS 堆。测量只用于发现异常。

PowerShell 下录制原版交互使用 `$env:ORIGINAL='1'; pnpm test:e2e; Remove-Item Env:ORIGINAL`。录制生产版使用 `$env:RECORD='1'; pnpm test:e2e; Remove-Item Env:RECORD`。原版录像保存到 artifacts/original-interactions，生产录像在 test-results，后一次运行会清空对应测试输出。需长期保留的证据先复制到独立目录。
