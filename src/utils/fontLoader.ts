import { FontFamily } from '../types'
import { getFontDef } from '../constants/fonts'

const loadedFonts = new Set<FontFamily>()
const loadingPromises = new Map<FontFamily, Promise<void>>()

/**
 * 按需加载 Google Fonts：
 * - 已加载或正在加载 → 直接返回缓存 Promise
 * - 字体走系统栈（无 googleFontUrl）→ 立即 resolve
 * - 否则注入 <link> 并等待 document.fonts.ready
 */
export function ensureFontLoaded(id: FontFamily): Promise<void> {
  if (loadedFonts.has(id)) return Promise.resolve()
  if (loadingPromises.has(id)) return loadingPromises.get(id)!

  const def = getFontDef(id)
  if (!def.googleFontUrl) {
    loadedFonts.add(id)
    return Promise.resolve()
  }

  const promise = new Promise<void>((resolve) => {
    const existing = document.querySelector(
      `link[data-font-id="${id}"]`
    )
    if (existing) {
      loadedFonts.add(id)
      resolve()
      return
    }

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = def.googleFontUrl!
    link.dataset.fontId = id
    link.onload = () => {
      if (typeof document !== 'undefined' && 'fonts' in document) {
        ;(document as Document).fonts.ready
          .then(() => {
            loadedFonts.add(id)
            resolve()
          })
          .catch(() => {
            loadedFonts.add(id)
            resolve()
          })
      } else {
        loadedFonts.add(id)
        resolve()
      }
    }
    link.onerror = () => {
      loadedFonts.add(id)
      resolve()
    }
    document.head.appendChild(link)
  })

  loadingPromises.set(id, promise)
  return promise
}

/** 批量预热（可选，用于首屏预加载一组字体） */
export function prefetchFonts(ids: FontFamily[]): void {
  ids.forEach((id) => {
    ensureFontLoaded(id)
  })
}
