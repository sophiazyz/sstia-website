# SSTIA 官网

上海交通大学浦江国际学院学生科技创新协会（SSTIA, Student Science Technology Innovation Association）官方网站。

网站使用 React + TypeScript + Vite 构建，整体视觉参考 `educenter-hugo` 主题，支持中文 / 英文双语切换。

## 技术栈

- **框架**：React 19 + TypeScript + Vite 8
- **路由**：React Router 7（`BrowserRouter`）
- **样式**：原生 CSS + CSS 变量（`tokens.css`），无 UI 框架
- **字体**：Montserrat / Poppins / Noto Sans SC（通过 Google Fonts 引入）
- **代码检查**：ESLint + TypeScript ESLint

## 本地开发

```bash
npm install
npm run dev       # 启动开发服务器
npm run build     # TypeScript 检查 + 生产构建（输出到 dist/）
npm run preview   # 本地预览生产构建
npm run lint      # 运行 ESLint
```

建议使用 Node.js 20+。

## 页面路由

| 路径 | 页面 |
| --- | --- |
| `/` | 首页 |
| `/activities` | 社团活动总览 |
| `/activities/workshops` | Workshops 列表 |
| `/activities/workshops/2025/:slug` | 2025 学年 Workshop 详情 |
| `/activities/workshops/2026/:slug` | 2026 学年 Workshop 详情 |
| `/activities/events` | Innovation Events 年份列表 |
| `/activities/events/:year` | 某一年份活动列表 |
| `/activities/events/:year/:postId` | 活动文章详情 |
| `/activities/gc-science` | GC Science 文章列表 |
| `/activities/gc-science/:postId` | GC Science 文章详情 |
| `/research` | 科研项目（跳转浦江国际学院科研平台） |
| `/departments/competition` | 竞赛部 |
| `/departments/projects` | 项目部 |
| `/departments/publicity` | 宣传部 |
| `/merchandise` | SSTIA 文创周边 |
| `*` | 404 页面 |

当前 Workshop 路由：

- 2025：`python`、`deep-learning`、`latex`、`solidworks`、`upc`、`liming-cup-sample-car`
- 2026：`latex`、`upc`、`solidworks`、`github-workshop`

## 项目结构

```text
src/
├── components/          # 共享布局与组件
│   ├── Layout.tsx       # 页面外壳（Header + main + Footer）
│   ├── Header.tsx       # 顶部信息条 + 导航栏 + 移动端菜单
│   ├── Footer.tsx       # 页脚 CTA + 页脚导航
│   ├── PageHero.tsx     # 子页面标题区 + 面包屑
│   ├── SectionHeading.tsx
│   ├── EduCard.tsx      # 统一卡片容器
│   ├── PostCard.tsx     # 文章卡片
│   ├── PostDetail.tsx   # 文章详情页（活动 / GC Science 共用）
│   ├── WorkshopDetail.tsx
│   └── DepartmentPage.tsx
├── data/                # 页面内容数据
│   ├── activities.ts
│   ├── departments.ts
│   ├── workshops.ts
│   ├── merchandise.ts
│   └── eventMedia.ts    # 活动年份封面映射
├── i18n/                # 双语支持
│   ├── LanguageProvider.tsx
│   ├── useLanguage.ts
│   └── translations.ts
├── pages/               # 路由页面
├── assets/
│   ├── covers/          # 卡片封面图
│   ├── hero/            # 首页轮播图（hero-1 ~ hero-5）
│   ├── graphics/        # Workshop / 活动主题 SVG 几何图形
│   ├── placeholders/    # 兜底占位图
│   ├── gs_science/      # GC Science 文章资源（自动发现）
│   ├── inno_events/     # Innovation Events 文章资源（自动发现）
│   └── shared/          # 跨文章复用的 GIF 资源
├── App.tsx              # 路由定义 + 滚动处理
├── index.css            # 全局样式、导航、页脚、卡片、响应式
└── App.css              # 首页专属样式
```

根目录 `tokens.css` 定义全站设计变量（颜色、字体、间距、头部高度等）。各页面专属样式位于对应页面目录下。

## 双语支持

