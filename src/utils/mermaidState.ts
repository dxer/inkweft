/**
 * Mermaid 渲染状态协调器
 * PreviewCard 在开始/结束渲染时调用 start/finish
 * exporter 在导出前 await waitForMermaidIdle()，避免截到占位符
 */

let idlePromise: Promise<void> = Promise.resolve()
let resolveIdle: (() => void) | null = null

/** PreviewCard 在 mermaid.run() 之前调用 */
export function startMermaidRender(): void {
  idlePromise = new Promise<void>((resolve) => {
    resolveIdle = resolve
  })
  // 安全兜底：10s 后强制 resolve，避免卡死导出
  setTimeout(() => {
    if (resolveIdle) {
      resolveIdle()
      resolveIdle = null
    }
  }, 10000)
}

/** PreviewCard 在 mermaid.run() 完成（成功或失败）后调用 */
export function finishMermaidRender(): void {
  if (resolveIdle) {
    resolveIdle()
    resolveIdle = null
  } else {
    // 已经 resolve 过，重置为已 resolved 状态
    idlePromise = Promise.resolve()
  }
}

/** exporter 在导出前 await，确保 mermaid 已经把 SVG 写进 DOM */
export function waitForMermaidIdle(): Promise<void> {
  return idlePromise
}
