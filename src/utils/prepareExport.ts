import { toPng } from 'html-to-image'

const EXPORT_BG = '#fff5f8'

const imageDataCache = new Map<string, string>()
const decodedImageCache = new Map<string, HTMLImageElement>()

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

async function fetchImageDataUrl(src: string): Promise<string> {
  const url = new URL(src, window.location.origin).href
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Failed to load ${url}`)
  return blobToDataUrl(await res.blob())
}

async function getCachedDataUrl(src: string): Promise<string> {
  if (imageDataCache.has(src)) return imageDataCache.get(src)!
  const dataUrl = await fetchImageDataUrl(src)
  imageDataCache.set(src, dataUrl)
  return dataUrl
}

export function preloadImage(src: string): void {
  if (!src || src.startsWith('data:') || imageDataCache.has(src)) return
  void getCachedDataUrl(src).catch(() => {})
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  if (decodedImageCache.has(src)) {
    return Promise.resolve(decodedImageCache.get(src)!)
  }
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      decodedImageCache.set(src, img)
      resolve(img)
    }
    img.onerror = () => reject(new Error(`Failed to decode image`))
    img.src = src
  })
}

async function nextFrame() {
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
}

async function ensureImagesReady(container: HTMLElement): Promise<void> {
  const deadline = Date.now() + 5000

  while (Date.now() < deadline) {
    const images = Array.from(container.querySelectorAll('img'))

    await Promise.all(
      images.map(async (img) => {
        if (!img.complete || img.naturalWidth === 0) {
          await new Promise<void>((resolve) => {
            const done = () => resolve()
            img.addEventListener('load', done, { once: true })
            img.addEventListener('error', done, { once: true })
          })
        }
        try {
          await img.decode()
        } catch {
          /* retry */
        }
      }),
    )

    if (images.length === 0 || images.every((img) => img.naturalWidth > 0)) {
      await nextFrame()
      return
    }

    await new Promise((r) => setTimeout(r, 50))
  }
}

/** 用 canvas 模拟 object-fit，再转成 <img src="data:...">（html-to-image 截不到 canvas） */
function renderToDataUrl(
  loaded: HTMLImageElement,
  width: number,
  height: number,
  mode: 'cover' | 'contain',
): string {
  const canvas = document.createElement('canvas')
  const scale = 2
  canvas.width = Math.max(1, Math.round(width * scale))
  canvas.height = Math.max(1, Math.round(height * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) return loaded.src

  if (mode === 'cover') {
    const s = Math.max(canvas.width / loaded.width, canvas.height / loaded.height)
    const dw = loaded.width * s
    const dh = loaded.height * s
    ctx.drawImage(loaded, (canvas.width - dw) / 2, 0, dw, dh)
  } else {
    const s = Math.min(canvas.width / loaded.width, canvas.height / loaded.height)
    const dw = loaded.width * s
    const dh = loaded.height * s
    ctx.drawImage(loaded, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh)
  }

  return canvas.toDataURL('image/png')
}

interface ImageSwap {
  parent: HTMLElement
  original: HTMLImageElement
  replacement: HTMLImageElement
}

async function swapImagesForExport(
  source: HTMLElement,
  dataUrls: string[],
): Promise<() => void> {
  const images = Array.from(source.querySelectorAll('img'))

  const swaps = (
    await Promise.all(
      images.map(async (img, i) => {
        const dataUrl = dataUrls[i]
        const parent = img.parentElement
        if (!parent || !dataUrl) return null

        const rect = img.getBoundingClientRect()
        const w = rect.width
        const h = rect.height
        if (w < 1 || h < 1) return null

        const isPhoto = img.classList.contains('band-card__photo')

        let finalSrc = dataUrl
        try {
          const loaded = await loadHtmlImage(dataUrl)
          finalSrc = renderToDataUrl(loaded, w, h, isPhoto ? 'cover' : 'contain')
        } catch (err) {
          console.warn('图片渲染失败，使用原图', err)
        }

        const exportImg = document.createElement('img')
        exportImg.src = finalSrc
        exportImg.alt = img.alt
        exportImg.width = Math.round(w)
        exportImg.height = Math.round(h)
        exportImg.setAttribute(
          'style',
          [
            `width:${w}px`,
            `height:${h}px`,
            'display:block',
            'flex-shrink:0',
            isPhoto ? 'border-radius:6px;background:#fff' : '',
          ]
            .filter(Boolean)
            .join(';'),
        )

        parent.replaceChild(exportImg, img)
        return { parent, original: img, replacement: exportImg }
      }),
    )
  ).filter((s): s is ImageSwap => s !== null)

  await ensureImagesReady(source)

  return () => {
    swaps.forEach(({ parent, original, replacement }) => {
      parent.replaceChild(original, replacement)
    })
  }
}

export async function captureExportImage(source: HTMLElement): Promise<string> {
  source.scrollIntoView({ block: 'nearest' })
  await ensureImagesReady(source)

  const images = Array.from(source.querySelectorAll('img'))
  const dataUrls = await Promise.all(
    images.map(async (img) => {
      const src = img.getAttribute('src') || img.src
      if (!src || src.startsWith('data:')) return src
      try {
        return await getCachedDataUrl(src)
      } catch (err) {
        console.warn('图片预加载失败', src, err)
        return ''
      }
    }),
  )

  const restoreImages = await swapImagesForExport(source, dataUrls)
  await nextFrame()

  try {
    return await toPng(source, {
      pixelRatio: 2,
      backgroundColor: EXPORT_BG,
      skipFonts: true,
    })
  } finally {
    restoreImages()
  }
}

export function buildExportFileName(cn: string): string {
  const safe = cn.replace(/[/\\?%*:|"<>]/g, '').trim()
  return `${safe || '我'}的推し图鉴.png`
}

export function downloadDataUrl(dataUrl: string, fileName: string) {
  const link = document.createElement('a')
  link.download = fileName
  link.href = dataUrl
  link.click()
}

export function withTimeout<T>(promise: Promise<T>, ms: number, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout>
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}