- 顶部栏和移动端菜单提供 `EN / 中文` 切换
- 语言选择保存在 `localStorage` 的 `sstia-lang` 中，同时更新 `<html lang>` 与页面标题
- 界面文案统一放在 `src/i18n/translations.ts`，新增 key 时需同时提供 `en` 和 `zh`
- 页面内容数据中的双语字段使用 `{ en: "...", zh: "..." }` 结构，并通过 `const { t, l } = useLanguage()` 读取：
  - `t("some.key")`：读取界面文案
  - `l({ en, zh })`：读取页面内容

## 如何更新内容

### 添加或修改 Workshop

1. 在 `src/data/workshops.ts` 添加一条数据，key 使用 `"年份/slug"`，例如 `"2026/github-workshop"`。
2. 在 `src/pages/workshops/<年份>/<Name>.tsx` 创建页面，调用 `<WorkshopDetail workshopId="年份/slug" />`。
3. 在 `src/App.tsx` 注册路由，并在 `src/pages/Workshops.tsx` 对应年份的列表中添加条目。
4. Workshop 顶部横幅使用 `workshop.image`（通常为 `src/assets/graphics/` 下的简单几何 SVG），通过 `PageHero` 的 `backgroundFit="contain"` 完整显示。

### 添加 GC Science / Innovation Events 文章

文章通过 `import.meta.glob` 自动发现，只需将文章文件夹放入：

- `src/assets/gs_science/<post-id>/`
- `src/assets/inno_events/<post-id>/`

每个文件夹应包含：

- `meta.json`：标题、作者、发布时间等元数据
- `cover.jpg` / `cover.png`：封面图
- `index.html`：文章正文 HTML
- `images/`：正文图片

`meta.json` 字段示例：

```json
{
  "id": "post-2026-11-22",
  "title": "文章标题",
  "author": "SSTIA",
  "account": "GCInnovation+",
  "publishTime": "2026-11-22 14:00",
  "sourceUrl": "https://mp.weixin.qq.com/s/...",
  "pinned": false
}
```

说明：

- 活动年份根据 `publishTime` 自动生成
- `pinned: true` 会置顶显示
- 根目录的 `fetch_wechat.py` 可用于抓取微信公众号文章并生成上述目录结构

### 修改部门 / Activities / 周边内容

- Activities 卡片：`src/data/activities.ts`
- 部门卡片：`src/data/departments.ts`（页面由 `DepartmentPage` 统一渲染）
- Merchandise：`src/data/merchandise.ts`，图片放在 `src/pages/departments/pictures/`

### 图片规范

- 首页 Hero：`src/assets/hero/hero-*.jpg`，建议 1920px 宽、JPEG 质量 82
- 卡片封面：`src/assets/covers/`，建议 1200px 宽左右、JPEG 质量 80
- 无合适照片时优先使用 `src/assets/graphics/` 下的 SSTIA 风格 SVG 图形
- 新增 / 替换图片前请先压缩，避免直接放入数 MB 的原始照片

## 样式与响应式

- 视觉风格参考 educenter-hugo：琥珀黄 + 深海军蓝配色、方形卡片、悬停阴影、按钮色块滑动、页面标题区面包屑、页脚 CTA 叠层
- 统一卡片组件使用 `EduCard`，结构为：图片 → meta 信息 → 标题 → 正文 → 操作按钮
- 导航栏 4 个菜单项保持等宽（`160px`），中英文位置一致；黄色区域固定占导航栏右侧 64%
- 移动端断点：
  - `≤ 1169px`：移动端导航菜单
  - `≤ 991px`：卡片 / 部门 / Workshop 信息改为单列
  - `≤ 767px`：手机竖屏排版、标题字号、文章正文及换行处理
  - `≤ 575px`：小屏按钮、顶部信息条与页脚进一步收紧
- 移动端已处理长文本换行、图片比例、按钮换行和文章表格横向滚动

## 部署注意事项

- `npm run build` 生成静态文件到 `dist/`
- 站点使用 `BrowserRouter`，静态托管时必须配置 **SPA fallback**，将所有未匹配路径回退到 `index.html`，否则直接刷新子页面或访问文章链接会 404
- Nginx 示例：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

- Netlify / Vercel / Cloudflare Pages 可直接配置 rewrite 规则到 `/index.html`
- 站点假定部署在域名根路径 `/`；如需部署到子路径，请同步调整 `vite.config.ts` 的 `base` 与路由前缀
