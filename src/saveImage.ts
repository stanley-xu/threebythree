function isIOS(): boolean {
  // iPadOS reports itself as a Mac, so tell it apart by its touchscreen
  return (
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)
  )
}

function downloadFile(file: File) {
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.download = file.name
  link.href = url
  document.body.appendChild(link)
  link.click()
  link.remove()
  // Give the browser time to start reading the blob before releasing it
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/**
 * Saves the canvas as a PNG. iOS gets the share sheet, which can save to
 * Photos and doesn't depend on Safari's unreliable link downloads.
 */
export async function saveCanvasAsPng(canvas: HTMLCanvasElement, filename: string) {
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('Could not encode the image')
  const file = new File([blob], filename, { type: 'image/png' })

  if (isIOS() && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return
    } catch (error) {
      // The user closed the share sheet
      if (error instanceof DOMException && error.name === 'AbortError') return
      // Otherwise (e.g. the tap expired while images loaded), download instead
    }
  }
  downloadFile(file)
}
