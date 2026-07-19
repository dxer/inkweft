import { marked } from 'marked'

interface Block {
  raw: string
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

  // 1) 用户已手动插入 HR 分割线 → 永远优先尊重
  if (/\n\s*(?:---|\*\*\*|___)\s*\n/.test(text)) {
    const pages = text
      .split(/\n\s*(?:---|\*\*\*|___)\s*\n/)
      .filter((p) => p.trim())
    return { paginatedMarkdown: text, pageCount: Math.max(1, pages.length) }
  }

  // 2) 用 marked.lexer 取 typed tokens，每个 token 自带 .raw 原文
  let tokens: ReturnType<typeof marked.lexer>
  try {
    tokens = marked.lexer(text)
  } catch {
    return { paginatedMarkdown: text, pageCount: 1 }
  }

  // 3) 按 H2 / H3 边界切 section（H1 视为封面，不作为切点）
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
    const isAtomic = ['code', 'table', 'list', 'blockquote'].includes(tok.type)
    current.push({ raw, isAtomic })
  }
  if (current.length > 0) sections.push(current)

  // 4) 贪婪装箱 + 段落回退
  const pages: string[] = []
  let buf: string[] = []
  let bufLen = 0
  const flush = () => {
    if (buf.length > 0) {
      pages.push(buf.join('').trim())
      buf = []
      bufLen = 0
    }
  }

  for (const section of sections) {
    const sectionText = section.map((b) => b.raw).join('').trim()
    if (!sectionText) continue

    // 单 section 超限 → 先清空 buf，再段落回退二次切分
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

    // atomic 块（代码/表格/列表/blockquote）不可二次切分，整块塞入
    if (block.isAtomic) {
      if (buf && (buf + '\n\n' + piece).length > maxChars) {
        pages.push(buf)
        buf = ''
      }
      buf = buf ? buf + '\n\n' + piece : piece
      continue
    }

    // 非 atomic：单块本身超限 → 按句号再切
    const chunks =
      piece.length > maxChars ? splitLongParagraph(piece, maxChars) : [piece]

    for (const chunk of chunks) {
      if (buf && (buf + '\n\n' + chunk).length > maxChars) {
        pages.push(buf)
        buf = ''
      }
      buf = buf ? buf + '\n\n' + chunk : chunk
    }
  }
  if (buf) pages.push(buf)

  return pages.length > 0
    ? pages
    : [section.map((b) => b.raw).join('').trim()]
}

function splitLongParagraph(text: string, maxChars: number): string[] {
  // 优先在 。！？.!? 后切；最后兜底硬切
  const sentences = text.split(/(?<=[。！？.!?])\s*/)
  const out: string[] = []
  let buf = ''

  for (const sentence of sentences) {
    if (!sentence) continue
    if (buf && (buf + sentence).length > maxChars) {
      out.push(buf)
      buf = ''
    }
    buf += sentence
  }
  if (buf) out.push(buf)

  // 若单句本身超长（极端情况），硬切兜底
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
