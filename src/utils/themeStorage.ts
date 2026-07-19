import { Theme } from '../types'

const CUSTOM_THEMES_KEY = 'markdown2pic_custom_user_themes'

export function getCustomThemes(): Theme[] {
  const saved = localStorage.getItem(CUSTOM_THEMES_KEY)
  if (!saved) return []
  try {
    return JSON.parse(saved)
  } catch (e) {
    console.error('Failed to load custom themes:', e)
    return []
  }
}

export function saveCustomTheme(themeData: Omit<Theme, 'id'>): Theme {
  const customThemes = getCustomThemes()
  const newTheme: Theme = {
    ...themeData,
    id: `custom-theme-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
  }

  const updated = [newTheme, ...customThemes]
  localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(updated))
  return newTheme
}

export function deleteCustomTheme(id: string): Theme[] {
  const customThemes = getCustomThemes()
  const updated = customThemes.filter((t) => t.id !== id)
  localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(updated))
  return updated
}
