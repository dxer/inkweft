import { Theme, SocialPlatform, CardStyle, AspectRatio } from '../types'

export const THEMES: Theme[] = [
  {
    id: 'tech-dark',
    name: '科技暗黑',
    description: '深色科技风，适合开发者与技术 Thread',
    bgGradient: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    cardBg: 'rgba(15, 23, 42, 0.85)',
    cardTextColor: '#f8fafc',
    codeBg: '#1e293b',
    codeTextColor: '#e2e8f0',
    accentColor: '#38bdf8',
    fontFamily: 'sans',
    hljsStyle: 'atom-one-dark',
  },
  {
    id: 'minimal-light',
    name: '极简珍珠白',
    description: '优雅现代，清爽高对比，适合干货清单与知识分享',
    bgGradient: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
    cardBg: '#ffffff',
    cardTextColor: '#0f172a',
    codeBg: '#f8fafc',
    codeTextColor: '#334155',
    accentColor: '#2563eb',
    fontFamily: 'sans',
    hljsStyle: 'github',
  },
  {
    id: 'sunset-glow',
    name: '日落霞光',
    description: '暖橘到紫罗兰渐变，富有视觉张力',
    bgGradient: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 50%, #86a8e7 100%)',
    cardBg: 'rgba(255, 255, 255, 0.92)',
    cardTextColor: '#1e1b4b',
    codeBg: '#2a2050',
    codeTextColor: '#f3e8ff',
    accentColor: '#f43f5e',
    fontFamily: 'outfit',
    hljsStyle: 'tokyo-night-dark',
  },
  {
    id: 'cyberpunk',
    name: '赛博霓虹',
    description: '高饱和度青紫双光感，发炫色极客质感',
    bgGradient: 'linear-gradient(135deg, #050515 0%, #1a0b2e 50%, #002b49 100%)',
    cardBg: 'rgba(10, 10, 26, 0.9)',
    cardTextColor: '#00f0ff',
    codeBg: '#050515',
    codeTextColor: '#ff007f',
    accentColor: '#00f0ff',
    fontFamily: 'mono',
    hljsStyle: 'night-owl',
  },
  {
    id: 'morandi',
    name: '莫兰迪高级灰',
    description: '柔和舒缓的粉绿冷调，小红书极佳审美',
    bgGradient: 'linear-gradient(135deg, #d4d6c8 0%, #9a9b94 50%, #686963 100%)',
    cardBg: 'rgba(247, 247, 245, 0.95)',
    cardTextColor: '#2b2d2f',
    codeBg: '#e8e9e3',
    codeTextColor: '#3d4043',
    accentColor: '#686963',
    fontFamily: 'sans',
    hljsStyle: 'vs',
  },
  {
    id: 'vintage-parchment',
    name: '复古羊皮纸',
    description: '温暖质朴的书香纸张感，适合长文引用与感性诗篇',
    bgGradient: 'linear-gradient(135deg, #f5e6ca 0%, #e2d1b3 100%)',
    cardBg: '#faf3e0',
    cardTextColor: '#3d2c1d',
    codeBg: '#f0e3ce',
    codeTextColor: '#4a3728',
    accentColor: '#8b4513',
    fontFamily: 'serif',
    hljsStyle: 'solarized-light',
  },
  {
    id: 'emerald-forest',
    name: '碧翠沉静',
    description: '深森林沉静绿调，清新沉稳而富有呼吸感',
    bgGradient: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #065f46 100%)',
    cardBg: 'rgba(6, 44, 34, 0.88)',
    cardTextColor: '#ecfdf5',
    codeBg: '#022c22',
    codeTextColor: '#a7f3d0',
    accentColor: '#34d399',
    fontFamily: 'sans',
    hljsStyle: 'nord',
  },
  {
    id: 'space-violet',
    name: '深空紫罗兰',
    description: '深邃高贵的幽紫星空质感，质感非凡',
    bgGradient: 'linear-gradient(135deg, #2e1065 0%, #581c87 50%, #3b0764 100%)',
    cardBg: 'rgba(24, 9, 53, 0.9)',
    cardTextColor: '#faf5ff',
    codeBg: '#1e0a38',
    codeTextColor: '#e9d5ff',
    accentColor: '#c084fc',
    fontFamily: 'outfit',
    hljsStyle: 'dracula',
  },
  {
    id: 'macaron-pink',
    name: '马卡龙幻彩',
    description: '柔美甜美粉蓝渐变，极具少女与自媒体氛围感',
    bgGradient: 'linear-gradient(135deg, #fbcfe8 0%, #f472b6 50%, #c084fc 100%)',
    cardBg: 'rgba(255, 255, 255, 0.94)',
    cardTextColor: '#831843',
    codeBg: '#fce7f3',
    codeTextColor: '#9d174d',
    accentColor: '#ec4899',
    fontFamily: 'sans',
    hljsStyle: 'monokai-sublime',
  },
  {
    id: 'matcha-tea',
    name: '抹茶淡雅',
    description: '温暖柔和的宋韵茶色排版，古典优雅',
    bgGradient: 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
    cardBg: '#f4f6f0',
    cardTextColor: '#27382b',
    codeBg: '#e6ebd9',
    codeTextColor: '#1f2e23',
    accentColor: '#4d7c59',
    fontFamily: 'serif',
    hljsStyle: 'idea',
  },
  {
    id: 'nordic-glacier',
    name: '冰川极光',
    description: '北欧高冷青蓝玻璃感，干净干练',
    bgGradient: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #38bdf8 100%)',
    cardBg: 'rgba(255, 255, 255, 0.9)',
    cardTextColor: '#0c4a6e',
    codeBg: '#e0f2fe',
    codeTextColor: '#0369a1',
    accentColor: '#0284c7',
    fontFamily: 'sans',
    hljsStyle: 'atom-one-light',
  },
  {
    id: 'newspaper',
    name: '黑白报刊新闻',
    description: '高对比黑白复古风骨，适合新闻、声明与严肃观点',
    bgGradient: 'linear-gradient(135deg, #18181b 0%, #27272a 100%)',
    cardBg: '#ffffff',
    cardTextColor: '#000000',
    codeBg: '#f4f4f5',
    codeTextColor: '#18181b',
    accentColor: '#000000',
    fontFamily: 'serif',
    hljsStyle: 'github-dark',
  },
]

