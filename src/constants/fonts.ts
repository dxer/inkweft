import { FontFamily } from '../types'

export type FontCategory = 'sans' | 'serif' | 'mono' | 'display' | 'chinese'

export interface FontDef {
  id: FontFamily
  label: string
  /** CSS font-family 完整栈 */
  stack: string
  /** Google Fonts 劏名 URL；缺省走系统或预加载 */
  googleFontUrl?: string
  /** 下拉项预览文本 */
  previewText: string
  category: FontCategory
}

/**
 * 字体注册表 — 全应用唯一来源
 * PreviewCard 用 stack；ControlPanel 用 label/previewText；fontLoader 用 googleFontUrl
 */
export const FONT_REGISTRY: FontDef[] = [
  {
    id: 'sans',
    label: 'Inter · 现代 Sans',
    stack: 'Inter, system-ui, -apple-system, sans-serif',
    previewText: 'Aa 中文 123',
    category: 'sans',
  },
  {
    id: 'plus-jakarta',
    label: 'Plus Jakarta · 几何 Sans',
    stack: '"Plus Jakarta Sans", system-ui, sans-serif',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
    previewText: 'Aa 几何 123',
    category: 'sans',
  },
  {
    id: 'outfit',
    label: 'Outfit · 显示 Sans',
    stack: 'Outfit, system-ui, sans-serif',
    previewText: 'Aa Display',
    category: 'display',
  },
  {
    id: 'noto-sans-sc',
    label: '思源黑体 · 中文 Sans',
    stack: '"Noto Sans SC", system-ui, sans-serif',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap',
    previewText: 'Aa 思源黑体',
    category: 'chinese',
  },
  {
    id: 'serif',
    label: '思源宋体 · 中文 Serif',
    stack: '"Noto Serif SC", Georgia, serif',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600&display=swap',
    previewText: 'Aa 思源宋体',
    category: 'chinese',
  },
  {
    id: 'lxgw-wenkai',
    label: '霞鹜文楷 · 手写 Serif',
    stack: '"LXGW WenKai TC", "Noto Serif SC", serif',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap',
    previewText: 'Aa 霞鹜文楷',
    category: 'chinese',
  },
  {
    id: 'zcool-xiaowei',
    label: '站酷小薇 · 装饰 Serif',
    stack: '"ZCOOL XiaoWei", "Noto Serif SC", serif',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=ZCOOL+XiaoWei&display=swap',
    previewText: 'Aa 站酷小薇',
    category: 'chinese',
  },
  {
    id: 'georgia',
    label: 'Georgia · 经典 Serif',
    stack: 'Georgia, "Times New Roman", serif',
    previewText: 'Aa Georgia',
    category: 'serif',
  },
  {
    id: 'mono',
    label: 'Fira Code · 等宽',
    stack: '"Fira Code", "JetBrains Mono", ui-monospace, monospace',
    previewText: 'Aa = != =>',
    category: 'mono',
  },
  {
    id: 'jetbrains-mono',
    label: 'JetBrains Mono · 等宽',
    stack: '"JetBrains Mono", "Fira Code", ui-monospace, monospace',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap',
    previewText: 'Aa => const',
    category: 'mono',
  },
  {
    id: 'ibm-plex-mono',
    label: 'IBM Plex Mono · 等宽',
    stack: '"IBM Plex Mono", ui-monospace, monospace',
    googleFontUrl:
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;700&display=swap',
    previewText: 'Aa IBM',
    category: 'mono',
  },
]

const FONT_MAP: Record<string, FontDef> = FONT_REGISTRY.reduce(
  (acc, def) => {
    acc[def.id] = def
    return acc
  },
  {} as Record<string, FontDef>
)

export function getFontDef(id: FontFamily | undefined | null): FontDef {
  if (id && FONT_MAP[id]) return FONT_MAP[id]
  return FONT_REGISTRY[0]
}
