import QRCode from 'qrcode'

export async function generateQrCodeDataUrl(
  url: string,
  width: number = 100
): Promise<string> {
  if (!url || !url.trim()) return ''
  try {
    const dataUrl = await QRCode.toDataURL(url, {
      width,
      margin: 1,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
    return dataUrl
  } catch (error) {
    console.error('Failed to generate QR code:', error)
    return ''
  }
}
