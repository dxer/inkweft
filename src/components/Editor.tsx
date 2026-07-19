import React, { useState } from 'react'
import {
  Sparkles,
  Highlighter,
  RotateCcw,
  BookOpen,
  FileText,
  UploadCloud,
  Bold,
  Italic,
  Heading2,
  Quote,
  Code,
  Scissors,
  Clipboard,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PosterInspiration, CardConfig } from '../types'
import { buildPresetContentTemplates } from '../constants/templates'
import { Button } from './ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select'

interface EditorProps {
  value: string
  onChange: (value: string) => void
  fontSize: number
  onFontSizeChange: (fontSize: number) => void
  onLoadDemo?: () => void
  onApplyInspiration?: (inspiration: PosterInspiration) => void
  onApplySmartConfig?: (configPartial: Partial<CardConfig>, message: string) => void
  onFileImported?: (filename: string) => void
}

export const Editor: React.FC<EditorProps> = ({
  value,
  onChange,
  onLoadDemo,
  onFileImported,
}) => {
  const { t } = useTranslation()
  const [isDraggingOver, setIsDraggingOver] = useState(false)

  const insertSyntax = (before: string, after: string = '', defaultText: string = '') => {
    const textarea = document.getElementById(
      'markdown-editor-textarea'
    ) as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = value.substring(start, end)
    const textToUse = selectedText || defaultText
    const inserted = `${before}${textToUse}${after}`

    const newValue = value.substring(0, start) + inserted + value.substring(end)
    onChange(newValue)

    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(
        start + before.length + textToUse.length,
        start + before.length + textToUse.length
      )
    }, 50)
  }

  const handlePasteClipboard = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText()
        if (text) {
          onChange(text)
          onFileImported?.('Clipboard')
        }
      }
    } catch (e) {
      console.error('Failed to read clipboard:', e)
    }
  }

  const insertHighlighterAccent = () => {
    insertSyntax('==', '==', t('editor.highlightPlaceholder'))
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isDraggingOver) setIsDraggingOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDraggingOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDraggingOver(false)

    const file = e.dataTransfer.files?.[0]
    if (!file) return

    if (
      file.name.endsWith('.md') ||
      file.name.endsWith('.txt') ||
      file.name.endsWith('.markdown') ||
      file.type.startsWith('text/')
    ) {
      const reader = new FileReader()
      reader.onload = (evt) => {
        const content = evt.target?.result as string
        if (typeof content === 'string') {
          onChange(content)
          onFileImported?.(file.name)
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div
      className="relative flex flex-col h-full border border-border/60 rounded-xl bg-card/60 backdrop-blur-sm shadow-sm overflow-hidden"
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {/* Drag & Drop Visual Overlay */}
      {isDraggingOver && (
        <div className="absolute inset-0 z-50 bg-indigo-600/90 backdrop-blur-md flex flex-col items-center justify-center text-white gap-3 animate-in fade-in duration-150 p-6 text-center pointer-events-none">
          <UploadCloud className="w-12 h-12 animate-bounce text-amber-300" />
          <span className="font-bold text-base tracking-wide">
            {t('editor.dragDropOverlay')}
          </span>
        </div>
      )}

      {/* Editor Header Toolbar */}
      <div className="flex items-center justify-between px-3 h-12 border-b border-border/60 bg-muted/30 gap-2 shrink-0 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 shrink-0">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold text-foreground whitespace-nowrap">
            {t('editor.title')}
          </span>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick Markdown Formatting Group */}
          <div className="flex items-center gap-0.5 border-l border-r border-border/60 px-1">
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => insertSyntax('**', '**', 'bold text')}
              title="粗体 (**text**)"
            >
              <Bold className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => insertSyntax('*', '*', 'italic text')}
              title="斜体 (*text*)"
            >
              <Italic className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => insertSyntax('## ', '', 'Heading 2')}
              title="标题 (## Heading)"
            >
              <Heading2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => insertSyntax('> ', '', 'Quote text')}
              title="引用框 (> Quote)"
            >
              <Quote className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => insertSyntax('```typescript\n', '\n```', 'console.log("hello")')}
              title="代码块 (```code```)"
            >
              <Code className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 text-muted-foreground hover:text-indigo-400 cursor-pointer"
              onClick={() => insertSyntax('\n\n---\n\n')}
              title={t('editor.splitLineTooltip')}
            >
              <Scissors className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Paste Clipboard Button */}
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-[11px] px-2 text-indigo-400 border-indigo-500/40 hover:bg-indigo-500/10 cursor-pointer shrink-0 whitespace-nowrap"
            onClick={handlePasteClipboard}
            title={t('editor.pasteTooltip')}
          >
            <Clipboard className="h-3.5 w-3.5 mr-1" />
            {t('editor.paste')}
          </Button>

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
