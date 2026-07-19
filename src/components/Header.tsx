import React, { useState } from 'react'
import {
  Download,
  Copy,
  Check,
  Sun,
  Moon,
  Github,
  Languages,
  Layers,
  Dices,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from './ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'
import { ExportScale, ExportFormat } from '../types'
import { SUPPORTED_LANGUAGES } from '../i18n'

interface HeaderProps {
  format: ExportFormat
  scale: ExportScale
  onFormatChange: (format: ExportFormat) => void
  onScaleChange: (scale: ExportScale) => void
  onExport: () => Promise<void>
  onExportStitchedLong?: () => Promise<void>
  onShuffleStyle?: () => void
  onCopy: (scale: ExportScale) => Promise<void>
  isExporting: boolean
  isDarkMode: boolean
  onToggleDarkMode: () => void
  totalPages?: number
}

export const Header: React.FC<HeaderProps> = ({
  format,
  scale,
  onFormatChange,
  onScaleChange,
  onExport,
  onExportStitchedLong,
  onShuffleStyle,
  onCopy,
  isExporting,
  isDarkMode,
  onToggleDarkMode,
  totalPages = 1,
}) => {
  const { t, i18n } = useTranslation()
  const [copied, setCopied] = useState(false)
  const [downloading, setDownloading] = useState(false)
  const [downloadingLong, setDownloadingLong] = useState(false)

  const handleCopy = async () => {
    try {
      setCopied(true)
      await onCopy(scale)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const handleDownload = async () => {
    try {
      setDownloading(true)
      await onExport()
    } finally {
      setDownloading(false)
    }
  }

  const handleDownloadLong = async () => {
    if (!onExportStitchedLong) return
    try {
      setDownloadingLong(true)
      await onExportStitchedLong()
    } finally {
      setDownloadingLong(false)
    }
  }

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code)
  }

  const formatLabel = format === 'jpeg' ? 'JPG' : format.toUpperCase()

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl px-4 lg:px-8 py-3 transition-colors shadow-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 max-w-7xl mx-auto">
        {/* Logo & Title */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-3">
            <img
              src="/favicon.svg"
              alt="Inkweft Logo"
              className="h-9 w-9 rounded-xl shadow-lg shadow-indigo-500/25 transition-transform hover:scale-105 select-none"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base tracking-tight text-foreground">
                  {t('header.wordmark')}
                </h1>
                <span className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {t('header.cnName')}
                </span>
              </div>
              <p className="text-xs text-muted-foreground hidden xs:block">
                {t('header.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:hidden">
            <Button
              size="sm"
              variant="ghost"
              onClick={onToggleDarkMode}
              title={isDarkMode ? t('header.toggleLight') : t('header.toggleDark')}
              className="min-h-[44px] min-w-[44px] p-0"
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </Button>
          </div>
        </div>

        {/* Actions Toolbar */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
          {/* Scale & Format Selectors */}
          <div className="flex items-center gap-1.5">
            <Select
              value={scale.toString()}
              onValueChange={(val) => onScaleChange(Number(val) as ExportScale)}
            >
              <SelectTrigger className="w-auto h-9 sm:h-8 min-h-[44px] sm:min-h-0 min-w-[5.8rem] text-xs bg-background border-border/60">
                <SelectValue placeholder={t('header.scaleLabel')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">{t('header.scale_1x')}</SelectItem>
                <SelectItem value="2">{t('header.scale_2x')}</SelectItem>
                <SelectItem value="3">{t('header.scale_3x')}</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={format}
              onValueChange={(val) => onFormatChange(val as ExportFormat)}
            >
              <SelectTrigger className="w-auto h-9 sm:h-8 min-h-[44px] sm:min-h-0 min-w-[5.4rem] text-xs bg-background border-border/60 font-medium">
                <SelectValue placeholder={t('header.formatLabel')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG</SelectItem>
                <SelectItem value="jpeg">JPG</SelectItem>
                <SelectItem value="webp">WebP</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Copy Button */}
          <Button
            size="sm"
            variant="secondary"
            onClick={handleCopy}
            disabled={isExporting}
            className="h-9 sm:h-8 min-h-[44px] sm:min-h-0 text-xs gap-1.5 bg-secondary/80 hover:bg-secondary border border-border/40"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                {t('header.copied')}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {t('header.copy')}
              </>
            )}
          </Button>

          {/* Download Button */}
          <Button
            size="sm"
            variant="gradient"
            onClick={handleDownload}
            disabled={isExporting || downloading || downloadingLong}
            className="h-9 sm:h-8 min-h-[44px] sm:min-h-0 text-xs gap-1.5 shadow-indigo-500/25 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            {downloading ? t('header.downloading') : t('header.download', { format: formatLabel })}
          </Button>

          {/* Style Shuffle Button */}
          {onShuffleStyle && (
            <Button
              size="sm"
              variant="outline"
              onClick={onShuffleStyle}
              disabled={isExporting}
              className="h-9 sm:h-8 min-h-[44px] sm:min-h-0 text-xs gap-1.5 border-purple-500/40 text-purple-400 hover:bg-purple-500/10 shadow-sm cursor-pointer"
              title={t('header.shuffleTooltip')}
            >
              <Dices className="h-3.5 w-3.5 text-purple-400" />
              {t('header.shuffleStyle')}
            </Button>
          )}

          {/* Stitched Long Image Button (if totalPages > 1) */}
          {totalPages > 1 && onExportStitchedLong && (
            <Button
              size="sm"
              variant="outline"
              onClick={handleDownloadLong}
              disabled={isExporting || downloading || downloadingLong}
              className="h-9 sm:h-8 min-h-[44px] sm:min-h-0 text-xs gap-1.5 border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 shadow-sm cursor-pointer"
              title={t('app.exportStitchedLongTooltip')}
            >
              <Layers className="h-3.5 w-3.5 text-indigo-400" />
              {downloadingLong
                ? t('header.downloading')
                : t('header.downloadLong', { format: formatLabel })}
            </Button>
          )}

          {/* Language Switcher */}
          <Select value={i18n.language} onValueChange={handleLanguageChange}>
            <SelectTrigger
              className="w-auto h-9 sm:h-8 min-h-[44px] sm:min-h-0 min-w-[2.5rem] text-xs bg-background border-border/60 px-2"
              title={t('header.language')}
            >
              <Languages className="h-3.5 w-3.5" />
            </SelectTrigger>
            <SelectContent>
              {SUPPORTED_LANGUAGES.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  <span className="flex items-center gap-2">
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* GitHub link */}
          <a
            href="https://github.com/dxer/inkweft"
            target="_blank"
            rel="noreferrer"
            title="GitHub"
            className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden md:block"
          >
            <Github className="h-4 w-4" />
          </a>

          {/* Light/Dark Mode Switcher (icon-only, 最右端) */}
          <Button
            size="icon"
            variant="ghost"
            onClick={onToggleDarkMode}
            title={isDarkMode ? t('header.toggleLight') : t('header.toggleDark')}
            className="h-9 w-9 hidden sm:flex text-muted-foreground hover:text-foreground"
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-700" />
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
