import React, { useState, useEffect, useRef, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Header } from './components/Header'
import { Editor } from './components/Editor'
import { PreviewCard } from './components/PreviewCard'
import { ControlPanel } from './components/ControlPanel'
import { CardConfig, ExportFormat, ExportScale, PosterInspiration } from './types'
import { DEFAULT_CARD_CONFIG, DEMO_MARKDOWN, buildDemoMarkdown } from './constants/defaults'
import { exportCardImage, exportThreadCardsAsZip, copyCardToClipboard, exportStitchedLongImage } from './utils/exporter'
import { exportThreadAsGif } from './utils/gifExporter'
import { analyzeAndApplySmartLayout } from './utils/smartLayout'
import { autoPaginateMarkdown } from './utils/smartPaginator'
import { getRandomCardConfig } from './utils/shuffleStyle'
import { Tabs, TabsList, TabsTrigger, TabsContent } from './components/ui/tabs'
import { Button } from './components/ui/button'
import {
  Edit3,
  Sliders,
  Eye,
  ChevronLeft,
  ChevronRight,
  Download,
  Copy,
  Maximize2,
  X,
  ZoomIn,
  Check,
  Archive,
  Film,
  Layers,
} from 'lucide-react'

const STORAGE_KEY_MD = 'markdown2pic_content'
const STORAGE_KEY_CONFIG = 'markdown2pic_config'
const STORAGE_KEY_MODE = 'markdown2pic_mode'
const STORAGE_KEY_FORMAT = 'markdown2pic_export_format'
const STORAGE_KEY_SCALE = 'markdown2pic_export_scale'

