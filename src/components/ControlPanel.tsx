import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Palette,
  LayoutGrid,
  Maximize2,
  Sparkles,
  Sliders,
  User,
  Type,
  Check,
  BookmarkPlus,
  Trash2,
  Layers,
  Plus,
  Paintbrush,
  Share2,
  Frame,
  QrCode,
  Image as ImageIcon,
  Upload,
  Heading1,
  Heading2,
  Heading3,
  Wand2,
  Scissors,
  BookOpen,
  RotateCcw,
} from 'lucide-react'
import { CardConfig, AspectRatio, ShadowStyle, FontFamily, CustomTemplate, Theme, SocialPlatform, CardStyle, PosterInspiration } from '../types'
import { THEMES, ASPECT_RATIOS, PRESET_GRADIENTS, SOCIAL_PLATFORMS, POSTER_FRAME_STYLES } from '../constants/themes'
import { FONT_REGISTRY } from '../constants/fonts'
import { POSTER_INSPIRATIONS, buildPosterInspirations } from '../constants/defaults'
import { buildPresetContentTemplates } from '../constants/templates'
import {
  getCustomTemplates,
  saveCustomTemplate,
  deleteCustomTemplate,
} from '../utils/templateStorage'
import {
  getCustomThemes,
  saveCustomTheme,
  deleteCustomTheme,
} from '../utils/themeStorage'
import { Button } from './ui/button'
import { Slider } from './ui/slider'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { Switch } from './ui/switch'
import { Input } from './ui/input'
import { Label } from './ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

interface ControlPanelProps {
  config: CardConfig
  onChange: (newConfig: CardConfig) => void
  onApplySmartLayout?: () => void
  onAutoPaginate?: () => void
  onApplyInspiration?: (inspiration: PosterInspiration) => void
  onResetDefaults?: () => void
  onApplyPresetContentTemplate?: (content: string) => void
}

const ART_WALLPAPERS = [
  { labelKey: 'wallpapers.fluidAbstract', value: 'url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80)' },
  { labelKey: 'wallpapers.deepNebula', value: 'url(https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1000&q=80)' },
  { labelKey: 'wallpapers.nordicArchitecture', value: 'url(https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80)' },
  { labelKey: 'wallpapers.cyberNight', value: 'url(https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1000&q=80)' },
]

