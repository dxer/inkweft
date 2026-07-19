import { marked } from 'marked'

interface Block {
  raw: string
  type: string
  isAtomic: boolean
}

export function autoPaginateMarkdown(
  markdown: string,
  maxCharsPerPage: number = 320
): { paginatedMarkdown: string; pageCount: number } {
  const text = markdown.trim()
  if (!text) {
    return { paginatedMarkdown: '', pageCount: 0 }
  }

  // 1) 用 marked.lexer 提取 AST Tokens
  let tokens: ReturnType<typeof marked.lexer>
  try {
    tokens = marked.lexer(text)
  } catch {
    return { paginatedMarkdown: text, pageCount: 1 }
  }

  // 2) 检查用户是否已手动插入顶层 HR 分割线 (仅尊重顶层 hr token，避免误判代码块内部的 ---)
  const hasManualHr = tokens.some((t) => t.type === 'hr')
  if (hasManualHr) {
    const pages: string[] = []
    let currentTokens: string[] = []
    for (const tok of tokens) {
      if (tok.type === 'hr') {
        if (currentTokens.length > 0) {
          pages.push(currentTokens.join('\n\n').trim())
          currentTokens = []
        }
      } else {
        const raw = (tok as { raw?: string }).raw ?? ''
        if (raw.trim()) {
          currentTokens.push(raw.trim())
        }
      }
    }
    if (currentTokens.length > 0) {
      pages.push(currentTokens.join('\n\n').trim())
    }
    const filteredPages = pages.filter((p) => p.length > 0)
    return {
      paginatedMarkdown: filteredPages.join('\n\n---\n\n'),
      pageCount: Math.max(1, filteredPages.length),
    }
  }

  // 3) 按 H2 / H3 标题切分 Section
  const sections: Block[][] = []
  let current: Block[] = []

  for (const tok of tokens) {
    const raw = (tok as { raw?: string }).raw ?? ''
    if (!raw.trim()) continue

    if (
      tok.type === 'heading' &&
      (tok as { depth?: number }).depth &&
      [2, 3].includes((tok as { depth: number }).depth) &&
      current.length > 0
    ) {
      sections.push(current)
      current = []
    }

    const isAtomic = ['code', 'table', 'list', 'blockquote', 'html'].includes(
      tok.type
    )
    current.push({ raw: raw.trim(), type: tok.type, isAtomic })
  }
  if (current.length > 0) sections.push(current)

  // 4) 贪婪装箱 + 段落/句子无损回退切分
  const pages: string[] = []
  let buf: string[] = []
  let bufLen = 0

  const flush = () => {
    if (buf.length > 0) {
      pages.push(buf.join('\n\n').trim())
      buf = []
      bufLen = 0
    }
  }

  for (const section of sections) {
    const sectionText = section.map((b) => b.raw).join('\n\n').trim()
    if (!sectionText) continue

    // 单 section 超长 -> 先清空 buf，再进行段落/句子回退切分
    if (sectionText.length > maxCharsPerPage) {
      flush()
      const subPages = splitSectionByParagraph(section, maxCharsPerPage)
      pages.push(...subPages)
      continue
    }

    if (bufLen + sectionText.length > maxCharsPerPage && buf.length > 0) {
      flush()
    }
    buf.push(sectionText)
    bufLen += sectionText.length
  }
  flush()

  const result = pages.length > 0 ? pages : [text]

  return {
    paginatedMarkdown: result.join('\n\n---\n\n'),
    pageCount: result.length,
  }
}

function splitSectionByParagraph(
  section: Block[],
  maxChars: number
): string[] {
  const pages: string[] = []
  let buf = ''

  for (const block of section) {
    const piece = block.raw.trim()
    if (!piece) continue

    // atomic 块（代码/表格/列表/blockquote）不可二次切分，整块保留
    if (block.isAtomic) {
      if (buf && (buf + '\n\n' + piece).length > maxChars) {
        pages.push(buf.trim())
        buf = ''
      }
      buf = buf ? buf + '\n\n' + piece : piece
      continue
    }

    // 非 atomic：单块超限 -> 严格保持标点与空格切分句子
    const chunks =
      piece.length > maxChars ? splitLongParagraph(piece, maxChars) : [piece]

    for (const chunk of chunks) {
      if (buf && (buf + '\n\n' + chunk).length > maxChars) {
        pages.push(buf.trim())
        buf = ''
      }
      buf = buf ? buf + '\n\n' + chunk : chunk
    }
  }
  if (buf) pages.push(buf.trim())

  return pages.length > 0
    ? pages
    : [section.map((b) => b.raw).join('\n\n').trim()]
}

/**
 * 按句号等边界切分段落，100% 完整保留原始字符与空格
 */
function splitLongParagraph(text: string, maxChars: number): string[] {
  // 匹配句子及其随后的标点与空格，确保绝对无损
  const sentenceRegex = /[^。！？.!?]+(?:[。！？.!?]+\s*)?|.+/g
  const sentences = text.match(sentenceRegex) || [text]

  const out: string[] = []
  let buf = ''

  for (const sentence of sentences) {
    if (!sentence) continue
    if (buf && (buf + sentence).length > maxChars) {
      out.push(buf.trim())
      buf = ''
    }
    buf += sentence
  }
  if (buf) out.push(buf.trim())

  // 超长单句硬切兜底（极罕见情况）
  const finalOut: string[] = []
  for (const piece of out) {
    if (piece.length <= maxChars) {
      finalOut.push(piece)
    } else {
      for (let i = 0; i < piece.length; i += maxChars) {
        finalOut.push(piece.slice(i, i + maxChars))
      }
    }
  }
  return finalOut.length > 0 ? finalOut : [text]
}
