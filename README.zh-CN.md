# ✨ Inkweft · 墨纬

[English](./README.md) · **简体中文**

![Inkweft · 墨纬](./public/inkweft-wordmark.svg)

> **Inkweft** = Ink（墨）+ weft（纺织的纬线）—— 编织文字成锦，渲染卡片为画。

一款面向内容创作者、开发者与自媒体博主的轻量化高颜值工具，将纯文本 Markdown 一键渲染为高颜值、易于社交平台传播的卡片与连载组图。

---

## 🌟 核心功能特性

### 1. 🎨 主题与样式 Studio
- **12+ 套精美预设主题**：科技暗黑、极简珍珠白、日落霞光、赛博霓虹、莫兰迪高级灰、复古羊皮纸、碧翠沉静、深空紫罗兰、马卡龙幻彩、抹茶淡雅、冰川极光、黑白报刊新闻。
- **DIY 自定义主题**：支持自由创建并持久化保存自己的专属配色主题（包含卡片背景色、文字颜色与高亮色）。
- **我的专属模版库**：一键快照当前全套样式配置，随时恢复或管理个人品牌视觉风格。
- **完全自定义容器**：渐变背景、毛玻璃特效 (Glassmorphism)、macOS 三色控制按钮顶栏、边距 (Padding)、圆角 (Border Radius) 与阴影深度 (Shadow)。

### 2. 🧵 Thread 自动分卡与组图连载
- **自动切割**：支持在 Markdown 中通过 `---` 分割线自动切分为多张独立卡片。
- **动态页码 Badge**：卡片右上角显示带有毛玻璃底色的优雅页码标记（如 `1/N`）。
- **批量导出全套**：提供"导出全部 N 张"按键，系统自动依次导出整套切图 PNG。

### 3. 🔤 排版字号分项独立微调 (Typography Hierarchy)
- **11 款字体预设**：含中文（思源黑体/宋体、霞鹜文楷、站酷小薇）+ 英文（Inter/Outfit/Plus Jakarta）+ 等宽（Fira Code/JetBrains Mono/IBM Plex Mono），Google Fonts 按需加载。
- **正文字号** (12px ~ 26px)、**H1/H2/H3 标题字号**、**正文行高** (1.2 ~ 2.2)、**源码编辑器字号** (12px ~ 24px) 全独立可调。

### 4. 📐 社交媒体比例预设 (Aspect Ratio)
- 自由高度 (Auto)
- 1:1 正方形 (小红书/X 单图)
- 16:9 横屏 (X Thread / 公众号首图)
- 4:3 经典海报
- 3:4 小红书常用海报
- 9:16 手机全屏海报

### 5. 🧮 数学公式与图表
- **KaTeX 数学公式**：支持 `$E=mc^2$` 行内 + `$$\sum_{i=1}^n i$$` 块级公式。
- **Mermaid 图表**：流程图、序列图、甘特图等，**按需动态加载**，不影响首屏体积。

### 6. 🎬 全屏剧场模式与悬浮 Dock
- **全屏剧场模式 (Theater Mode)**：一键暗色遮罩全屏高清展示，支持 ESC 关闭、背景点击关闭。
- **悬浮工具浮条 (Floating Action Dock)**：画布支持 `75%` / `100%` 实时缩放、快捷翻页、一键复制与下载。

### 7. 🚀 极佳 UX 与导出体验
- **高清多倍率导出**：支持 1x / 2x / 3x 高清导出 PNG / JPG / WebP，彻底解决 Retina 屏幕模糊问题。导出格式选择会跨会话持久化。
- **一键复制到剪贴板**：直接通过 Clipboard API 复制图片，`Ctrl+V` 快捷粘贴。
- **全站亮暗模式**：支持一键切换 Light / Dark Mode，刷新无 FOUC 闪烁，偏好自动保存。
- **移动端深度优化**：<768px 手机 Tabs 受控切换、视口高度自适应、触控目标 ≥44px。

### 8. ✂️ 智能分页语义感知
长文自动分页时保护原子块（代码 / 表格 / 列表 / 引用永不腰斩），按 H2/H3 边界切分，无标题时按段落回退。

---

## 🛠️ 技术栈 (Technical Stack)

| 模块 | 推荐技术栈 | 说明 |
| --- | --- | --- |
| **框架** | React 19 + Vite 6 | 轻量、敏捷、开发构建极快 |
| **语言** | TypeScript | 严谨的类型定义与良好的开发体验 |
| **UI 组件库** | Shadcn UI + Tailwind CSS | Radix Primitives 驱动的现代无障碍组件 |
| **图标** | Lucide Icons | 精美现代 SVG 图标 |
| **Markdown 解析** | Marked | 轻量、稳定、标准 GFM 语法支持 |
| **数学公式** | KaTeX (marked-katex-extension) | 同步渲染，按需分包 |
| **图表** | Mermaid | 动态 import 按需加载 (~635KB 独立 chunk) |
| **代码高亮** | Highlight.js | 包含主流代码高亮配色与自适应样式 |
| **DOM 转图片** | `html-to-image` | 纯前端渲染与高清 DOM 转 PNG/JPG |

---

## 💻 快速开始 (Quick Start)

### 1. 环境要求
- Node.js >= 18.0.0
- npm >= 9.0.0

### 2. 克隆与依赖安装
```bash
# 克隆仓库
git clone https://github.com/dxer/inkweft.git
cd inkweft

# 安装 NPM 依赖
npm install
```

### 3. 本地开发服务器
```bash
npm run dev
```
打开浏览器访问 [http://localhost:5173](http://localhost:5173) 即可体验。

### 4. 生产构建打包
```bash
npm run build
```
打包产物将自动生成于 `dist/` 目录中。

---

## ☁️ Cloudflare Pages 部署说明

本项目为**纯前端单页应用 (Client-Side SPA)**，零后端服务器成本，非常适合部署在 Cloudflare Pages 上上线。

### 方式一：Wrangler CLI 命令行部署
```bash
# 使用 wrangler 部署 dist 目录
npx wrangler pages deploy dist --project-name=inkweft
```

### 方式二：GitHub CI/CD 自动化部署
1. 将本项目推送至 GitHub 仓库。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**。
3. 选择该仓库，配置 Build 选项：
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. 点击 **Save and Deploy** 即可获得全球 CDN 边缘节点托管。

---

## 🤝 参与贡献

欢迎在 [github.com/dxer/inkweft](https://github.com/dxer/inkweft) 提交 Issue 和 Pull Request。

---

## 📄 开源协议

[MIT License](LICENSE) · Copyright © 2026 [dxer](https://github.com/dxer)
