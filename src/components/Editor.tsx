import React from 'react'
import {
  Sparkles,
  Highlighter,
  RotateCcw,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PosterInspiration, CardConfig } from '../types'
import { Button } from './ui/button'

interface EditorProps {
  value: string
  onChange: (value: string) => void
  fontSize: number
  onFontSizeChange: (fontSize: number) => void
  onLoadDemo?: () => void
  onApplyInspiration?: (inspiration: PosterInspiration) => void
  onApplySmartConfig?: (configPartial: Partial<CardConfig>, message: string) => void
}

export const Editor: React.FC<EditorProps> = ({
  value,
  onChange,
  onLoadDemo,
}) => {
  const { t } = useTranslation()

  const insertHighlighterAccent = () => {
    const textarea = document.getElementById(
      'markdown-editor-textarea'
    ) as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const highlightText = selectedText
      ? `==${selectedText}==`
      : `==${t('editor.highlightPlaceholder')}==`

    const newValue =
      value.substring(0, start) + highlightText + value.substring(end)
    onChange(newValue)

    setTimeout(() => {
      textarea.focus()
      if (selectedText) {
        textarea.setSelectionRange(
          start + highlightText.length,
          start + highlightText.length
        )
      } else {
        const placeholder = t('editor.highlightPlaceholder')
        textarea.setSelectionRange(start + 2, start + 2 + placeholder.length)
      }
    }, 50)
  }

  return (
    <div className="flex flex-col h-full border border-border/60 rounded-xl bg-card/60 backdrop-blur-sm shadow-sm overflow-hidden">
      {/* Editor Header Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border/60 bg-muted/30">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold text-foreground">
            {t('editor.title')}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Text Highlighter Accent Button */}
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-[11px] px-2.5 text-amber-400 border-amber-400/40 hover:bg-amber-400/10 cursor-pointer shrink-0 whitespace-nowrap"
            onClick={insertHighlighterAccent}
            title={t('editor.highlightTooltip')}
          >
            <Highlighter className="h-3.5 w-3.5 mr-1" />
            {t('editor.highlight')}
          </Button>

          {/* Load Demo Content Button */}
          {onLoadDemo && (
            <Button
              size="sm"
              variant="outline"
              className="h-7 text-[11px] px-2.5 gap-1 cursor-pointer shrink-0 whitespace-nowrap"
              onClick={onLoadDemo}
              title={t('editor.loadDemoTooltip')}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {t('editor.loadDemo')}
            </Button>
          )}
        </div>
      </div>

      {/* Main Textarea */}
      <div className="flex-1 p-3 relative">
        <textarea
          id="markdown-editor-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={t('editor.placeholder')}
          className="w-full h-full bg-transparent resize-none outline-none font-mono text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/60"
        />
      </div>

      {/* Editor Footer Status Bar */}
      <div className="flex items-center justify-between p-2.5 border-t border-border/60 bg-muted/20 text-[11px] text-muted-foreground">
        <div className="flex items-center gap-3">
          <span>{t('editor.words')}: {value.length}</span>
          <span>{t('editor.lines')}: {value ? value.split('\n').length : 0}</span>
        </div>
        <span className="italic">{t('editor.footerHint')}</span>
      </div>
    </div>
  )
}
