import { CardConfig, CustomTemplate } from '../types'

const TEMPLATES_KEY = 'markdown2pic_custom_templates'

export function getCustomTemplates(): CustomTemplate[] {
  const saved = localStorage.getItem(TEMPLATES_KEY)
  if (!saved) return []
  try {
    return JSON.parse(saved)
  } catch (e) {
    console.error('Failed to load custom templates:', e)
    return []
  }
}

export function saveCustomTemplate(name: string, config: CardConfig): CustomTemplate {
  const templates = getCustomTemplates()
  const newTemplate: CustomTemplate = {
    id: `tpl-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: name.trim() || `模版 ${templates.length + 1}`,
    createdAt: Date.now(),
    config: JSON.parse(JSON.stringify(config)),
  }

  const updated = [newTemplate, ...templates]
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(updated))
  return newTemplate
}

export function deleteCustomTemplate(id: string): CustomTemplate[] {
  const templates = getCustomTemplates()
  const updated = templates.filter((t) => t.id !== id)
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(updated))
  return updated
}
