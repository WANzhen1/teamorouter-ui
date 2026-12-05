# TeamoRouter UI

[teamorouter.com](https://teamorouter.com/) 的组件化复刻版本，使用 **Base UI + Tailwind CSS 4 + TanStack 全家桶** 构建。

> 纯前端复刻，数据来自原站公开页面（2026-12-05 抓取）。控制台、训练场等需要登录与后端接口的页面仅保留界面与演示数据。

## 技术栈

| 层 | 选型 |
| --- | --- |
| 组件库 | [Base UI](https://base-ui.com/) `@base-ui-components/react` — Button / Tabs / Select / Accordion / Dialog / Tooltip / Separator / Input |
| 样式 | Tailwind CSS 4（`@tailwindcss/vite`，CSS-first 配置，`@theme` 语义 token） |
| 路由 | TanStack Router（文件式路由 + 自动代码分割 + 路由级 loader） |
| 数据 | TanStack Query（实时折扣、排行榜等异步状态） |
| 表格 | TanStack Table v8（模型广场 11 列排序） |
| 虚拟化 | TanStack Virtual（116 行模型表虚拟滚动） |
| 构建 | Vite 8 + React 19 + TypeScript 5.9 |

## 页面

| 路由 | 说明 |
| --- | --- |
| `/` | 首页：Hero、实时价格、快速开始、生产级路由、实时折扣曲线、排行榜、FAQ |
| `/models` | 模型广场：116 款模型，搜索 / 模态 / 厂商筛选 / 排序 / 虚拟滚动 |
| `/models/$modelId` | 模型详情：价格对比、性能指标、调用示例 |
| `/pricing` | 实时价格对比 |
| `/free-models` | 免费模型 |
| `/rankings` | 排行榜：热门模型、厂商占比、增长速度、响应速度 |
| `/docs` | 文档总览：协议 Base URL、鉴权 Header、模型 ID |
| `/docs/$slug` | 文档子页（45 个接入指南与 API 参考） |
| `/blogs` | 博客列表（140 篇，搜索 + 分页） |
| `/blogs/$slug` | 博客详情 |
| `/enterprise` | 企业解决方案与报价 |
| `/dashboard` | 控制台：API Key 管理、钱包、用量（演示数据） |
| `/playground` | 训练场（演示） |
| `/facts` | 常见问题 |
| `/about` `/download` `/share` `/video-api` `/privacy` `/terms` `/pelican-benchmark` | 其他页面 |
| `/solutions/$slug` | 行业方案（6 个） |

## 数据

`src/data/` 下的数据由原站公开页面抓取生成：

- `models.ts` — 116 款模型：官方价 / 折后价（输入、输出、缓存）、上下文、TTFT、TPS、供应商、SLA、数据安全、发布时间
- `blogs.ts` — 140 篇博客：标题、摘要、日期
- `docs.ts` — 文档导航树（8 组 45 项）与协议表
- `site.ts` — 导航、FAQ、页脚、首页板块文案

## 开发

```bash
npm install
npm run dev        # 开发服务器
npm run typecheck  # 类型检查
npm run build      # 生产构建
npm run preview    # 预览构建产物
```

## 设计

深色主题为主，语义 token 通过 CSS 变量定义（`--background` / `--primary` / `--border` / `--radius`），
品牌色为橙粉渐变 `#fd924f → #ff6b9d`。字体栈与原站一致（`diatype` 优先，回退到 Inter 与系统中文无衬线字体）。
