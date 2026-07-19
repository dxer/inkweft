import i18n from '../i18n'
import { CardConfig, PosterInspiration } from '../types'

export const DEFAULT_CARD_CONFIG: CardConfig = {
  themeId: 'tech-dark',
  cardStyle: 'mac',
  padding: 32,
  cardPadding: 28,
  borderRadius: 16,
  shadow: 'xl',
  showMacChrome: true,
  customBgType: 'preset',
  customBgValue: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
  glassmorphism: true,
  glassBlur: 12,
  aspectRatio: 'auto',
  fontFamily: 'sans',
  fontSize: 15,
  bodyFontSize: 15,
  h1FontSize: 28,
  h2FontSize: 22,
  h3FontSize: 18,
  bodyLineHeight: 1.7,
  editorFontSize: 14,
  isThreadMode: true,
  showThreadBadge: true,
  posterCategoryBadge: 'DAILY INSIGHT',
  posterShowDate: true,
  watermark: {
    enabled: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    author: 'dxer',
    title: 'Ship. Learn. Iterate.',
    url: 'github.com/dxer0730',
    platform: 'x',
    position: 'bottom',
    showQrCode: true,
    qrCodeUrl: 'github.com/dxer0730',
  },
}

export function buildDemoMarkdown(): string {
  return [
    i18n.t('demo.title'),
    '',
    i18n.t('demo.intro'),
    '',
    i18n.t('demo.advantage'),
    '',
    i18n.t('demo.features'),
    '',
    '---',
    '',
    i18n.t('demo.codeHeader'),
    '',
    i18n.t('demo.codeIntro'),
    '',
    i18n.t('demo.codeBlock'),
    '',
    '---',
    '',
    i18n.t('demo.tableHeader'),
    '',
    i18n.t('demo.table'),
    '',
    i18n.t('demo.footer'),
  ].join('\n')
}

// Snapshot for initial state (used once on app mount). For "Load Demo" action,
// call buildDemoMarkdown() to honor the current language.
export const DEMO_MARKDOWN = buildDemoMarkdown()

export function buildPosterInspirations(): PosterInspiration[] {
  const t = (key: string) => i18n.t(key) as string
  return [
    {
      id: 'daily-quote',
      title: t('inspiration.daily_quote_title'),
      category: t('inspiration.daily_quote_category'),
      description: t('inspiration.daily_quote_desc'),
      markdown: `# 📖 ${t('daily_quote_title')}

> "种一棵树最好的时间是十年前，==其次就是现在==。"

### 💡 核心成长法则
- **法则 1**：专注关键少数的 **20% 核心领域**
- **法则 2**：拒绝伪勤奋，保持独立深度思考
- **法则 3**：==持续复盘，小步快跑==

*—— 选自《原则与习惯》*`,
      configPartial: {
        cardStyle: 'polaroid',
        themeId: 'vintage-parchment',
        aspectRatio: '3:4',
        posterCategoryBadge: 'DAILY QUOTE',
      },
    },
    {
      id: 'open-source-release',
      title: t('inspiration.open_source_title'),
      category: t('inspiration.open_source_category'),
      description: t('inspiration.open_source_desc'),
      markdown: `# 🚀 ${t('inspiration.open_source_title')}

高颜值纯前端 **Markdown 转社交海报** 工具，零后端成本，一键生成全网最高清切图卡片！

- [x] **12+ 炫彩高颜值主题**
- [x] **Thread 组图自动切割** (通过 \`---\` 一键切图)
- [x] **高清 3x 超清导出 (PNG/JPG/WebP)**
- [x] **全平台尺寸适配** (Twitter/X, LinkedIn, Instagram, Threads)`,
      configPartial: {
        cardStyle: 'mac',
        themeId: 'tech-dark',
        aspectRatio: '16:9',
        posterCategoryBadge: 'PRODUCT LAUNCH',
      },
    },
    {
      id: 'tech-insight',
      title: t('inspiration.tech_insight_title'),
      category: t('inspiration.tech_insight_category'),
      description: t('inspiration.tech_insight_desc'),
      markdown: `# 💡 ${t('inspiration.tech_insight_title')}

1. ==绝不在生产环境无备份修改数据库==！
2. 高频 DOM 导出图片必须设置 **High-DPI Pixel Ratio**
3. CSS 变量与 Tailwind 是系统级主题设计的终极解法
4. 前端应用无状态部署是 **Cloudflare Pages** 的天生优势`,
      configPartial: {
        cardStyle: 'magazine',
        themeId: 'minimal-light',
        aspectRatio: '4:5',
        posterCategoryBadge: 'TECH INSIGHT',
      },
    },
    {
      id: 'thread-series',
      title: t('inspiration.thread_series_title'),
      category: t('inspiration.thread_series_category'),
      description: t('inspiration.thread_series_desc'),
      markdown: `# 🧵 ${t('inspiration.thread_series_title')}

第一步：==**Dogfooding** 坚持解决你自己的实际痛点==！
---
第二步：在 Twitter/X 与小红书持续发布**透明构建日志** (Build in Public)
---
第三步：用极致视觉海报让产品自带社交传播属性！`,
      configPartial: {
        cardStyle: 'gradient-border',
        themeId: 'sunset-glow',
        aspectRatio: '1:1',
        isThreadMode: true,
        posterCategoryBadge: 'THREAD #01',
      },
    },
  ]
}

// Snapshot for any non-React consumer that needs a static reference.
// React components that need live localization should call buildPosterInspirations()
// in render so the content updates when language changes.
export const POSTER_INSPIRATIONS = buildPosterInspirations()
