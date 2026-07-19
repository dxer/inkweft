import React, { useMemo, useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { marked } from 'marked'
import markedKatex from 'marked-katex-extension'
import hljs from 'highlight.js'
import 'highlight.js/styles/atom-one-dark.css'
import 'katex/dist/katex.min.css'
import { CardConfig, SocialPlatform } from '../types'
import { THEMES } from '../constants/themes'
import { getFontDef } from '../constants/fonts'
import { ensureFontLoaded } from '../utils/fontLoader'
import { generateQrCodeDataUrl } from '../utils/qrGenerator'
import {
  startMermaidRender,
  finishMermaidRender,
} from '../utils/mermaidState'
import {
  Globe,
  User,
  Twitter,
  Linkedin,
  Instagram,
  AtSign,
  Pin,
  Bot,
  Code2,
  BookOpen,
  Github,
  Calendar,
  Sparkles,
} from 'lucide-react'

interface PreviewCardProps {
  markdown: string
  config: CardConfig
  cardRef: React.RefObject<HTMLDivElement | null>
  pageIndex?: number
  totalPages?: number
}

marked.use(
  markedKatex({
    throwOnError: false,
    output: 'html',
  })
)

marked.setOptions({
  gfm: true,
  breaks: true,
})

export const PreviewCard: React.FC<PreviewCardProps> = ({
  markdown,
  config,
  cardRef,
  pageIndex = 1,
  totalPages = 1,
}) => {
  const { t } = useTranslation()
  const currentTheme =
    THEMES.find((t) => t.id === config.themeId) || THEMES[0]

  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('')

  // Generate QR code data URL when URL changes
  useEffect(() => {
    const targetUrl =
      config.watermark?.qrCodeUrl || config.watermark?.url || ''
    if (config.watermark?.showQrCode && targetUrl) {
      generateQrCodeDataUrl(targetUrl, 90).then((res) => {
        setQrCodeDataUrl(res)
      })
    } else {
      setQrCodeDataUrl('')
    }
  }, [
    config.watermark?.showQrCode,
    config.watermark?.qrCodeUrl,
    config.watermark?.url,
  ])

  const renderedHtml = useMemo(() => {
    if (!markdown) return `<p class="opacity-50 font-italic">${t('preview.emptyContent')}</p>`

    try {
      const processedMarkdown = markdown.replace(
        /==([^=]+)==/g,
        '<mark>$1</mark>'
      )
      const parsed = marked.parse(processedMarkdown) as string
      const tempDiv = document.createElement('div')
      tempDiv.innerHTML = parsed

      // 1) 先把 ```mermaid 代码块换成占位符，交给 useEffect 异步渲染
      //    必须在 hljs 之前做，否则 hljs 会把 mermaid 源码当代码加亮
      tempDiv.querySelectorAll('code.language-mermaid').forEach((block) => {
        const pre = block.parentElement
        if (!pre) return
        const source = block.textContent || ''
        const holder = document.createElement('div')
        holder.className = 'mermaid'
        holder.setAttribute('data-mermaid', '1')
        holder.textContent = source
        pre.replaceWith(holder)
      })

      // 2) 其余代码块走 hljs
      tempDiv.querySelectorAll('pre code').forEach((block) => {
        hljs.highlightElement(block as HTMLElement)
      })
      return tempDiv.innerHTML
    } catch (e) {
      console.error('Marked parsing error:', e)
      return `<p class="text-rose-500">${t('preview.parseError')}</p>`
    }
  }, [markdown, t])

  const shadowStyles: Record<string, string> = {
    none: 'none',
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.08)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 0 30px rgba(0, 0, 0, 0.2)',
  }

  const aspectRatioStyle = useMemo(() => {
    switch (config.aspectRatio) {
      case '1:1':
        return { aspectRatio: '1 / 1' }
      case '4:5':
        return { aspectRatio: '4 / 5' }
      case '16:9':
        return { aspectRatio: '16 / 9' }
      case '2:3':
        return { aspectRatio: '2 / 3' }
      case '4:3':
        return { aspectRatio: '4 / 3' }
      case '3:4':
        return { aspectRatio: '3 / 4' }
      case '9:16':
        return { aspectRatio: '9 / 16' }
      case '2.38:1':
        return { aspectRatio: '2.38 / 1' }
      case 'custom':
        const w = config.customRatioW || 16
        const h = config.customRatioH || 9
        return { aspectRatio: `${w} / ${h}` }
      default:
        return {}
    }
  }, [config.aspectRatio, config.customRatioW, config.customRatioH])

  const PlatformIcon = ({ platform }: { platform?: SocialPlatform }) => {
    switch (platform) {
      case 'x':
        return <Twitter className="w-3.5 h-3.5 text-sky-400" />
      case 'linkedin':
        return <Linkedin className="w-3.5 h-3.5 text-blue-500" />
      case 'instagram':
        return <Instagram className="w-3.5 h-3.5 text-pink-500" />
      case 'threads':
        return <AtSign className="w-3.5 h-3.5 text-emerald-400" />
      case 'pinterest':
        return <Pin className="w-3.5 h-3.5 text-rose-500" />
      case 'reddit':
        return <Bot className="w-3.5 h-3.5 text-orange-500" />
      case 'devto':
        return <Code2 className="w-3.5 h-3.5 text-indigo-400" />
      case 'xiaohongshu':
        return <BookOpen className="w-3.5 h-3.5 text-red-500" />
      case 'github':
        return <Github className="w-3.5 h-3.5 text-slate-300" />
      default:
        return <Globe className="w-3.5 h-3.5 text-primary" />
    }
  }

  const fontDef = useMemo(
    () => getFontDef(config.fontFamily || currentTheme.fontFamily),
    [config.fontFamily, currentTheme.fontFamily]
  )

  // 字体按需加载（缺省/系统字体立即 resolve）
  useEffect(() => {
    ensureFontLoaded(config.fontFamily || currentTheme.fontFamily)
  }, [config.fontFamily, currentTheme.fontFamily])

  // Mermaid 异步渲染：dangerouslySetInnerHTML 注入后查找占位符
  // 每次渲染重读 dark 类，避免切换暗色后状态陈旧
  const isDarkMode =
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('dark')

  useEffect(() => {
    const root = cardRef.current
    if (!root) return
    const placeholders = root.querySelectorAll('div.mermaid[data-mermaid="1"]')
    if (placeholders.length === 0) return

    let cancelled = false
    startMermaidRender()

    import('mermaid')
      .then(({ default: mermaid }) => {
        if (cancelled) return
        mermaid.initialize({
          startOnLoad: false,
          theme: isDarkMode ? 'dark' : 'default',
          securityLevel: 'loose',
        })
        return mermaid.run({
          nodes: Array.from(placeholders) as HTMLElement[],
        })
      })
      .then(() => {
        if (!cancelled) {
          // 标记为已渲染，移除 data-mermaid 属性，避免重复处理
          placeholders.forEach((node) => {
            node.removeAttribute('data-mermaid')
          })
        }
        finishMermaidRender()
      })
      .catch((err) => {
        console.error('Mermaid render failed:', err)
        finishMermaidRender()
      })

    return () => {
      cancelled = true
    }
  }, [renderedHtml, isDarkMode])

  const wrapperBackground = useMemo(() => {
    if (
      config.customBgType === 'gradient' ||
      config.customBgType === 'solid' ||
      config.customBgType === 'image'
    ) {
      return config.customBgValue
    }
    return currentTheme.bgGradient
  }, [config.customBgType, config.customBgValue, currentTheme.bgGradient])

  const todayDateStr = useMemo(() => {
    const d = new Date()
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
  }, [])

  const cardStyle = config.cardStyle || 'mac'

  return (
    <div className="w-full flex justify-center overflow-x-auto p-2">
      {/* Outer Export Target Card Node */}
      <div
        ref={cardRef}
        id="export-card-node"
        className="relative transition-all max-w-full flex items-center justify-center bg-cover bg-center overflow-hidden min-w-[280px] sm:min-w-[500px]"
        style={{
          background: wrapperBackground,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: `${config.padding}px`,
        }}
      >
        {/* Ambient Radial Soft Glow Light Sphere behind Card */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen"
          style={{
            background: `radial-gradient(circle at 50% 20%, ${currentTheme.accentColor} 0%, transparent 60%)`,
          }}
        />

        {/* Outer Frame Wrapper for Card Styles */}
        <div
          className={`w-[540px] max-w-full transition-all relative z-10 ${
            cardStyle === 'gradient-border'
              ? 'p-[3px] rounded-[18px] bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 shadow-2xl'
              : cardStyle === 'ticket'
              ? 'border-2 border-dashed border-white/40 p-1 rounded-xl'
              : cardStyle === 'neon-glow'
              ? 'p-[3px] rounded-[20px] bg-gradient-to-tr from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_35px_rgba(56,189,248,0.45)] ring-1 ring-cyan-300/50'
              : cardStyle === 'glassmorphism-card'
              ? 'p-2 rounded-[22px] bg-white/10 dark:bg-white/5 backdrop-blur-2xl border border-white/30 shadow-2xl ring-1 ring-white/20'
              : cardStyle === 'stamp'
              ? 'p-2.5 rounded-lg border-4 border-dotted border-amber-500/40 bg-amber-500/5 shadow-xl'
              : cardStyle === 'minimal-shadow'
              ? 'p-1 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] border border-white/20'
              : ''
          }`}
        >
          {/* Inner Card Container with Apple Top Highlight Line */}
          <div
            className={`w-full transition-all relative overflow-hidden flex flex-col justify-between border border-white/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.25)]`}
            style={{
              fontFamily: fontDef.stack,
              backgroundColor: currentTheme.cardBg,
              color: currentTheme.cardTextColor,
              borderRadius: `${config.borderRadius}px`,
              boxShadow: shadowStyles[config.shadow] || shadowStyles.xl,
              padding: cardStyle === 'polaroid' ? '24px 24px 44px 24px' : `${config.cardPadding}px`,
              minHeight: config.aspectRatio === 'auto' ? '280px' : undefined,
              backdropFilter: config.glassmorphism
                ? `blur(${config.glassBlur}px)`
                : 'none',
              WebkitBackdropFilter: config.glassmorphism
                ? `blur(${config.glassBlur}px)`
                : 'none',
              ...aspectRatioStyle,
            }}
          >
            {/* Subtle Noise Texture overlay */}
            <div className="absolute inset-0 bg-noise-overlay pointer-events-none opacity-40" />

            {/* Thread Page Badge Header (if Thread Mode is on) */}
            {config.isThreadMode && config.showThreadBadge && totalPages > 1 && (
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-black/30 text-white/90 backdrop-blur-md border border-white/20 shadow-md">
                <span>{pageIndex}</span>
                <span className="opacity-60">/</span>
                <span className="opacity-80">{totalPages}</span>
              </div>
            )}

            {/* Poster Header Section */}
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                {/* STYLE 1: Mac Window Chrome Header */}
                {cardStyle === 'mac' && config.showMacChrome && (
                  <div className="flex items-center gap-1.5 mb-4 pb-2 border-b border-white/10 opacity-85">
                    <span className="w-3 h-3 rounded-full bg-rose-500/90 inline-block shadow-sm" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/90 inline-block shadow-sm" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/90 inline-block shadow-sm" />
                  </div>
                )}

                {/* STYLE 2: Magazine / Editorial Header */}
                {cardStyle === 'magazine' && (
                  <div className="mb-4 pb-3 border-b-2 border-double border-white/25 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30 shadow-sm">
                        {config.posterCategoryBadge || t('preview.defaultCategoryBadge')}
                      </span>
                    </div>
                    {config.posterShowDate !== false && (
                      <div className="flex items-center gap-1 text-[11px] font-mono opacity-75">
                        <Calendar className="w-3 h-3" />
                        <span>{todayDateStr}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* STYLE 3: Clean / Ticket / Other Header Badge */}
                {cardStyle !== 'mac' &&
                  cardStyle !== 'magazine' &&
                  config.posterCategoryBadge && (
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wider opacity-85 uppercase">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>{config.posterCategoryBadge}</span>
                      </div>
                      {config.posterShowDate !== false && (
                        <span className="text-[10px] font-mono opacity-65">
                          {todayDateStr}
                        </span>
                      )}
                    </div>
                  )}

                {/* Markdown Rendered Content */}
                <div
                  className="markdown-body"
                  style={
                    {
                      '--accent-color': currentTheme.accentColor,
                      '--code-bg': currentTheme.codeBg,
                      '--code-text': currentTheme.codeTextColor,
                      '--body-size': `${config.bodyFontSize || config.fontSize || 15}px`,
                      '--h1-size': `${config.h1FontSize || 28}px`,
                      '--h2-size': `${config.h2FontSize || 22}px`,
                      '--h3-size': `${config.h3FontSize || 18}px`,
                      '--body-line-height': `${config.bodyLineHeight || 1.7}`,
                    } as React.CSSProperties
                  }
                  dangerouslySetInnerHTML={{ __html: renderedHtml }}
                />
              </div>
            </div>

            {/* Watermark / Brand Footer Section */}
            {config.watermark.enabled && (
              <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3 text-xs opacity-95 relative z-10 shrink-0">
                <div className="flex items-center gap-2.5">
                  {config.watermark.avatarUrl ? (
                    <img
                      src={config.watermark.avatarUrl}
                      alt={config.watermark.author}
                      className="w-8 h-8 rounded-full object-cover border-2 border-white/40 shadow-md shrink-0 transition-transform hover:scale-105"
                      {...(config.watermark.avatarUrl.startsWith('http')
                        ? { crossOrigin: 'anonymous' }
                        : {})}
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white border border-white/40 shadow-sm shrink-0 font-bold text-xs">
                      {(config.watermark.author || 'A').substring(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="font-bold tracking-tight text-sm leading-none">
                      {config.watermark.author || t('preview.defaultAuthor')}
                    </span>
                    {config.watermark.title && (
                      <span className="text-[11px] opacity-75 mt-0.5 font-medium">
                        {config.watermark.title}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {config.watermark.url && (
                    <div className="flex items-center gap-1.5 opacity-90 text-[11px] font-mono bg-black/20 dark:bg-white/10 px-2.5 py-1 rounded-md border border-white/15 shadow-sm">
                      <PlatformIcon platform={config.watermark.platform} />
                      <span>{config.watermark.url}</span>
                    </div>
                  )}

                  {/* Poster QR Code Image */}
                  {config.watermark.showQrCode && qrCodeDataUrl && (
                    <div className="p-1 bg-white rounded-md shadow-md border border-black/10 shrink-0">
                      <img
                        src={qrCodeDataUrl}
                        alt={t('preview.qrAlt')}
                        className="w-10 h-10 object-contain"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
