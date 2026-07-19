import * as htmlToImage from 'html-to-image'
import confetti from 'canvas-confetti'
import JSZip from 'jszip'
import { ExportFormat } from '../types'
import { waitForMermaidIdle } from './mermaidState'

export async function exportCardImage(
  element: HTMLElement,
  format: ExportFormat = 'png',
  scale: number = 2,
  filename: string = 'markdown-card'
) {
  try {
    // 等待 Mermaid 异步渲染完毕，避免截到占位符
    await waitForMermaidIdle()

    const options = {
      pixelRatio: scale,
      cacheBust: true,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    }

    let dataUrl: string
    if (format === 'jpeg') {
      dataUrl = await htmlToImage.toJpeg(element, { ...options, quality: 0.95 })
    } else if (format === 'webp') {
      const canvas = await htmlToImage.toCanvas(element, options)
      dataUrl = canvas.toDataURL('image/webp', 0.95)
    } else {
      dataUrl = await htmlToImage.toPng(element, options)
    }

    const fileExt = format === 'jpeg' ? 'jpg' : format
    const link = document.createElement('a')
    link.download = `${filename}-${Date.now()}.${fileExt}`
    link.href = dataUrl
    link.click()

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
    })
    return true
  } catch (error) {
    console.error('Failed to export image:', error)
    throw error
  }
}

export async function exportThreadCardsAsZip(
  element: HTMLElement,
  totalPages: number,
  setActivePageIndex: (index: number) => void,
  format: ExportFormat = 'png',
  scale: number = 2,
  zipFilename: string = 'markdown-cards-thread'
) {
  try {
    const zip = new JSZip()
    const options = {
      pixelRatio: scale,
      cacheBust: true,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    }

    for (let i = 0; i < totalPages; i++) {
      setActivePageIndex(i)
      // Allow DOM to finish re-rendering current page + Mermaid 异步渲染
      await new Promise((r) => setTimeout(r, 220))
      await waitForMermaidIdle()

      let blob: Blob | null = null
      if (format === 'jpeg') {
        const dataUrl = await htmlToImage.toJpeg(element, { ...options, quality: 0.95 })
        const res = await fetch(dataUrl)
        blob = await res.blob()
      } else if (format === 'webp') {
        const canvas = await htmlToImage.toCanvas(element, options)
        const dataUrl = canvas.toDataURL('image/webp', 0.95)
        const res = await fetch(dataUrl)
        blob = await res.blob()
      } else {
        const dataUrl = await htmlToImage.toPng(element, options)
        const res = await fetch(dataUrl)
        blob = await res.blob()
      }

      if (blob) {
        const ext = format === 'jpeg' ? 'jpg' : format
        const numStr = String(i + 1).padStart(2, '0')
        zip.file(`card-page-${numStr}.${ext}`, blob)
      }
    }

    const zipBlob = await zip.generateAsync({ type: 'blob' })
    const link = document.createElement('a')
    link.download = `${zipFilename}-${Date.now()}.zip`
    link.href = URL.createObjectURL(zipBlob)
    link.click()

    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.8 },
    })
    return true
  } catch (error) {
    console.error('Failed to export ZIP archive:', error)
    throw error
  }
}

export async function copyCardToClipboard(
  element: HTMLElement,
  scale: number = 2
) {
  try {
    await waitForMermaidIdle()
    const blob = await htmlToImage.toBlob(element, {
      pixelRatio: scale,
      cacheBust: true,
    })

    if (!blob) {
      throw new Error('Failed to generate image blob')
    }

    if (navigator.clipboard && navigator.clipboard.write) {
      const item = new ClipboardItem({ 'image/png': blob })
      await navigator.clipboard.write([item])

      confetti({
        particleCount: 35,
        spread: 50,
        origin: { y: 0.8 },
      })
      return true
    } else {
      throw new Error('Clipboard API not supported in this browser')
    }
  } catch (error) {
    console.error('Failed to copy image to clipboard:', error)
    throw error
  }
}

export async function exportStitchedLongImage(
  element: HTMLElement,
  totalPages: number,
  setActivePageIndex: (index: number) => void,
  format: ExportFormat = 'png',
  scale: number = 2,
  filename: string = 'markdown-cards-long'
) {
  try {
    const canvasList: HTMLCanvasElement[] = []
    const options = {
      pixelRatio: scale,
      cacheBust: true,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    }

    for (let i = 0; i < totalPages; i++) {
      setActivePageIndex(i)
      await new Promise((r) => setTimeout(r, 220))
      await waitForMermaidIdle()

      const pageCanvas = await htmlToImage.toCanvas(element, options)
      canvasList.push(pageCanvas)
    }

    if (canvasList.length === 0) return false

    const masterWidth = Math.max(...canvasList.map((c) => c.width))
    const totalHeight = canvasList.reduce((sum, c) => sum + c.height, 0)

    const masterCanvas = document.createElement('canvas')
    masterCanvas.width = masterWidth
    masterCanvas.height = totalHeight
    const ctx = masterCanvas.getContext('2d')

    if (!ctx) throw new Error('Could not create 2D canvas context')

    let currentY = 0
    for (const pageCanvas of canvasList) {
      const offsetX = Math.floor((masterWidth - pageCanvas.width) / 2)
      ctx.drawImage(pageCanvas, offsetX, currentY)
      currentY += pageCanvas.height
    }

    let dataUrl: string
    if (format === 'jpeg') {
      dataUrl = masterCanvas.toDataURL('image/jpeg', 0.95)
    } else if (format === 'webp') {
      dataUrl = masterCanvas.toDataURL('image/webp', 0.95)
    } else {
      dataUrl = masterCanvas.toDataURL('image/png')
    }

    const fileExt = format === 'jpeg' ? 'jpg' : format
    const link = document.createElement('a')
    link.download = `${filename}-${Date.now()}.${fileExt}`
    link.href = dataUrl
    link.click()

    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.8 },
    })
    return true
  } catch (error) {
    console.error('Failed to export stitched long image:', error)
    throw error
  }
}

