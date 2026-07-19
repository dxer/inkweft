# ✨ Inkweft · 墨纬

**English** · [简体中文](./README.zh-CN.md)

![Inkweft · 墨纬](./public/inkweft-wordmark.svg)

> **Inkweft** = Ink + weft — weave words into brocade, render cards into art.

A lightweight, beautifully crafted tool for content creators, developers, and bloggers. Turn plain Markdown into stunning shareable cards and threaded series for any social platform — in one click.

---

## 🌟 Features

### 1. 🎨 Theme & Style Studio
- **12+ hand-tuned preset themes**: Tech Dark, Minimal Pearl, Sunset Glow, Cyberpunk, Morandi, Vintage Parchment, Emerald Forest, Space Violet, Macaron, Matcha Tea, Nordic Glacier, Newspaper.
- **DIY custom themes**: create and persist your own palette (card background, text color, accent).
- **Personal template library**: snapshot your full style config and restore it anytime.
- **Fully customizable container**: gradient backgrounds, glassmorphism, macOS traffic-light chrome, padding, border radius, shadow depth.

### 2. 🧵 Thread Auto-Split & Series
- **Auto-split**: use `---` in Markdown to break content into multiple standalone cards.
- **Dynamic page badge**: elegant glass-backed page indicator (`1/N`) on the top-right corner.
- **Batch export**: "Export all N pages" button zips every page in one click.

### 3. 🔤 Independent Typography Controls
- **11 font presets**: Chinese (Noto Sans/Serif SC, LXGW WenKai, ZCOOL XiaoWei) + English (Inter / Outfit / Plus Jakarta) + Mono (Fira Code / JetBrains Mono / IBM Plex Mono). Google Fonts load on demand.
- **Body size** (12–26px), **H1/H2/H3 sizes**, **body line-height** (1.2–2.2), **editor font size** (12–24px) — all independently adjustable.

### 4. 📐 Social Aspect Presets
- Auto (free height)
- 1:1 square (Xiaohongshu / X single)
- 16:9 landscape (X Thread / WeChat cover)
- 4:3 classic poster
- 3:4 portrait poster
- 9:16 full-screen mobile poster

### 5. 🧮 Math & Diagrams
- **KaTeX math**: inline `$E=mc^2$` + block `$$\sum_{i=1}^n i$$`.
- **Mermaid diagrams**: flowcharts, sequence diagrams, gantt charts — **lazy-loaded**, no first-paint cost.

### 6. 🎬 Theater Mode & Floating Dock
- **Theater Mode**: one-click dark-curtain fullscreen preview. ESC or backdrop click to close.
- **Floating Action Dock**: live zoom (`75%` / `100%`), page navigation, copy & download shortcuts.

### 7. 🚀 Premium UX & Export
- **HiDpi export**: 1x / 2x / 3x PNG / JPG / WebP — fixes Retina blur. Format preference persists across sessions.
- **Copy to clipboard**: native Clipboard API; paste with `Ctrl+V` anywhere.
- **Light/Dark mode**: zero-FOUC, persisted.
- **Mobile-first**: <768px controlled Tabs, viewport-aware heights, ≥44px touch targets.

### 8. ✂️ Semantic Pagination
Long-text pagination protects atomic blocks (code / tables / lists / blockquotes never get sliced). Splits at H2/H3 boundaries; falls back to paragraph-level when no headings.

---

## 🛠️ Tech Stack

| Module | Stack | Notes |
| --- | --- | --- |
| **Framework** | React 19 + Vite 6 | Lightweight, agile, instant HMR |
| **Language** | TypeScript | Strict types, great DX |
| **UI** | Shadcn UI + Tailwind CSS | Radix Primitives, accessible by default |
| **Icons** | Lucide Icons | Modern SVG icon set |
| **Markdown** | Marked | Lightweight, stable, GFM-compliant |
| **Math** | KaTeX (marked-katex-extension) | Sync render, lazy chunk |
| **Diagrams** | Mermaid | Dynamic import (~635KB isolated chunk) |
| **Code highlight** | Highlight.js | Adaptive themes |
| **DOM → image** | `html-to-image` | Pure-frontend HD PNG/JPG/WebP |

---

## 💻 Quick Start

### 1. Requirements
- Node.js >= 18.0.0
- npm >= 9.0.0

### 2. Clone & install
```bash
git clone https://github.com/dxer/inkweft.git
cd inkweft

npm install
```

### 3. Dev server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173).

### 4. Production build
```bash
npm run build
```
Output is generated in `dist/`.

---

## ☁️ Cloudflare Pages Deployment

This project is a **client-side SPA** — zero backend cost, perfect for Cloudflare Pages.

### Option A: Wrangler CLI
```bash
npx wrangler pages deploy dist --project-name=inkweft
```

### Option B: GitHub CI/CD
1. Push this repo to GitHub.
2. Open [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create Application** → **Pages** → **Connect to Git**.
3. Pick the repo, set:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy** — live on global edge CDN.

---

## 🤝 Contributing

Issues and pull requests are welcome at [github.com/dxer/inkweft](https://github.com/dxer/inkweft). See [CONTRIBUTING](./.github/CONTRIBUTING.md) (coming soon) for local setup and code style.

---

## 📄 License

[MIT License](./LICENSE) · Copyright © 2026 [dxer](https://github.com/dxer)
