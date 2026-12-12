# 产品预览维护

日常站点直接使用 public/assets/product-carousel 下的静态文件，无需客户端。初次核验于 2026-12-12，原始构建日期和客户端提交未知。客户端当前 HEAD 不能证明旧资源的来源。

| 文件         | 初始 SHA-256                                                     |
| ------------ | ---------------------------------------------------------------- |
| carousel.js  | 8CE5E958B9C6505AC3CF6F6F7A470E42DEB525A701545D8D0890BD39E15FBF97 |
| carousel.css | 2553FFC34FC0C657D9DEE08D784CFB4488D2B97A86E6DEA8087233E211D5540A |

## 按需更新

1. 在已获授权且安装过依赖的客户端检出目录中确定版本，记录实际 SHA、工作区修改及日期。修改 tools/product-carousel 的挂载源码或样式。
2. 仅在需要更新时执行 `pnpm preview:rebuild "C:\path\to\client"`。脚本显式读取客户端 Vite 配置和 Vue 依赖，需要可信检出目录。脚本清空并重建 artifacts/product-carousel，不覆盖站点正式资源。
3. 检查 CSS、脚本及引用图片和字体，核对包内不包含 Electron、设备访问、密钥和未批准公开的内容。在受控变更中整体替换 public/assets/product-carousel，更新 src/main.ts 的预览缓存标识及本文件的来源、哈希。不要单独替换 JS。
4. 构建并对照桌面和手机，检查两组轮播、助手、滑块、暂停和断点往返。确认预期差异后再交付。保留可回退的上个版本。

预览使用原生 module 脚本，避免 Vite 将公共目录内的成品视作模块源码。站点 CI 不执行手动更新。
