import GIF from 'gif.js'
import * as htmlToImage from 'html-to-image'
import confetti from 'canvas-confetti'

let workerBlobUrl: string | null = null

async function getWorkerBlobUrl(): Promise<string> {
  if (workerBlobUrl) return workerBlobUrl

  try {
    // Fetch the worker script text and turn it into a same-origin Blob URL
    // to bypass browser cross-origin Web Worker security blocking
    const res = await fetch('https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js')
    if (!res.ok) throw new Error(`CDN returned status ${res.status}`)
    const workerText = await res.text()
    const blob = new Blob([workerText], { type: 'application/javascript' })
    workerBlobUrl = URL.createObjectURL(blob)
    return workerBlobUrl
  } catch (e) {
    console.warn('Could not fetch CDN gif worker, falling back to direct URL', e)
    return 'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js'
  }
}

export async function exportThreadAsGif(
  element: HTMLElement,
  totalPages: number,
  setActivePageIndex: (index: number) => void,
  scale: number = 1.2,
  filename: string = 'markdown-thread-animation'
) {
  try {
    const options = {
      pixelRatio: scale,
      cacheBust: true,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    }

    // Bypasses cross-origin worker restrictions
    const workerScriptUrl = await getWorkerBlobUrl()

    // Capture first frame to determine canvas dimensions
    setActivePageIndex(0)
    await new Promise((r) => setTimeout(r, 250))
    const firstCanvas = await htmlToImage.toCanvas(element, options)

    const gif = new GIF({
      workers: 2,
      quality: 10,
      width: firstCanvas.width,
      height: firstCanvas.height,
      workerScript: workerScriptUrl,
    })

    // Capture each card page as a GIF frame
    for (let i = 0; i < totalPages; i++) {
      setActivePageIndex(i)
      await new Promise((r) => setTimeout(r, 300))
      const canvas = await htmlToImage.toCanvas(element, options)

      // Add frame to GIF with 1600ms delay per slide
      gif.addFrame(canvas, { delay: 1600, copy: true })
    }

    return new Promise<boolean>((resolve, reject) => {
      gif.on('finished', (blob: Blob) => {
        const link = document.createElement('a')
        link.download = `${filename}-${Date.now()}.gif`
        link.href = URL.createObjectURL(blob)
        link.click()

        confetti({
          particleCount: 80,
          spread: 90,
          origin: { y: 0.8 },
        })
        resolve(true)
      })

      gif.render()
    })
  } catch (error) {
    console.error('Failed to export GIF animation:', error)
    throw error
  }
}
