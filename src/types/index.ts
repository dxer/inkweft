export type AspectRatio =
  | 'auto'
  | '1:1'
  | '16:9'
  | '4:5'
  | '2:3'
  | '4:3'
  | '3:4'
  | '9:16'
  | '2.38:1'
  | 'custom'

export type ShadowStyle = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

export type FontFamily =
  | 'sans'
  | 'mono'
  | 'serif'
  | 'outfit'
  | 'plus-jakarta'
  | 'noto-sans-sc'
  | 'noto-serif-sc'
  | 'lxgw-wenkai'
  | 'zcool-xiaowei'
  | 'georgia'
  | 'jetbrains-mono'
  | 'ibm-plex-mono'

export type SocialPlatform =
  | 'x'
  | 'linkedin'
  | 'instagram'
  | 'threads'
  | 'pinterest'
  | 'reddit'
  | 'devto'
  | 'xiaohongshu'
  | 'github'
  | 'custom'

export type CardStyle =
  | 'mac'
  | 'clean'
  | 'polaroid'
  | 'gradient-border'
  | 'ticket'
  | 'magazine'
  | 'neon-glow'
  | 'glassmorphism-card'
  | 'stamp'
  | 'minimal-shadow'

export interface Theme {
  id: string
  name: string
  description: string
  bgGradient: string
  cardBg: string
  cardTextColor: string
  codeBg: string
  codeTextColor: string
  accentColor: string
  fontFamily: FontFamily
  hljsStyle: string // highlight.js theme name
}

export interface WatermarkConfig {
  enabled: boolean
  avatarUrl: string
  author: string
  title: string
  url: string
  platform: SocialPlatform
  position: 'bottom' | 'top'
  showQrCode?: boolean // 是否渲染引流二维码
  qrCodeUrl?: string // 二维码地址
}

export interface CardConfig {
  themeId: string
  cardStyle: CardStyle // 社交海报画框风格
  padding: number // in px (16 - 64)
  cardPadding: number // inside card padding (16 - 48)
  borderRadius: number // in px (0 - 32)
  shadow: ShadowStyle
  showMacChrome: boolean
  customBgType: 'preset' | 'gradient' | 'solid' | 'image'
  customBgValue: string
  glassmorphism: boolean
  glassBlur: number
  aspectRatio: AspectRatio
  customRatioW?: number // 自定义比例 Width
  customRatioH?: number // 自定义比例 Height
  fontFamily: FontFamily
  fontSize: number // overall base size fallback (12 - 32)
  bodyFontSize: number // 12 - 26
  h1FontSize: number // 18 - 48
  h2FontSize: number // 16 - 38
  h3FontSize: number // 14 - 32
  bodyLineHeight: number // 1.2 - 2.2
  editorFontSize?: number // 12 - 24
  isThreadMode: boolean // Thread 组图分割模式
  showThreadBadge: boolean // 显示 1/N 页码
  posterCategoryBadge?: string // 海报顶部标签如 DAILY INSIGHT
  posterShowDate?: boolean // 海报是否显示当前日期
  watermark: WatermarkConfig
}

export interface PosterInspiration {
  id: string
  title: string
  category: string
  description: string
  markdown: string
  configPartial: Partial<CardConfig>
}

export interface CustomTemplate {
  id: string
  name: string
  createdAt: number
  config: CardConfig
}

export type ExportFormat = 'png' | 'jpeg' | 'webp'
export type ExportScale = 1 | 2 | 3
