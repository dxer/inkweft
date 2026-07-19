import { CardConfig, CardStyle, FontFamily } from '../types'
import { THEMES, POSTER_FRAME_STYLES, PRESET_GRADIENTS } from '../constants/themes'
import { FONT_REGISTRY } from '../constants/fonts'

export interface ShuffleResult {
  configPartial: Partial<CardConfig>
  summary: string
}

export function getRandomCardConfig(currentConfig: CardConfig): ShuffleResult {
  // Random Theme
  const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)]

  // Random Card Style
  const randomFrame = POSTER_FRAME_STYLES[Math.floor(Math.random() * POSTER_FRAME_STYLES.length)]

  // Random Preset Gradient
  const randomGrad = PRESET_GRADIENTS[Math.floor(Math.random() * PRESET_GRADIENTS.length)]

  // Random Font Family
  const randomFont = FONT_REGISTRY[Math.floor(Math.random() * FONT_REGISTRY.length)]

  const configPartial: Partial<CardConfig> = {
    themeId: randomTheme.id,
    cardStyle: randomFrame.id as CardStyle,
    customBgType: 'gradient',
    customBgValue: randomGrad.value,
    fontFamily: randomFont.id as FontFamily,
  }

  const summary = `${randomTheme.name} + ${randomFrame.name}`

  return { configPartial, summary }
}