export function App() {
  const { t } = useTranslation()
  const [markdown, setMarkdown] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY_MD) || DEMO_MARKDOWN
  })

  const [config, setConfig] = useState<CardConfig>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CONFIG)
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        console.error('Failed to parse saved config:', e)
      }
    }
    return DEFAULT_CARD_CONFIG
  })

  // Toast / Status notification message
  const [notification, setNotification] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setNotification(msg)
    setTimeout(() => setNotification(null), 3500)
  }

  // Thread mode page index (0-indexed)
  const [activeThreadIndex, setActiveThreadIndex] = useState(0)

  // Fullscreen Theater Mode State
  const [isTheaterMode, setIsTheaterMode] = useState(false)

  // Mobile tab control (< lg breakpoint)
  const [mobileTab, setMobileTab] = useState<'editor' | 'preview' | 'controls'>('preview')

  // Theater Mode: ESC 关闭 + body 滚动锁
  useEffect(() => {
    if (!isTheaterMode) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsTheaterMode(false)
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [isTheaterMode])

  // Zoom scale state for Stage Preview (0.75, 1)
  const [stageZoom, setStageZoom] = useState<number>(1)

  // Copy animation feedback
  const [copiedDock, setCopiedDock] = useState(false)

  // Split markdown into pages if Thread mode is active
  const threadPages = useMemo(() => {
    if (!config.isThreadMode || !markdown.trim()) {
      return [markdown]
    }
    // Split by horizontal rules (--- or *** or ___)
    const parts = markdown.split(/\n\s*(?:---|\*\*\*|___)\s*\n/)
    const filtered = parts.filter((p) => p.trim().length > 0)
    return filtered.length > 0 ? filtered : [markdown]
  }, [markdown, config.isThreadMode])

  // Ensure activeThreadIndex is within bounds
  useEffect(() => {
    if (activeThreadIndex >= threadPages.length) {
      setActiveThreadIndex(Math.max(0, threadPages.length - 1))
    }
  }, [threadPages.length, activeThreadIndex])

  // Light / Dark mode state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem(STORAGE_KEY_MODE)
    if (savedMode) {
      return savedMode === 'dark'
    }
    return true // Default dark mode
  })

  // Export format & scale (shared by all export entry points)
  const [exportFormat, setExportFormat] = useState<ExportFormat>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_FORMAT) as ExportFormat | null
    return saved || 'png'
  })
  const [exportScale, setExportScale] = useState<ExportScale>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_SCALE)
    return saved ? (Number(saved) as ExportScale) : 2
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_FORMAT, exportFormat)
  }, [exportFormat])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_SCALE, String(exportScale))
  }, [exportScale])

  useEffect(() => {
    const root = document.documentElement
    if (isDarkMode) {
      root.classList.add('dark')
      localStorage.setItem(STORAGE_KEY_MODE, 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem(STORAGE_KEY_MODE, 'light')
    }
  }, [isDarkMode])

  const [isExporting, setIsExporting] = useState(false)
  const cardRef = useRef<HTMLDivElement | null>(null)
  const theaterCardRef = useRef<HTMLDivElement | null>(null)

  // Auto save draft to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_MD, markdown)
  }, [markdown])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config))
  }, [config])

  const handleLoadDemo = () => {
    setMarkdown(buildDemoMarkdown())
    setConfig(DEFAULT_CARD_CONFIG)
    setActiveThreadIndex(0)
    showToast(t('app.toastDemoLoaded'))
  }

  const handleApplyInspiration = (inspiration: PosterInspiration) => {
    setMarkdown(inspiration.markdown)
    if (inspiration.configPartial) {
      setConfig((prev) => ({
        ...prev,
        ...inspiration.configPartial,
      }))
    }
    setActiveThreadIndex(0)
    showToast(t('app.toastInspirationApplied', { title: inspiration.title }))
  }

  const handleApplySmartConfig = (configPartial: Partial<CardConfig>, message: string) => {
    setConfig((prev) => ({
      ...prev,
      ...configPartial,
    }))
    showToast(message)
  }

  const handleSmartLayoutAction = () => {
    const result = analyzeAndApplySmartLayout(markdown)
    if (Object.keys(result.configPartial).length > 0) {
      handleApplySmartConfig(result.configPartial, result.summary)
    }
  }

  const handleAutoPaginateAction = () => {
    const { paginatedMarkdown, pageCount } = autoPaginateMarkdown(markdown, 320)
    setMarkdown(paginatedMarkdown)
    handleApplySmartConfig(
      { isThreadMode: true, showThreadBadge: true },
      t('app.toastPaginated', { count: pageCount })
    )
  }

  const handleShuffleStyleAction = () => {
    const result = getRandomCardConfig(config)
    setConfig((prev) => ({
      ...prev,
      ...result.configPartial,
    }))
    showToast(t('app.toastShuffled', { summary: result.summary }))
  }

  const handleResetDefaultsAction = () => {
    setConfig(DEFAULT_CARD_CONFIG)
    showToast(t('app.toastReset'))
  }

  const handleExport = async () => {
    const targetNode = cardRef.current || theaterCardRef.current
    if (!targetNode) return
    setIsExporting(true)
    try {
      const pageSuffix =
        config.isThreadMode && threadPages.length > 1
          ? `-page-${activeThreadIndex + 1}`
          : ''
      await exportCardImage(targetNode, exportFormat, exportScale, `markdown-card${pageSuffix}`)
    } catch (e) {
      alert(t('app.errorExport'))
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportAllPages = async () => {
    const targetNode = cardRef.current || theaterCardRef.current
    if (!targetNode) return
    setIsExporting(true)
    try {
      await exportThreadCardsAsZip(
        targetNode,
        threadPages.length,
        (idx) => setActiveThreadIndex(idx),
        exportFormat,
        exportScale,
        'markdown-cards-thread'
      )
    } catch (e) {
      alert(t('app.errorZip'))
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportThreadGif = async () => {
    const targetNode = cardRef.current || theaterCardRef.current
    if (!targetNode) return
    setIsExporting(true)
    try {
      showToast(t('app.toastGifStarting'))
      await exportThreadAsGif(
        targetNode,
        threadPages.length,
        (idx) => setActiveThreadIndex(idx),
        1.2,
        'markdown-thread-animation'
      )
    } catch (e) {
      alert(t('app.errorGif'))
    } finally {
      setIsExporting(false)
    }
  }

  const handleExportStitchedLong = async () => {
    const targetNode = cardRef.current || theaterCardRef.current
    if (!targetNode) return
    setIsExporting(true)
    try {
      showToast(t('app.toastStitchedStarting'))
      await exportStitchedLongImage(
        targetNode,
        threadPages.length,
        (idx) => setActiveThreadIndex(idx),
        exportFormat,
        exportScale,
        'markdown-cards-long'
      )
    } catch (e) {
      alert(t('app.errorStitched'))
    } finally {
      setIsExporting(false)
    }
  }

  const handleCopy = async (scale: ExportScale) => {
    const targetNode = cardRef.current || theaterCardRef.current
    if (!targetNode) return
    setIsExporting(true)
    try {
      await copyCardToClipboard(targetNode, scale)
      setCopiedDock(true)
      setTimeout(() => setCopiedDock(false), 2000)
    } catch (e) {
      alert(t('app.errorCopy'))
    } finally {
      setIsExporting(false)
    }
  }

  const currentMarkdownPage = threadPages[activeThreadIndex] || markdown

  // Global Keyboard Shortcuts Listener (Ctrl+Enter, Ctrl+Shift+C, Ctrl+Shift+T)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey

      if (isCmdOrCtrl && e.key === 'Enter') {
        e.preventDefault()
        handleExport()
      } else if (isCmdOrCtrl && e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault()
        handleCopy(2)
      } else if (isCmdOrCtrl && e.shiftKey && (e.key === 't' || e.key === 'T')) {
        e.preventDefault()
        setIsTheaterMode((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [exportFormat, exportScale, threadPages.length, activeThreadIndex])

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground transition-colors duration-200">
      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-indigo-600/90 backdrop-blur-md text-white text-xs font-semibold shadow-xl border border-indigo-400/30 animate-in fade-in slide-in-from-top-2 duration-200">
          ✨ {notification}
        </div>
      )}

      {/* Top Navigation Bar */}
      <Header
        format={exportFormat}
        scale={exportScale}
        onFormatChange={setExportFormat}
        onScaleChange={setExportScale}
        onExport={handleExport}
        onExportStitchedLong={handleExportStitchedLong}
        onShuffleStyle={handleShuffleStyleAction}
        onCopy={handleCopy}
        isExporting={isExporting}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        totalPages={threadPages.length}
      />

      {/* Fullscreen Theater Focus Overlay */}
      {isTheaterMode && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-between p-4 md:p-8 animate-in fade-in duration-200"
          onClick={() => setIsTheaterMode(false)}
        >
          {/* Top Bar */}
          <div
            className="w-full max-w-6xl flex items-center justify-between text-white border-b border-white/10 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-primary" />
              <span className="font-bold text-base">{t('app.theaterTitle')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="gradient"
                onClick={() => handleExport()}
                disabled={isExporting}
                className="text-xs gap-1.5 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                {t('app.theaterExport')}
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                onClick={() => setIsTheaterMode(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Centered Preview Card Target */}
          <div
            className="my-auto max-w-5xl w-full flex justify-center overflow-auto max-h-[80vh] p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <PreviewCard
              markdown={currentMarkdownPage}
              config={config}
              cardRef={theaterCardRef}
              pageIndex={activeThreadIndex + 1}
              totalPages={threadPages.length}
            />
          </div>

          {/* Footer Navigation */}
          {config.isThreadMode && threadPages.length > 1 && (
            <div
              className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-white cursor-pointer"
                disabled={activeThreadIndex === 0}
                onClick={() => setActiveThreadIndex((p) => p - 1)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-mono">
                {t('app.threadPageSimple', {
                  current: activeThreadIndex + 1,
                  total: threadPages.length,
                })}
              </span>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 text-white cursor-pointer"
                disabled={activeThreadIndex === threadPages.length - 1}
                onClick={() => setActiveThreadIndex((p) => p + 1)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-[1750px] w-full mx-auto p-3 lg:p-5">
        {/* Mobile Tabs View (Under 1024px) */}
        <div className="block lg:hidden">
          <Tabs value={mobileTab} onValueChange={(v) => setMobileTab(v as 'editor' | 'preview' | 'controls')} className="w-full">
            <TabsList className="grid grid-cols-3 w-full mb-4">
              <TabsTrigger value="editor" className="gap-1.5 cursor-pointer">
                <Edit3 className="h-3.5 w-3.5" />
                {t('app.mobileTabEditor')}
              </TabsTrigger>
              <TabsTrigger value="preview" className="gap-1.5 cursor-pointer">
                <Eye className="h-3.5 w-3.5" />
                {t('app.mobileTabPreview')}
              </TabsTrigger>
              <TabsTrigger value="controls" className="gap-1.5 cursor-pointer">
                <Sliders className="h-3.5 w-3.5" />
                {t('app.mobileTabControls')}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="editor">
              <div className="h-[55vh] min-h-[360px]">
                <Editor
                  value={markdown}
                  onChange={setMarkdown}
                  fontSize={config.editorFontSize || 14}
                  onFontSizeChange={(newSize) =>
                    setConfig((prev) => ({ ...prev, editorFontSize: newSize }))
                  }
                  onLoadDemo={handleLoadDemo}
                  onApplyInspiration={handleApplyInspiration}
                  onApplySmartConfig={handleApplySmartConfig}
                  onFileImported={(fname) =>
                    showToast(t('editor.toastFileImported', { filename: fname }))
                  }
                />
              </div>
            </TabsContent>

            <TabsContent value="preview">
              <div className="bg-muted/20 border border-border/40 rounded-xl p-4 min-h-[60vh] flex flex-col items-center justify-between bg-stage-pattern">
                {/* Mobile Thread Navigator */}
                {config.isThreadMode && threadPages.length > 1 && (
                  <div className="flex items-center gap-2 mb-3 bg-card px-3 py-1.5 rounded-full border border-border text-xs">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 cursor-pointer"
                      disabled={activeThreadIndex === 0}
                      onClick={() => setActiveThreadIndex((p) => p - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="font-mono">
                      {t('app.threadPageSimple', {
                        current: activeThreadIndex + 1,
                        total: threadPages.length,
                      })}
                    </span>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-6 w-6 cursor-pointer"
                      disabled={activeThreadIndex === threadPages.length - 1}
                      onClick={() => setActiveThreadIndex((p) => p + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <PreviewCard
                  markdown={currentMarkdownPage}
                  config={config}
                  cardRef={cardRef}
                  pageIndex={activeThreadIndex + 1}
                  totalPages={threadPages.length}
                />
              </div>
            </TabsContent>

            <TabsContent value="controls">
              <ControlPanel
                config={config}
                onChange={setConfig}
                onApplySmartLayout={handleSmartLayoutAction}
                onAutoPaginate={handleAutoPaginateAction}
                onApplyInspiration={handleApplyInspiration}
              />
            </TabsContent>
          </Tabs>
        </div>

        {/* Desktop 3-Column Studio Layout (1024px and above) */}
        <div className="hidden lg:grid grid-cols-12 gap-4 xl:gap-5 items-start">
          {/* Left: Markdown Editor (4 Cols) */}
          <div className="col-span-4 h-[calc(100vh-100px)] sticky top-16">
            <Editor
              value={markdown}
              onChange={setMarkdown}
              fontSize={config.editorFontSize || 14}
              onFontSizeChange={(newSize) =>
                setConfig((prev) => ({ ...prev, editorFontSize: newSize }))
              }
              onLoadDemo={handleLoadDemo}
              onApplyInspiration={handleApplyInspiration}
              onApplySmartConfig={handleApplySmartConfig}
              onFileImported={(fname) =>
                showToast(t('editor.toastFileImported', { filename: fname }))
              }
            />
          </div>

          {/* Center: Stage Live Card Preview (5 Cols with Studio Dot Pattern) */}
          <div className="col-span-5 flex flex-col items-center justify-between h-[calc(100vh-100px)] bg-card/60 border border-border/60 rounded-xl relative overflow-hidden backdrop-blur-sm shadow-sm group bg-stage-pattern">
            {/* Stage Top Header Bar */}
            <div className="w-full text-xs font-semibold text-muted-foreground flex items-center justify-between bg-muted/30 px-3 h-12 border-b border-border/60 shrink-0">
              <span className="flex items-center gap-1.5 text-foreground font-semibold">
                <Eye className="h-3.5 w-3.5 text-primary" />
                {t('app.stageTitle')}
              </span>

              <div className="flex items-center gap-1.5">
                {/* Thread GIF Animation Export Button */}
                {config.isThreadMode && threadPages.length > 1 && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-[11px] gap-1 px-2 border-pink-500/40 text-pink-400 hover:bg-pink-500/10 font-semibold cursor-pointer"
                    disabled={isExporting}
                    onClick={handleExportThreadGif}
                    title={t('app.exportGifTooltip')}
                  >
                    <Film className="h-3.5 w-3.5 text-pink-400" />
                    {t('app.exportGif')}
                  </Button>
                )}

                {/* Thread ZIP Batch Export Button */}
                {config.isThreadMode && threadPages.length > 1 && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-[11px] gap-1 px-2 border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 font-semibold cursor-pointer"
                    disabled={isExporting}
                    onClick={() => handleExportAllPages()}
                    title={t('app.exportZipTooltip')}
                  >
                    <Archive className="h-3.5 w-3.5 text-indigo-400" />
                    {t('app.exportZip', { count: threadPages.length })}
                  </Button>
                )}

                {/* Theater Mode Button */}
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-xs gap-1 text-muted-foreground hover:text-foreground cursor-pointer"
                  onClick={() => setIsTheaterMode(true)}
                  title={t('app.theaterModeTooltip')}
                >
                  <Maximize2 className="h-3.5 w-3.5 text-primary" />
                  {t('app.theaterMode')}
                </Button>
              </div>
            </div>

            {/* Preview Stage Card Target */}
            <div
              className="w-full flex justify-center my-auto py-2 transition-transform duration-200 origin-top"
              style={{ transform: `scale(${stageZoom})` }}
            >
              <PreviewCard
                markdown={currentMarkdownPage}
                config={config}
                cardRef={cardRef}
                pageIndex={activeThreadIndex + 1}
                totalPages={threadPages.length}
              />
            </div>

            {/* Floating Action Dock at Bottom */}
            <div className="sticky bottom-2 z-30 mt-3 flex items-center gap-2 bg-card/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-border shadow-xl text-xs">
              {/* Zoom Scale Picker */}
              <div className="flex items-center gap-1 border-r border-border/60 pr-2">
                <ZoomIn className="h-3.5 w-3.5 text-muted-foreground" />
                <button
                  onClick={() => setStageZoom(0.75)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                    stageZoom === 0.75
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  75%
                </button>
                <button
                  onClick={() => setStageZoom(1)}
                  className={`px-1.5 py-0.5 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                    stageZoom === 1
                      ? 'bg-primary text-primary-foreground font-semibold'
                      : 'hover:bg-muted text-muted-foreground'
                  }`}
                >
                  100%
                </button>
              </div>

              {/* Thread Page Switcher in Dock */}
              {config.isThreadMode && threadPages.length > 1 && (
                <div className="flex items-center gap-1 border-r border-border/60 pr-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 cursor-pointer"
                    disabled={activeThreadIndex === 0}
                    onClick={() => setActiveThreadIndex((p) => p - 1)}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <span className="font-mono text-[11px] px-1">
                    {t('app.threadPage', {
                      current: activeThreadIndex + 1,
                      total: threadPages.length,
                    })}
                  </span>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 cursor-pointer"
                    disabled={activeThreadIndex === threadPages.length - 1}
                    onClick={() => setActiveThreadIndex((p) => p + 1)}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}

              {/* Thread Export Actions in Floating Dock (if multi-page Thread) */}
              {config.isThreadMode && threadPages.length > 1 && (
                <div className="flex items-center gap-1.5 border-r border-border/60 pr-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-[11px] gap-1 px-2 border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 cursor-pointer"
                    onClick={handleExportStitchedLong}
                    disabled={isExporting}
                    title={t('app.exportStitchedLongTooltip')}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    {t('app.exportStitchedLong', { count: threadPages.length })}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-[11px] gap-1 px-2 border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 cursor-pointer"
                    onClick={handleExportAllPages}
                    disabled={isExporting}
                    title={t('app.exportZipTooltip')}
                  >
                    <Archive className="h-3.5 w-3.5" />
                    {t('app.exportZip', { count: threadPages.length })}
                  </Button>
                </div>
              )}

              {/* Quick Actions */}
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-[11px] gap-1 px-2 cursor-pointer"
                onClick={() => handleCopy(2)}
                disabled={isExporting}
              >
                {copiedDock ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {t('app.copy')}
              </Button>

              <Button
                size="sm"
                variant="gradient"
                className="h-7 text-[11px] gap-1 px-3 shadow-indigo-500/20 cursor-pointer"
                onClick={() => handleExport()}
                disabled={isExporting}
              >
                <Download className="h-3 w-3" />
                {t('app.downloadPng')}
              </Button>
            </div>
          </div>

          {/* Right: Control Panel (3 Cols) */}
          <div className="col-span-3 h-[calc(100vh-100px)] sticky top-16">
            <ControlPanel
              config={config}
              onChange={setConfig}
              onApplySmartLayout={handleSmartLayoutAction}
              onAutoPaginate={handleAutoPaginateAction}
              onApplyInspiration={handleApplyInspiration}
              onResetDefaults={handleResetDefaultsAction}
              onApplyPresetContentTemplate={(content) => {
                setMarkdown(content)
                showToast(t('app.toastDemoLoaded'))
              }}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