export const POSTER_FRAME_STYLES: {
  id: CardStyle
  name: string
  description: string
}[] = [
  { id: 'mac', name: 'macOS 极客窗口', description: '经典三色按钮顶栏' },
  { id: 'clean', name: '现代极简大卡', description: '高对比大气现代无边框' },
  { id: 'gradient-border', name: '炫彩霓虹边框', description: '彩虹渐变发光框，自媒体极吸睛' },
  { id: 'polaroid', name: '复古拍立得', description: '宽底边拍立得相框复古质感' },
  { id: 'magazine', name: '杂志新闻周刊', description: '顶部含 Issue 编号与新闻双实线' },
  { id: 'ticket', name: '复古票根缺口', description: '虚线边框与票根切角质感' },
]

export const ASPECT_RATIOS: {
  id: AspectRatio
  label: string
  ratio: string
  tag: string
  platformId?: SocialPlatform
}[] = [
  { id: 'auto', label: '自由高度', ratio: 'auto', tag: '不限比例' },
  { id: '1:1', label: '1:1 正方形', ratio: '1 / 1', tag: 'X / Insta / Threads', platformId: 'x' },
  { id: '4:5', label: '4:5 纵向海报', ratio: '4 / 5', tag: 'Insta / Threads', platformId: 'instagram' },
  { id: '16:9', label: '16:9 横屏', ratio: '16 / 9', tag: 'X / LinkedIn', platformId: 'linkedin' },
  { id: '2:3', label: '2:3 Pin 专版', ratio: '2 / 3', tag: 'Pinterest', platformId: 'pinterest' },
  { id: '9:16', label: '9:16 故事全屏', ratio: '9 / 16', tag: 'Insta / Pin / Story' },
  { id: '3:4', label: '3:4 小红书', ratio: '3 / 4', tag: '小红书', platformId: 'xiaohongshu' },
  { id: '4:3', label: '4:3 经典图文', ratio: '4 / 3', tag: 'Reddit', platformId: 'reddit' },
  { id: '2.38:1', label: '2.38:1 封面', ratio: '2.38 / 1', tag: 'Dev.to', platformId: 'devto' },
  { id: 'custom', label: '自定义 ⚙️', ratio: 'custom', tag: '任意 W:H 比例' },
]

export const SOCIAL_PLATFORMS: {
  id: SocialPlatform
  name: string
  iconName: string
  defaultRatio: string
  handlePrefix: string
}[] = [
  { id: 'x', name: 'Twitter / X', iconName: 'Twitter', defaultRatio: '1:1', handlePrefix: '@' },
  { id: 'linkedin', name: 'LinkedIn', iconName: 'Linkedin', defaultRatio: '16:9', handlePrefix: 'in/' },
  { id: 'instagram', name: 'Instagram', iconName: 'Instagram', defaultRatio: '4:5', handlePrefix: '@' },
  { id: 'threads', name: 'Threads', iconName: 'AtSign', defaultRatio: '4:5', handlePrefix: '@' },
  { id: 'pinterest', name: 'Pinterest', iconName: 'Pin', defaultRatio: '2:3', handlePrefix: 'pin/' },
  { id: 'reddit', name: 'Reddit', iconName: 'Bot', defaultRatio: '4:3', handlePrefix: 'u/' },
  { id: 'devto', name: 'Dev.to', iconName: 'Code2', defaultRatio: '2.38:1', handlePrefix: 'dev.to/' },
  { id: 'xiaohongshu', name: '小红书', iconName: 'BookOpen', defaultRatio: '3:4', handlePrefix: '小红书ID:' },
  { id: 'github', name: 'GitHub', iconName: 'Github', defaultRatio: '16:9', handlePrefix: 'github.com/' },
]

export const PRESET_GRADIENTS = [
  { label: '深海暗夜', value: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)' },
  { label: '珍珠浅灰', value: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)' },
  { label: '日落金霞', value: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 50%, #86a8e7 100%)' },
  { label: '碧翠森林', value: 'linear-gradient(135deg, #064e3b 0%, #047857 50%, #065f46 100%)' },
  { label: '深空紫罗兰', value: 'linear-gradient(135deg, #2e1065 0%, #581c87 50%, #3b0764 100%)' },
  { label: '马卡龙粉蓝', value: 'linear-gradient(135deg, #fbcfe8 0%, #f472b6 50%, #c084fc 100%)' },
  { label: '冰川极光', value: 'linear-gradient(135deg, #0c4a6e 0%, #0284c7 50%, #38bdf8 100%)' },
  { label: '暗夜霓虹', value: 'linear-gradient(135deg, #050515 0%, #1a0b2e 50%, #002b49 100%)' },
]
