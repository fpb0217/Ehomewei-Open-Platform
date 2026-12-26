# 产品预览维护

日常站点直接使用 public/assets/product-carousel 下的静态文件，无需客户端。初次核验于 2026-12-12，原始构建日期和客户端提交未知。客户端当前 HEAD 不能证明旧资源的来源。

| 文件         | 初始 SHA-256                                                     |
| ------------ | ---------------------------------------------------------------- |
| carousel.js  | 8CE5E958B9C6505AC3CF6F6F7A470E42DEB525A701545D8D0890BD39E15FBF97 |
| carousel.css | 2553FFC34FC0C657D9DEE08D784CFB4488D2B97A86E6DEA8087233E211D5540A |

## 双语预览

2026-12-26 从客户端的干净历史版本 cddf52ac0cc7fac5723b3a651df7c797cbf95577 导出源码，使用桌面客户端 47cb0ccd90fd433ece80d222573d3b0514517090 已安装的依赖手动构建（Vue 3.5.41、Vite 7.3.6）。该版本保留原站图片、字体和图标，避免引入后续组件改版。仅 JS、CSS 内容变化。

| 文件         | 当前 SHA-256                                                     |
| ------------ | ---------------------------------------------------------------- |
| carousel.js  | 449F33248EE951E542E43FC269E4D273E561ED85CA261F2212044E63E170CE20 |
| carousel.css | C04C98F6C5C80AF24E90AAF53E27D1882963283EEF11A7FF0CF2CC3DA13869EE |

14 项轮播使用客户端语言包。手动构建时，PostCSS 将依赖 html 语言属性的组件选择器定位到 Shadow DOM 中带有 lang 的 .product-cards，使英文日程及系统控件沿用客户端的专用样式。中文周日程保留原三格展开视图，英文采用 EditableWidget 内的两格 SchedulePageAgenda，显示 Day、Week 和 Add Schedule。两种语言卡片高度不变。工具中的 compactEnglish 只缩短独立预览包内的天气、待办示例，助手使用简短问候。四个展示区中的滑块和助手来自客户端，天气玻璃堆叠、数据条目和控制中心外框沿用站点演示。DataPreview 保留中文截图，英文按相同裁切位置和尺寸展示设置页示意。

## 按需更新

1. 在已获授权且安装过依赖的客户端检出目录中确定版本，记录实际 SHA、工作区修改及日期。修改 tools/product-carousel 的挂载源码或样式。
2. 仅在需要更新时执行 `pnpm preview:rebuild "C:\path\to\client"`。脚本显式读取客户端 Vite 配置和 Vue 依赖，需要可信检出目录。脚本清空并重建 artifacts/product-carousel，不覆盖站点正式资源。
3. 检查 CSS、脚本及引用图片和字体，核对包内不包含 Electron、设备访问、密钥和未批准公开的内容。在受控变更中整体替换 public/assets/product-carousel，更新 src/composables/useLocale.ts 的预览缓存标识及本文件的来源、哈希。不要单独替换 JS。
4. 构建并对照桌面和手机，检查两组轮播、助手、滑块、暂停和断点往返。确认预期差异后再交付。保留可回退的上个版本。

预览使用原生动态导入，避免 Vite 将公共目录内的成品视作模块源码。站点 CI 不执行手动更新。
