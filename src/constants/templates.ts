import i18n from '../i18n'

export interface PresetContentTemplate {
  id: string
  title: string
  icon: string
  content: string
}

export function buildPresetContentTemplates(): PresetContentTemplate[] {
  const isZh = i18n.language?.startsWith('zh')
  return [
    {
      id: 'daily-quote',
      title: isZh ? '📖 知识金句 · 日签' : '📖 Daily Quote',
      icon: '📖',
      content: `# 📖 ==每日金句·习惯的复利==

> "我们重复做的事情造就了我们。因此，==卓越不是一种行为，而是一种习惯==。"

### 💡 核心成长法则
- **法则 1**：专注关键少数的 **20% 核心领域**
- **法则 2**：拒绝伪勤奋，保持独立深度思考
- **法则 3**：==持续复盘，小步快跑==

*—— 选自《原则与习惯》*`,
    },
    {
      id: 'product-release',
      title: isZh ? '🚀 产品 / 开源新版发布' : '🚀 Release Note',
      icon: '🚀',
      content: [
        '# 🚀 ==Inkweft v1.2 重磅更新发布==',
        '',
        '很兴奋地向大家宣布，Inkweft 迎来全新大版本升级！',
        '',
        '### ✨ 核心新特性',
        '- [x] **Thread 连载组图无缝长图拼接**',
        '- [x] **本地头像上传与自定义水印**',
        '- [x] **拖拽 `.md` 文件一键导入**',
        '- [x] **全局快捷键支持** (`Ctrl+Enter` 导出)',
        '',
        '```bash',
        '# 体验全新版本',
        'git clone https://github.com/dxer/inkweft.git',
        'cd inkweft && npm install && npm run dev',
        '```',
        '',
        '*欢迎提交 PR 与 Issue！*',
      ].join('\n'),
    },
    {
      id: 'tech-tip',
      title: isZh ? '💻 代码 Tips / 全栈干货' : '💻 Code Tip',
      icon: '💻',
      content: [
        '# 💻 ==前端高频避坑 Tips==',
        '',
        '在处理 DOM 转高清图片与网页截图导出时，务必掌握以下核心技术点：',
        '',
        '```typescript',
        "import * as htmlToImage from 'html-to-image'",
        '',
        '// 设置 High-DPI Pixel Ratio，解决 Retina 屏幕模糊',
        'const canvas = await htmlToImage.toCanvas(element, {',
        '  pixelRatio: 2,',
        '  cacheBust: true,',
        '})',
        '```',
        '',
        '> ⚠️ **注意**：如果包含跨域图片，需提前开启 `crossOrigin="anonymous"`！',
      ].join('\n'),
    },
    {
      id: 'thread-series',
      title: isZh ? '🧵 Thread 连载切图卡片' : '🧵 Serial Thread',
      icon: '🧵',
      content: `# 🧵 ==做产品的 3 个终极法则 (1/3)==

第一步：==**Dogfooding** 坚持解决你自己的实际痛点==！

当你成为自己产品的第一用户时，每一个细节都会变得无比严苛。
---
# 🧵 ==做产品的 3 个终极法则 (2/3)==

第二步：在 Twitter/X 与小红书持续发布**透明构建日志** (Build in Public)

把开发过程当作公开节目，吸引最早期的核心种子用户。
---
# 🧵 ==做产品的 3 个终极法则 (3/3)==

第三步：用极致视觉海报让产品自带社交传播属性！

好的设计本身就是最好的自传播渠道。`,
    },
    {
      id: 'book-review',
      title: isZh ? '📚 读书笔记 / 深度思考' : '📚 Book Review',
      icon: '📚',
      content: `# 📚 ==《深度工作》读后感精炼==

在高度碎片化的时代，==**深度工作力 (Deep Work)**== 是个体最核心的壁垒。

### 📌 核心收获
1. **拥抱无聊**：减少对高多巴胺刺激（短视频/刷新社交媒体）的依赖
2. **切断干扰**：每天保持连续 2~4 小时的绝对专注无打扰块
3. **把工作当做手艺**：追求极致质量而非机械工作量`,
    },
  ]
}
