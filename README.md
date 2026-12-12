# EHOMEWEI 自定义组件开放平台｜前端交接

## 本地预览

解压后进入本目录。使用 Python 3 启动静态服务器：

    python -m http.server 4176 --bind 127.0.0.1

在浏览器打开 http://127.0.0.1:4176/ 。如果端口已占用，把命令和网址里的 4176 换成空闲端口。也可将整个目录放在团队现有的静态站点或开发服务器上。通过 HTTP 或 HTTPS 打开页面，以便浏览器加载模块脚本。

## 可以直接修改的文件

| 文件 | 用途 |
| --- | --- |
| index.html | 桌面与移动端结构、文案、版本、示例及复制和下载事件入口 |
| website-layout.css | 页面布局、按钮与卡片样式 |
| hero.css、hero.js | 首屏流体背景及其样式 |
| carousel-edge-fade.js | 首屏轮播左右渐隐 |
| feature-demos.js | 导航吸顶、卡片与按钮交互、展览区轮播 |
| assets/ | 页面图片、图标、字体及随包提供的产品组件构建产物 |
| product-carousel/ | 产品预览组件的挂载源码与构建入口 |

## 后台数据接入位置

- **下载地址**。在 index.html 末尾查找 `data-action="download"` 对应的事件分支。目前官方工具包和示例 ZIP 共用占位提示。接入时为工具包和每个示例提供各自的下载地址或文件 ID，并覆盖顶部按钮、桌面内容和移动端内容。
- **工具包版本和示例列表**。工具包版本、日期在 `.toolkit-release`，示例标题与内容在 `.example`，可复制的文本通过 `data-prompt` 读取。接入接口后让展示和复制读取同一份数据源，同时更新桌面和移动端。渲染后台返回的纯文本时使用 `textContent`。
- **接口环境**。可由团队服务器提供同源 `/api/` 接口。跨域部署时由后端放行前端来源。服务端密钥保存在后台。
- **产品组件预览**。轮播当前使用只读示例。修改页面内容和接入网站接口可直接使用 `assets/product-carousel/` 的现成构建产物。若要修改预览组件内部或替换它的数据源，编辑 `product-carousel/index.js`，再用带依赖的桌面端产品仓库重建：

      node product-carousel/build.mjs "<DeskTop-Electron-App-Demo 仓库路径>"

  构建结果写入 `assets/product-carousel/`。产品端仓库和接口服务由团队单独提供。