export const ControlPanel: React.FC<ControlPanelProps> = ({
  config,
  onChange,
  onApplySmartLayout,
  onAutoPaginate,
  onApplyInspiration,
  onResetDefaults,
  onApplyPresetContentTemplate,
}) => {
  const { t } = useTranslation()
  const presetContentTemplates = buildPresetContentTemplates()
  const [customTemplates, setCustomTemplates] = useState<CustomTemplate[]>([])
  const [newTemplateName, setNewTemplateName] = useState('')
  const [isSavingTemplate, setIsSavingTemplate] = useState(false)

  // Custom User Themes state
  const [customThemes, setCustomThemes] = useState<Theme[]>([])
  const [isCreatingTheme, setIsCreatingTheme] = useState(false)
  const [newThemeData, setNewThemeData] = useState({
    name: t('theme.customDefaultName'),
    bgGradient: 'linear-gradient(135deg, #0f172a 0%, #334155 100%)',
    cardBg: '#1e293b',
    cardTextColor: '#f8fafc',
    codeBg: '#0f172a',
    codeTextColor: '#cbd5e1',
    accentColor: '#38bdf8',
  })

  useEffect(() => {
    setCustomTemplates(getCustomTemplates())
    setCustomThemes(getCustomThemes())
  }, [])

  const allThemes = [...THEMES, ...customThemes]

  const updateConfig = (key: keyof CardConfig, value: any) => {
    onChange({ ...config, [key]: value })
  }

  const updateWatermark = (key: string, value: any) => {
    onChange({
      ...config,
      watermark: {
        ...config.watermark,
        [key]: value,
      },
    })
  }

  const handleSaveTemplate = () => {
    if (!newTemplateName.trim()) return
    saveCustomTemplate(newTemplateName, config)
    setCustomTemplates(getCustomTemplates())
    setNewTemplateName('')
    setIsSavingTemplate(false)
  }

  const handleDeleteTemplate = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = deleteCustomTemplate(id)
    setCustomTemplates(updated)
  }

  const handleApplyTemplate = (template: CustomTemplate) => {
    onChange(JSON.parse(JSON.stringify(template.config)))
  }

  const handleCreateTheme = () => {
    if (!newThemeData.name.trim()) return
    const created = saveCustomTheme({
      name: newThemeData.name,
      description: t('theme.customDescription'),
      bgGradient: newThemeData.bgGradient,
      cardBg: newThemeData.cardBg,
      cardTextColor: newThemeData.cardTextColor,
      codeBg: newThemeData.codeBg,
      codeTextColor: newThemeData.codeTextColor,
      accentColor: newThemeData.accentColor,
      fontFamily: 'sans',
      hljsStyle: 'atom-one-dark',
    })
    setCustomThemes(getCustomThemes())
    setIsCreatingTheme(false)
    onChange({
      ...config,
      themeId: created.id,
      customBgType: 'gradient',
      customBgValue: created.bgGradient,
    })
  }

  const handleDeleteTheme = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = deleteCustomTheme(id)
    setCustomThemes(updated)
  }

  const handleApplyUnifiedAspectRatio = (aspectItem: typeof ASPECT_RATIOS[0]) => {
    onChange({
      ...config,
      aspectRatio: aspectItem.id as AspectRatio,
      watermark: {
        ...config.watermark,
        platform: aspectItem.platformId || config.watermark.platform,
      },
    })
  }

  const handleFileUploadBackground = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        if (result) {
          onChange({
            ...config,
            customBgType: 'image',
            customBgValue: `url(${result})`,
          })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex flex-col border border-border/60 rounded-xl bg-card/60 backdrop-blur-sm shadow-sm h-full overflow-hidden">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-3 h-12 border-b border-border/60 bg-muted/30 shrink-0">
        <h2 className="text-xs font-semibold flex items-center gap-1.5 text-foreground">
          <Sliders className="h-4 w-4 text-primary" />
          {t('panel.title')}
        </h2>

        {onResetDefaults && (
          <Button
            size="sm"
            variant="ghost"
            className="h-7 text-[11px] px-2 gap-1 text-muted-foreground hover:text-foreground cursor-pointer"
            onClick={onResetDefaults}
            title={t('panel.resetDefaultTooltip')}
          >
            <RotateCcw className="h-3 w-3" />
            {t('panel.resetDefault')}
          </Button>
        )}
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-3 scrollbar-thin">
        {/* Categorized Panel Tabs */}
        <Tabs defaultValue="visuals" className="w-full">
        <TabsList className="grid grid-cols-3 w-full mb-3 bg-muted/60 p-1">
          <TabsTrigger value="visuals" className="text-[11px] gap-1 px-1 py-1 cursor-pointer">
            <Palette className="h-3 w-3 text-indigo-400" />
            {t('panel.tabVisuals')}
          </TabsTrigger>
          <TabsTrigger value="typography" className="text-[11px] gap-1 px-1 py-1 cursor-pointer">
            <Type className="h-3 w-3 text-pink-400" />
            {t('panel.tabTypography')}
          </TabsTrigger>
          <TabsTrigger value="branding" className="text-[11px] gap-1 px-1 py-1 cursor-pointer">
            <Share2 className="h-3 w-3 text-emerald-400" />
            {t('panel.tabBranding')}
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: 海报与主题 */}
        <TabsContent value="visuals" className="space-y-4 mt-0">
          {/* AI Smart Actions Banner */}
          <div className="p-3 rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent space-y-2.5">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
              <Wand2 className="h-3.5 w-3.5" />
              {t('panel.aiSectionTitle')}
            </Label>

            {/* Smart Actions Buttons */}
            <div className="grid grid-cols-2 gap-2 pt-0.5">
              <Button
                size="sm"
                variant="gradient"
                className="h-8 text-xs gap-1.5 px-2 cursor-pointer shadow-indigo-500/20"
                onClick={onApplySmartLayout}
                title={t('panel.smartLayoutTooltip')}
              >
                <Wand2 className="h-3.5 w-3.5" />
                {t('panel.smartLayout')}
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-8 text-xs gap-1.5 px-2 border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 cursor-pointer"
                onClick={onAutoPaginate}
                title={t('panel.autoPaginateTooltip')}
              >
                <Scissors className="h-3.5 w-3.5" />
                {t('panel.autoPaginate')}
              </Button>
            </div>
          </div>

          {/* Unified Social Platform & Aspect Ratio Selector Grid */}
          <div className="space-y-2 pt-1 border-t border-border/50">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
              {t('panel.aspectRatioTitle')}
            </Label>
            <div className="grid grid-cols-3 gap-1.5 max-h-48 overflow-y-auto pr-1">
              {ASPECT_RATIOS.map((item) => {
                const isActive = config.aspectRatio === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => handleApplyUnifiedAspectRatio(item)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg border text-center transition-all cursor-pointer ${
                      isActive
                        ? 'border-sky-500 bg-sky-500/10 text-sky-400 font-semibold ring-1 ring-sky-500/30'
                        : 'border-border/60 hover:bg-accent/50 text-muted-foreground'
                    }`}
                  >
                    <span className="text-[11px] font-medium leading-none">
                      {item.label}
                    </span>
                    <span className="text-[9px] opacity-70 mt-1 scale-95 font-mono truncate w-full">
                      {item.tag}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Custom Ratio Width & Height Inputs Drawer */}
            {config.aspectRatio === 'custom' && (
              <div className="p-2.5 rounded-lg border border-sky-500/30 bg-sky-500/5 space-y-1.5 mt-2">
                <Label className="text-[11px] font-semibold text-sky-400">
                  {t('panel.customRatioTitle')}
                </Label>
                <div className="flex items-center gap-2">
                  <div className="flex-1 space-y-1">
                    <Label className="text-[10px] text-muted-foreground">{t('panel.customRatioW')}</Label>
                    <Input
                      type="number"
                      min={1}
                      max={100}
                      className="h-7 text-xs font-mono bg-background"
                      value={config.customRatioW || 16}
                      onChange={(e) => updateConfig('customRatioW', Number(e.target.value) || 1)}
                    />
                  </div>
                  <span className="text-sm font-bold text-muted-foreground pt-4">:</span>
                  <div className="flex-1 space-y-1">
                    <Label className="text-[10px] text-muted-foreground">{t('panel.customRatioH')}</Label>
                    <Input
                      type="number"
                      min={1}
                      max={100}
                      className="h-7 text-xs font-mono bg-background"
                      value={config.customRatioH || 9}
                      onChange={(e) => updateConfig('customRatioH', Number(e.target.value) || 1)}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Poster Frame Styles Selector Dropdown */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Frame className="h-3.5 w-3.5 text-pink-400" />
              {t('panel.frameStyleTitle')}
            </Label>
            <Select
              value={config.cardStyle || 'mac'}
              onValueChange={(val) => updateConfig('cardStyle', val as CardStyle)}
            >
              <SelectTrigger className="h-9 text-xs font-semibold w-full bg-background cursor-pointer">
                <SelectValue placeholder={t('panel.frameStyleTitle')} />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {POSTER_FRAME_STYLES.map((frame) => (
                  <SelectItem key={frame.id} value={frame.id} className="cursor-pointer py-2">
                    <div className="flex flex-col">
                      <span className="font-semibold text-xs text-foreground">{frame.name}</span>
                      <span className="text-[10px] text-muted-foreground">{frame.description}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Poster Category Badge Input */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              {t('panel.badgeTitle')}
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-[11px]">{t('panel.categoryBadge')}</Label>
                <Input
                  className="h-8 text-xs"
                  value={config.posterCategoryBadge || ''}
                  onChange={(e) => updateConfig('posterCategoryBadge', e.target.value)}
                  placeholder={t('panel.categoryBadgePlaceholder')}
                />
              </div>
              <div className="flex items-end justify-between pb-1">
                <Label htmlFor="poster-date" className="text-[11px] cursor-pointer">
                  {t('panel.showDate')}
                </Label>
                <Switch
                  id="poster-date"
                  checked={config.posterShowDate !== false}
                  onCheckedChange={(checked) => updateConfig('posterShowDate', checked)}
                />
              </div>
            </div>
          </div>

          {/* Preset Starter Content Templates Dropdown */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
              {t('editor.templates')}
            </Label>
            <Select
              onValueChange={(val) => {
                const found = presetContentTemplates.find((tpl) => tpl.id === val)
                if (found && onApplyPresetContentTemplate) {
                  onApplyPresetContentTemplate(found.content)
                }
              }}
            >
              <SelectTrigger className="h-9 text-xs font-semibold w-full bg-background cursor-pointer border-border/60">
                <SelectValue placeholder={t('editor.templatesPlaceholder')} />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                {presetContentTemplates.map((tpl) => (
                  <SelectItem key={tpl.id} value={tpl.id} className="cursor-pointer text-xs py-2">
                    <span className="font-medium text-foreground">{tpl.title}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Saved Templates Manager */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <BookmarkPlus className="h-3.5 w-3.5 text-amber-400" />
                {t('panel.templatesTitle')}
              </Label>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 text-[11px] px-2 text-primary hover:text-primary cursor-pointer"
                onClick={() => setIsSavingTemplate(!isSavingTemplate)}
              >
                <Plus className="h-3 w-3 mr-1" />
                {t('panel.saveCurrent')}
              </Button>
            </div>

            {isSavingTemplate && (
              <div className="flex items-center gap-1.5 p-2 rounded-lg border border-primary/30 bg-primary/5">
                <Input
                  className="h-7 text-xs bg-background"
                  placeholder={t('panel.templateNamePlaceholder')}
                  value={newTemplateName}
                  onChange={(e) => setNewTemplateName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveTemplate()}
                />
                <Button
                  size="sm"
                  variant="gradient"
                  className="h-7 text-xs shrink-0 px-2.5 cursor-pointer"
                  onClick={handleSaveTemplate}
                >
                  {t('common.save')}
                </Button>
              </div>
            )}

            {customTemplates.length > 0 ? (
              <div className="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
                {customTemplates.map((template) => (
                  <div
                    key={template.id}
                    onClick={() => handleApplyTemplate(template)}
                    className="group relative flex items-center justify-between p-2 rounded-lg border border-border/60 hover:border-primary/50 bg-background/50 hover:bg-accent/50 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-2 truncate">
                      <div
                        className="h-3.5 w-3.5 rounded-full shrink-0 border border-white/20"
                        style={{ background: template.config.customBgValue }}
                      />
                      <span className="text-xs font-medium truncate">
                        {template.name}
                      </span>
                    </div>
                    <button
                      onClick={(e) => handleDeleteTemplate(template.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-muted-foreground hover:text-rose-400 transition-opacity cursor-pointer"
                      title={t('panel.deleteTemplateTooltip')}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-muted-foreground/70 italic px-1">
                {t('panel.noTemplates')}
              </p>
            )}
          </div>

          {/* Theme Templates Grid (12 presets + User Custom Themes) */}
          <div className="space-y-2 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Palette className="h-3.5 w-3.5 text-indigo-400" />
                {t('panel.themesTitle', { count: allThemes.length })}
              </Label>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 text-[11px] px-2 text-indigo-400 hover:text-indigo-300 cursor-pointer"
                onClick={() => setIsCreatingTheme(!isCreatingTheme)}
              >
                <Paintbrush className="h-3 w-3 mr-1" />
                {t('panel.diyTheme')}
              </Button>
            </div>

            {/* Custom Theme Creator Drawer Form */}
            {isCreatingTheme && (
              <div className="p-3 rounded-xl border border-indigo-500/30 bg-indigo-500/5 space-y-2.5">
                <Label className="text-xs font-semibold text-indigo-400">
                  {t('panel.createThemeTitle')}
                </Label>
                <div className="space-y-1.5">
                  <Label className="text-[11px]">{t('panel.themeName')}</Label>
                  <Input
                    className="h-7 text-xs bg-background"
                    value={newThemeData.name}
                    onChange={(e) =>
                      setNewThemeData({ ...newThemeData, name: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[11px]">{t('panel.themeCardBg')}</Label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={newThemeData.cardBg.startsWith('#') ? newThemeData.cardBg : '#1e293b'}
                        onChange={(e) =>
                          setNewThemeData({ ...newThemeData, cardBg: e.target.value })
                        }
                        className="h-7 w-7 rounded cursor-pointer border border-border"
                      />
                      <Input
                        className="h-7 text-[11px] font-mono bg-background"
                        value={newThemeData.cardBg}
                        onChange={(e) =>
                          setNewThemeData({ ...newThemeData, cardBg: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Label className="text-[11px]">{t('panel.themeCardText')}</Label>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="color"
                        value={newThemeData.cardTextColor.startsWith('#') ? newThemeData.cardTextColor : '#ffffff'}
                        onChange={(e) =>
                          setNewThemeData({ ...newThemeData, cardTextColor: e.target.value })
                        }
                        className="h-7 w-7 rounded cursor-pointer border border-border"
                      />
                      <Input
                        className="h-7 text-[11px] font-mono bg-background"
                        value={newThemeData.cardTextColor}
                        onChange={(e) =>
                          setNewThemeData({ ...newThemeData, cardTextColor: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="gradient"
                  className="w-full h-7 text-xs mt-1 cursor-pointer"
                  onClick={handleCreateTheme}
                >
                  {t('panel.saveApplyTheme')}
                </Button>
              </div>
            )}

            {/* Theme Select Dropdown */}
            <Select
              value={config.themeId}
              onValueChange={(val) => {
                const found = allThemes.find((t) => t.id === val)
                if (found) {
                  onChange({
                    ...config,
                    themeId: found.id,
                    fontFamily: found.fontFamily,
                  })
                }
              }}
            >
              <SelectTrigger className="h-10 text-xs font-semibold w-full bg-background cursor-pointer border-border/60">
                <SelectValue placeholder={t('panel.themesTitle', { count: allThemes.length })} />
              </SelectTrigger>
              <SelectContent className="max-h-[320px]">
                {allThemes.map((theme) => {
                  const isUserTheme = theme.id.startsWith('custom-theme-')
                  return (
                    <SelectItem key={theme.id} value={theme.id} className="cursor-pointer py-2">
                      <div className="flex items-center justify-between gap-3 w-full pr-2">
                        <div className="flex items-center gap-2.5 truncate">
                          <div
                            className="h-4 w-6 rounded border border-white/20 shrink-0 shadow-sm"
                            style={{ background: theme.bgGradient }}
                          />
                          <div className="flex flex-col truncate">
                            <span className="font-semibold text-xs text-foreground flex items-center gap-1">
                              {theme.name}
                              {isUserTheme && (
                                <span className="text-[9px] px-1 py-0.2 rounded bg-indigo-500/20 text-indigo-400 font-normal">
                                  DIY
                                </span>
                              )}
                            </span>
                            <span className="text-[10px] text-muted-foreground truncate max-w-[210px]">
                              {theme.description}
                            </span>
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>

          {/* Custom Background Gradients & Art Wallpapers */}
          <div className="space-y-2.5 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <ImageIcon className="h-3.5 w-3.5 text-amber-400" />
                {t('panel.backgroundTitle')}
              </Label>
              <label className="cursor-pointer flex items-center gap-1 text-[11px] text-primary hover:underline">
                <Upload className="h-3 w-3" />
                {t('panel.uploadWallpaper')}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUploadBackground}
                  className="hidden"
                />
              </label>
            </div>

            <Select
              value={config.customBgValue}
              onValueChange={(val) => {
                const isImage = val.startsWith('url(')
                onChange({
                  ...config,
                  customBgType: isImage ? 'image' : 'gradient',
                  customBgValue: val,
                })
              }}
            >
              <SelectTrigger className="h-10 text-xs font-semibold w-full bg-background cursor-pointer border-border/60">
                <SelectValue placeholder={t('panel.backgroundTitle')} />
              </SelectTrigger>
              <SelectContent className="max-h-[300px]">
                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                  🌈 渐变色调 (Gradients)
                </div>
                {PRESET_GRADIENTS.map((preset, index) => (
                  <SelectItem key={`grad-${index}`} value={preset.value} className="cursor-pointer py-1.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-4 w-6 rounded border border-white/20 shrink-0 shadow-sm"
                        style={{ background: preset.value }}
                      />
                      <span className="text-xs font-medium">{preset.label}</span>
                    </div>
                  </SelectItem>
                ))}
                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase tracking-wider pt-2 border-t border-border/40 mt-1">
                  🖼️ 艺术壁纸 (Art Wallpapers)
                </div>
                {ART_WALLPAPERS.map((art, index) => (
                  <SelectItem key={`art-${index}`} value={art.value} className="cursor-pointer py-1.5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="h-4 w-6 rounded border border-white/20 shrink-0 shadow-sm bg-cover bg-center"
                        style={{ backgroundImage: art.value }}
                      />
                      <span className="text-xs font-medium">{t(art.labelKey)}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center justify-between pt-1">
              <Label htmlFor="glass-toggle" className="text-xs cursor-pointer">
                {t('panel.glassToggle')}
              </Label>
              <Switch
                id="glass-toggle"
                checked={config.glassmorphism}
                onCheckedChange={(checked) => updateConfig('glassmorphism', checked)}
              />
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: 排版与结构 */}
        <TabsContent value="typography" className="space-y-4 mt-0">
          <div className="space-y-3">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <Type className="h-3.5 w-3.5 text-pink-400" />
              {t('panel.typographyTitle')}
            </Label>

            {/* Body Font Size */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Type className="h-3 w-3" />
                  {t('panel.bodySize')}
                </span>
                <span className="font-mono text-primary font-medium text-[11px]">
                  {config.bodyFontSize || config.fontSize || 15}px
                </span>
              </div>
              <Slider
                value={[config.bodyFontSize || config.fontSize || 15]}
                min={12}
                max={26}
                step={1}
                onValueChange={(val) => updateConfig('bodyFontSize', val[0])}
              />
            </div>

            {/* H1 Heading Font Size */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Heading1 className="h-3 w-3 text-indigo-400" />
                  {t('panel.h1Size')}
                </span>
                <span className="font-mono text-indigo-400 font-medium text-[11px]">
                  {config.h1FontSize || 28}px
                </span>
              </div>
              <Slider
                value={[config.h1FontSize || 28]}
                min={18}
                max={48}
                step={1}
                onValueChange={(val) => updateConfig('h1FontSize', val[0])}
              />
            </div>

            {/* H2 Heading Font Size */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Heading2 className="h-3 w-3 text-sky-400" />
                  {t('panel.h2Size')}
                </span>
                <span className="font-mono text-sky-400 font-medium text-[11px]">
                  {config.h2FontSize || 22}px
                </span>
              </div>
              <Slider
                value={[config.h2FontSize || 22]}
                min={16}
                max={38}
                step={1}
                onValueChange={(val) => updateConfig('h2FontSize', val[0])}
              />
            </div>

            {/* H3 Heading Font Size */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground flex items-center gap-1">
                  <Heading3 className="h-3 w-3 text-amber-400" />
                  {t('panel.h3Size')}
                </span>
                <span className="font-mono text-amber-400 font-medium text-[11px]">
                  {config.h3FontSize || 18}px
                </span>
              </div>
              <Slider
                value={[config.h3FontSize || 18]}
                min={14}
                max={32}
                step={1}
                onValueChange={(val) => updateConfig('h3FontSize', val[0])}
              />
            </div>

            {/* Body Line Height */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="text-muted-foreground">{t('panel.bodyLineHeight')}</span>
                <span className="font-mono text-muted-foreground text-[11px]">
                  {(config.bodyLineHeight || 1.7).toFixed(1)}
                </span>
              </div>
              <Slider
                value={[config.bodyLineHeight || 1.7]}
                min={1.2}
                max={2.2}
                step={0.1}
                onValueChange={(val) => updateConfig('bodyLineHeight', val[0])}
              />
            </div>
          </div>

          {/* Metrics & Container Controls */}
          <div className="space-y-3 pt-2 border-t border-border/50">
            <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <LayoutGrid className="h-3.5 w-3.5 text-emerald-400" />
              {t('panel.structureTitle')}
            </Label>

            {/* Outer Padding Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{t('panel.outerPadding')}</span>
                <span className="font-mono text-muted-foreground">{config.padding}px</span>
              </div>
              <Slider
                value={[config.padding]}
                min={12}
                max={64}
                step={2}
                onValueChange={(val) => updateConfig('padding', val[0])}
              />
            </div>

            {/* Card Radius Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{t('panel.borderRadius')}</span>
                <span className="font-mono text-muted-foreground">{config.borderRadius}px</span>
              </div>
              <Slider
                value={[config.borderRadius]}
                min={0}
                max={32}
                step={2}
                onValueChange={(val) => updateConfig('borderRadius', val[0])}
              />
            </div>

            {/* Shadow & Font Family Selectors */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1">
                <Label className="text-[11px]">{t('panel.shadowLabel')}</Label>
                <Select
                  value={config.shadow}
                  onValueChange={(val) => updateConfig('shadow', val as ShadowStyle)}
                >
                  <SelectTrigger className="h-8 text-xs cursor-pointer">
                    <SelectValue placeholder={t('panel.shadowPlaceholder')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">{t('panel.shadowNone')}</SelectItem>
                    <SelectItem value="sm">{t('panel.shadowSm')}</SelectItem>
                    <SelectItem value="md">{t('panel.shadowMd')}</SelectItem>
                    <SelectItem value="lg">{t('panel.shadowLg')}</SelectItem>
                    <SelectItem value="xl">{t('panel.shadowXl')}</SelectItem>
                    <SelectItem value="2xl">{t('panel.shadow2xl')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-[11px]">{t('panel.fontFamilyLabel')}</Label>
                <Select
                  value={config.fontFamily}
                  onValueChange={(val) => updateConfig('fontFamily', val as FontFamily)}
                >
                  <SelectTrigger className="h-8 text-xs cursor-pointer">
                    <SelectValue placeholder={t('panel.fontPlaceholder')} />
                  </SelectTrigger>
                  <SelectContent className="max-h-[280px]">
                    {FONT_REGISTRY.map((font) => (
                      <SelectItem
                        key={font.id}
                        value={font.id}
                        textValue={font.label}
                      >
                        <span
                          className="flex items-baseline gap-2"
                          style={{ fontFamily: font.stack }}
                        >
                          <span className="text-[13px]">{font.label}</span>
                          <span className="text-[10px] opacity-60">
                            {font.previewText}
                          </span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: 平台与水印 */}
        <TabsContent value="branding" className="space-y-4 mt-0">
          {/* Thread Mode Toggle */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <Layers className="h-3.5 w-3.5 text-indigo-400" />
                {t('panel.threadModeTitle')}
              </Label>
              <Switch
                checked={config.isThreadMode}
                onCheckedChange={(checked) => updateConfig('isThreadMode', checked)}
              />
            </div>

            {config.isThreadMode && (
              <div className="flex items-center justify-between pt-1 text-xs">
                <span className="text-muted-foreground text-[11px]">
                  {t('panel.threadBadgeHint')}
                </span>
                <Switch
                  checked={config.showThreadBadge}
                  onCheckedChange={(checked) => updateConfig('showThreadBadge', checked)}
                />
              </div>
            )}
          </div>

          {/* Watermark & QR Code Section */}
          <div className="space-y-3 pt-2 border-t border-border/50">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <User className="h-3.5 w-3.5 text-pink-400" />
                {t('panel.brandTitle')}
              </Label>
              <Switch
                checked={config.watermark.enabled}
                onCheckedChange={(checked) => updateWatermark('enabled', checked)}
              />
            </div>

            {config.watermark.enabled && (
              <div className="space-y-2.5 pt-1">
                {/* QR Code Toggle */}
                <div className="flex items-center justify-between p-2 rounded-lg border border-border/60 bg-muted/20">
                  <span className="text-[11px] font-medium flex items-center gap-1.5">
                    <QrCode className="h-3.5 w-3.5 text-indigo-400" />
                    {t('panel.qrToggle')}
                  </span>
                  <Switch
                    checked={config.watermark.showQrCode !== false}
                    onCheckedChange={(checked) => updateWatermark('showQrCode', checked)}
                  />
                </div>

                {config.watermark.showQrCode !== false && (
                  <div className="space-y-1">
                    <Label className="text-[11px]">{t('panel.qrUrlLabel')}</Label>
                    <Input
                      className="h-8 text-xs font-mono"
                      value={config.watermark.qrCodeUrl || config.watermark.url || ''}
                      onChange={(e) => updateWatermark('qrCodeUrl', e.target.value)}
                      placeholder={t('panel.qrUrlPlaceholder')}
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <Label className="text-[11px]">{t('panel.platformLabel')}</Label>
                  <Select
                    value={config.watermark.platform || 'x'}
                    onValueChange={(val) => updateWatermark('platform', val as SocialPlatform)}
                  >
                    <SelectTrigger className="h-8 text-xs cursor-pointer">
                      <SelectValue placeholder={t('panel.platformPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                      {SOCIAL_PLATFORMS.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))}
                      <SelectItem value="custom">{t('panel.platformCustom')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-[11px]">{t('panel.authorLabel')}</Label>
                    <Input
                      className="h-8 text-xs"
                      value={config.watermark.author}
                      onChange={(e) => updateWatermark('author', e.target.value)}
                      placeholder={t('panel.authorPlaceholder')}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[11px]">{t('panel.sloganLabel')}</Label>
                    <Input
                      className="h-8 text-xs"
                      value={config.watermark.title}
                      onChange={(e) => updateWatermark('title', e.target.value)}
                      placeholder={t('panel.sloganPlaceholder')}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label className="text-[11px]">{t('panel.handleLabel')}</Label>
                  <Input
                    className="h-8 text-xs"
                    value={config.watermark.url}
                    onChange={(e) => updateWatermark('url', e.target.value)}
                    placeholder={t('panel.handlePlaceholder')}
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <Label className="text-[11px]">{t('panel.avatarLabel')}</Label>
                    <label className="text-[10px] text-primary hover:underline cursor-pointer flex items-center gap-1 font-medium">
                      <Upload className="h-3 w-3" />
                      <span>{t('panel.uploadAvatar')}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0]
                          if (file) {
                            const reader = new FileReader()
                            reader.onload = (evt) => {
                              const res = evt.target?.result as string
                              if (res) updateWatermark('avatarUrl', res)
                            }
                            reader.readAsDataURL(file)
                          }
                        }}
                      />
                    </label>
                  </div>
                  <Input
                    className="h-8 text-xs font-mono"
                    value={config.watermark.avatarUrl}
                    onChange={(e) => updateWatermark('avatarUrl', e.target.value)}
                    placeholder={t('panel.avatarPlaceholder')}
                  />
                </div>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
      </div>
    </div>
  )
}
