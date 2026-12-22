# CHINA TALE · 领航入境游网站

英文和繁體中文静态网站源码，对应第 59 版。网站展示 4 条中国旅行线路，包含线路视频、日期范围与人数筛选、每日行程、城市景点、深度体验、旅行故事和帮助中心。

## 本地构建

使用 Node.js 22 或 24。构建脚本只依赖 Node.js 内置模块，无需安装其他依赖。

```sh
node build.mjs
```

将静态服务器的根目录设为 `dist/`。请保留 `assets/` 和各级子目录。

| 版本 | English | 繁體中文 |
| --- | --- | --- |
| 基础版 | `/` | `/zh-hant/` |
| E 版 | `/collection/` | `/collection/zh-hant/` |

页面右上角可以切换语言。旧版 `/zh/` 链接会转到繁体中文页面。部分简体中文数据用于搜索匹配与地图定位。

## 发布 E 版

```sh
node publish.mjs
```

此命令将 E 版生成到 `site/`，同时检查本地链接、图片和结构化数据。部署时只使用 `site/` 目录。英文首页位于 `/`，繁体中文首页位于 `/zh-hant/`。托管平台的构建命令为 `node publish.mjs`，输出目录为 `site`。

正式部署时通过 `SITE_ORIGIN` 指定带 HTTPS 的网站根域名。预览默认不请求搜索引擎收录。需要收录时，在生产环境同时配置正式域名及 `SITE_INDEXABLE=true`。

## 内容维护

- 线路、视频封面、班期和价格由 `src/catalog.mjs`、`src/departures.mjs` 及各线路的 `src/trip-*.mjs` 维护。班期为人工核对的快照，未接入实时库存。
- 每日行程入口为 `src/tour-view.mjs`。京剧五日游的活动和原有讲解在 `src/timeline.mjs` 与 `src/sights.mjs`。其余线路的景点通过活动中的景点编号关联。
- 北京、西安和上海共 52 处景点。目录和行程共用 `src/sight-library.mjs`，介绍、照片及票价分别在 `src/attractions-*`、`src/admissions.mjs` 和 `src/city-*.json` 中维护。行程内的图文详情由 `src/itinerary-guide.mjs` 生成。
- 深度体验轮播的分类和详情在 `src/picks.mjs` 中维护。首页仅展示北京胡同主推文章，其余三篇可通过文章末尾的「下一篇」继续阅读。
- 图片、视频、字体和授权文件保存在 `src/assets/`，景点图片另附来源及授权链接。

## 静态站功能范围

静态部署可查看行程、选择班期和人数、预览及复制预订资料。接收和管理申请需要单独部署兼容的 `/api/reservations` 接口。此仓库不含生产数据库、客户记录或登录凭据。景点评价只保存在访客浏览器内，医疗服务、私人定制和联系表单均只在浏览器内生成可预览和复制的留言。
