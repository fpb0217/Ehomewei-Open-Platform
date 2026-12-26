# 页面架构

站点从 index.html 加载 src/main.ts。入口依次加载 base、hero、website-layout 三份全局样式，将 Vue 挂载到 body，保留顶层 SVG、导航、两个 main 及状态提示的相邻关系。未加入额外布局容器。CSS 压缩会使部分半透明色发生舍入，生产构建保留原始透明度。

App 组合 Hero、功能展示、工具包、提示词、示例和页脚。桌面与移动端同时存在，通过原有 700px 媒体查询切换。桌面内容按 min(视口宽 × 0.94, 1680) / 1920 缩放，移动展示卡片按容器宽 / 600 缩放。

布局在特效前初始化。useEffects 用 AbortController 管理当前页面的事件、画布、观察器及动画清理。首屏优先沿用 WebGL2 着色器，保留 Canvas 渐变降级。首屏画布同时作为桌面轮播边缘的采样源。原始 SVG 位移贴图放在 VisualFilters，未在原版入口引用的 glass-projection.js 仅存放于 tools。

`src/styles/website-layout.css` 在 `body` 上绘制全宽渐变。首屏底色和 `.hero-fluid` 使用同一条渐变过渡，遮罩只作用于画布，保留轮播玻璃的采样效果。正常动效下，`body::before` 和 `body::after` 在内容后方随视口固定，通过 CSS 动画移动光晕，不接收指针事件。开启“减少动态效果”后，两层光晕不再生成，静态渐变保留。

组件通过 useActions 共享复制、提示和下载逻辑。复制优先使用 Clipboard API，失败时尝试临时文本框并在 finally 中释放。下载使用类型化资源 ID，空配置保持原提示。全站无后台请求依赖。

下载按钮通过带 `download` 属性的同源链接请求静态 ZIP，地址中的版本参数用于区分缓存。浏览器负责下载和保存，页面不申请本地文件读写权限。

useLocale 通过 Vue 注入语言状态，更新文档语言和标题。首次访问按 navigator.language 选择英文或中文，手动选择保存在 localStorage 的 ehomewei.platform.locale 中。存储不可用时仅在当前页切换。提示和控制中心开关由 Vue 根据当前状态重新显示，无需重载页面。

页面挂载后，useLocale 通过绝对 URL 动态导入静态预览模块。mountProductPreviews 按 700px 断点选择 .stage 或 .mobile，维护两组轮播、助手和滑块的 Shadow DOM。模块使用独立的 Vue 运行时，setLocale 调用客户端的 setAppLocale。站点卸载时 dispose 解除媒体查询监听并卸载各个预览，延迟完成的导入不会重新挂载。
