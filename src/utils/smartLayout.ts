import { CardConfig, AspectRatio, CardStyle } from '../types'

export interface SmartLayoutResult {
  configPartial: Partial<CardConfig>
  summary: string
}

export function analyzeAndApplySmartLayout(markdown: string): SmartLayoutResult {
  const text = markdown.trim()
  if (!text) {
    return {
      configPartial: {},
      summary: 'Markdown 内容为空，使用默认布局',
    }
  }

  const charCount = text.length
  const codeBlockCount = Math.floor((text.match(/```/g) || []).length / 2)
  const listItemCount = (text.match(/^\s*[\*\-\+]\s+/gm) || []).length
  const headerCount = (text.match(/^#+\s+/gm) || []).length
  const hasThreadSeparator = /\n\s*(?:---|\*\*\*|___)\s*\n/.test(text)

  // Rule 1: Developer / Code Heavy
  if (codeBlockCount > 0) {
    return {
      configPartial: {
        themeId: 'tech-dark',
        cardStyle: 'mac' as CardStyle,
        fontFamily: 'mono',
        aspectRatio: '16:9' as AspectRatio,
        bodyFontSize: 14,
        h1FontSize: 26,
        posterCategoryBadge: 'TECH THREAD',
        posterShowDate: true,
        customBgType: 'gradient',
        customBgValue: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
      },
      summary: '已识别为技术/代码型内容，自动应用【macOS 极客暗黑 16:9】布局',
    }
  }

  // Rule 2: Short Golden Quote (< 120 chars)
  if (charCount < 120 && headerCount <= 1) {
    return {
      configPartial: {
        themeId: 'vintage-parchment',
        cardStyle: 'polaroid' as CardStyle,
        fontFamily: 'serif',
        aspectRatio: '1:1' as AspectRatio,
        bodyFontSize: 19,
        h1FontSize: 34,
        h2FontSize: 24,
        bodyLineHeight: 1.8,
        posterCategoryBadge: 'GOLDEN QUOTE',
        posterShowDate: true,
        customBgType: 'gradient',
        customBgValue: 'linear-gradient(135deg, #f5e6ca 0%, #e2d1b3 100%)',
      },
      summary: '已识别为精炼金句引用，自动应用【复古拍立得 1:1】大字号布局',
    }
  }

  // Rule 3: Dry Goods / Checklist Heavy (>= 4 list items)
  if (listItemCount >= 4) {
    return {
      configPartial: {
        themeId: 'minimal-light',
        cardStyle: 'magazine' as CardStyle,
        fontFamily: 'sans',
        aspectRatio: '4:5' as AspectRatio,
        bodyFontSize: 14,
        h1FontSize: 26,
        h2FontSize: 20,
        bodyLineHeight: 1.65,
        posterCategoryBadge: 'CHECK LIST',
        posterShowDate: true,
        customBgType: 'gradient',
        customBgValue: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
      },
      summary: '已识别为干货清单与大纲，自动应用【杂志排版 4:5 纵向海报】',
    }
  }

  // Rule 4: Long Essay / Multi-page Thread
  if (charCount > 350 || hasThreadSeparator) {
    return {
      configPartial: {
        themeId: 'space-violet',
        cardStyle: 'gradient-border' as CardStyle,
        fontFamily: 'sans',
        aspectRatio: '4:5' as AspectRatio,
        isThreadMode: true,
        showThreadBadge: true,
        bodyFontSize: 15,
        h1FontSize: 28,
        posterCategoryBadge: 'DEEP DIVE THREAD',
        posterShowDate: true,
        customBgType: 'gradient',
        customBgValue: 'linear-gradient(135deg, #2e1065 0%, #581c87 50%, #3b0764 100%)',
      },
      summary: '已识别为长文深入剖析，自动开启【Thread 分卡 4:5 炫彩霓虹】模式',
    }
  }

  // Rule 5: Default Elegant Insight Poster
  return {
    configPartial: {
      themeId: 'sunset-glow',
      cardStyle: 'clean' as CardStyle,
      fontFamily: 'sans',
      aspectRatio: '4:5' as AspectRatio,
      bodyFontSize: 15,
      h1FontSize: 28,
      posterCategoryBadge: 'INSIGHT',
      posterShowDate: true,
      customBgType: 'gradient',
      customBgValue: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 50%, #86a8e7 100%)',
    },
    summary: '已识别为日常观点分享，自动应用【日落霞光 4:5 现代海报】',
  }
}
