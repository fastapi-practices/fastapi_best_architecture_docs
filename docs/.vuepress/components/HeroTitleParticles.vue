<template>
  <span class="hero-title-wave" hidden aria-hidden="true" />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vuepress/client'

interface TextLine {
  text: string
  x: number
  y: number
}

interface Palette {
  calm: string
  heroFrom: string
  heroTo: string
}

const TITLE_SELECTOR = '.vp-home-hero .hero-name'
const WAVE = {
  amplitude: 5,
  frequency: 0.022,
  speed: 0.0025,
}
const route = useRoute()
const instances = new Set<TitleWave>()

let mountFrame = 0
let disposed = false
let themeObserver: MutationObserver | null = null

function readPalette(): Palette {
  const isDark = document.documentElement.dataset.theme === 'dark'
  return {
    calm: isDark ? '#dcd8d1' : '#292930',
    heroFrom: isDark ? '#9a86cf' : '#5b3db7',
    heroTo: isDark ? '#27a99a' : '#00756d',
  }
}

function isWhitespace(char: string) {
  return !char.trim()
}

function collectTextLines(element: HTMLElement, rect: DOMRect): TextLine[] {
  const lines: TextLine[] = []
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  let node = walker.nextNode() as Text | null

  while (node) {
    const value = node.nodeValue || ''
    if (!value.trim()) {
      node = walker.nextNode() as Text | null
      continue
    }

    const glyphs: Array<{ start: number; end: number; rect: DOMRect }> = []
    let offset = 0

    for (const char of Array.from(value)) {
      const end = offset + char.length
      if (!isWhitespace(char)) {
        const range = document.createRange()
        range.setStart(node, offset)
        range.setEnd(node, end)
        const glyphRect = Array.from(range.getClientRects()).find(item => item.width > 0 && item.height > 0)
        if (glyphRect) {
          glyphs.push({ start: offset, end, rect: glyphRect })
        }
      }
      offset = end
    }

    const groups: Array<{ top: number; bottom: number; left: number; glyphs: typeof glyphs }> = []

    for (const glyph of glyphs) {
      const tolerance = Math.max(2, glyph.rect.height * 0.25)
      const group = groups.find(item => Math.abs(item.top - glyph.rect.top) <= tolerance)
      if (group) {
        group.top = Math.min(group.top, glyph.rect.top)
        group.bottom = Math.max(group.bottom, glyph.rect.bottom)
        group.left = Math.min(group.left, glyph.rect.left)
        group.glyphs.push(glyph)
      } else {
        groups.push({
          top: glyph.rect.top,
          bottom: glyph.rect.bottom,
          left: glyph.rect.left,
          glyphs: [glyph],
        })
      }
    }

    for (const group of groups) {
      const minStart = Math.min(...group.glyphs.map(item => item.start))
      const maxEnd = Math.max(...group.glyphs.map(item => item.end))
      const text = value.slice(minStart, maxEnd).trim()
      if (!text) continue

      lines.push({
        text,
        x: group.left - rect.left,
        y: (group.top + group.bottom) / 2 - rect.top,
      })
    }

    node = walker.nextNode() as Text | null
  }

  if (!lines.length) {
    const text = element.textContent?.trim()
    if (text) {
      lines.push({ text, x: rect.width / 2, y: rect.height / 2 })
    }
  }

  return lines
}

function buildFont(style: CSSStyleDeclaration) {
  return [style.fontStyle, style.fontWeight, style.fontSize, style.fontFamily].join(' ')
}

class TitleWave {
  private readonly element: HTMLElement
  private readonly canvas: HTMLCanvasElement
  private readonly ctx: CanvasRenderingContext2D
  private readonly originalStyle: string | null
  private readonly resizeObserver: ResizeObserver
  private readonly reducedMotion: boolean

  private lines: TextLine[] = []
  private palette = readPalette()
  private titleGradient: CanvasGradient | null = null
  private raf = 0
  private width = 0
  private height = 0
  private padding = 0
  private dpr = 1
  private textFont = ''
  private destroyed = false

  constructor(element: HTMLElement) {
    this.element = element
    this.originalStyle = element.getAttribute('style')
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    this.canvas = document.createElement('canvas')
    this.canvas.setAttribute('aria-hidden', 'true')
    this.canvas.style.cssText = [
      'position:absolute',
      'display:block',
      'pointer-events:none',
    ].join(';')

    const context = this.canvas.getContext('2d')
    if (!context) throw new Error('Canvas 2D is not available')
    this.ctx = context

    this.activate()
    this.build()

    this.resizeObserver = new ResizeObserver(() => this.build())
    this.resizeObserver.observe(this.element)

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!this.destroyed) this.build()
      })
    }
  }

  private activate() {
    this.element.style.position = 'relative'
    this.element.style.backgroundImage = 'none'
    this.element.style.backgroundClip = 'border-box'
    this.element.style.setProperty('-webkit-background-clip', 'border-box')
    this.element.style.color = 'transparent'
    this.element.style.setProperty('-webkit-text-fill-color', 'transparent')
    this.element.style.textShadow = 'none'
    this.element.appendChild(this.canvas)
  }

  private build() {
    if (this.destroyed) return

    const rect = this.element.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const style = getComputedStyle(this.element)
    const computedFontSize = Number.parseFloat(style.fontSize) || 48
    const padding = Math.max(14, Math.ceil(computedFontSize * 0.34))
    const layoutWidth = Math.round(rect.width)
    const width = layoutWidth + padding * 2
    const height = Math.round(rect.height) + padding * 2

    this.width = width
    this.height = height
    this.padding = padding
    this.palette = readPalette()

    const dpr = Math.max(1, window.devicePixelRatio || 1)
    this.dpr = dpr
    this.canvas.width = Math.round(width * dpr)
    this.canvas.height = Math.round(height * dpr)
    this.canvas.style.left = `${-padding}px`
    this.canvas.style.top = `${-padding}px`
    this.canvas.style.width = `${width}px`
    this.canvas.style.height = `${height}px`
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    this.titleGradient = this.createTitleGradient()

    this.lines = collectTextLines(this.element, rect)
    this.textFont = buildFont(style)
    this.drawStatic()
    this.start()
  }

  private start() {
    if (this.raf || this.destroyed || this.reducedMotion || !this.lines.length) return
    this.raf = requestAnimationFrame(this.tick)
  }

  private createTitleGradient() {
    const angle = 315 * Math.PI / 180
    const dx = Math.sin(angle)
    const dy = -Math.cos(angle)
    const centerX = this.width / 2
    const centerY = this.height / 2
    const halfLength = (Math.abs(this.width * dx) + Math.abs(this.height * dy)) / 2
    const gradient = this.ctx.createLinearGradient(
      centerX - dx * halfLength,
      centerY - dy * halfLength,
      centerX + dx * halfLength,
      centerY + dy * halfLength,
    )

    gradient.addColorStop(0, this.palette.heroFrom)
    gradient.addColorStop(0.15, this.palette.heroFrom)
    gradient.addColorStop(0.65, this.palette.heroTo)
    gradient.addColorStop(1, this.palette.heroTo)
    return gradient
  }

  private drawText() {
    const ctx = this.ctx
    const phase = performance.now() * WAVE.speed
    ctx.clearRect(0, 0, this.width, this.height)
    ctx.save()
    ctx.font = this.textFont
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = this.titleGradient || this.palette.calm

    for (const line of this.lines) {
      let cursorX = line.x + this.padding
      for (const char of Array.from(line.text)) {
        const offsetY = Math.sin(cursorX * WAVE.frequency - phase) * WAVE.amplitude
        ctx.fillText(char, cursorX, line.y + this.padding + offsetY)
        cursorX += ctx.measureText(char).width
      }
    }
    ctx.restore()
  }

  private tick = () => {
    this.raf = 0
    if (this.destroyed || this.reducedMotion) return
    this.drawText()
    this.raf = requestAnimationFrame(this.tick)
  }

  private drawStatic() {
    this.drawText()
  }

  refreshPalette() {
    this.build()
  }

  destroy() {
    this.destroyed = true
    cancelAnimationFrame(this.raf)
    this.resizeObserver.disconnect()
    this.canvas.remove()

    if (this.originalStyle === null) this.element.removeAttribute('style')
    else this.element.setAttribute('style', this.originalStyle)
  }
}

function clearInstances() {
  if (mountFrame) {
    cancelAnimationFrame(mountFrame)
    mountFrame = 0
  }
  for (const instance of instances) instance.destroy()
  instances.clear()
}

function mountInstances() {
  clearInstances()
  if (disposed) return

  const hero = document.querySelector<HTMLElement>('.vp-home-hero')
  if (!hero) return

  for (const element of document.querySelectorAll<HTMLElement>(TITLE_SELECTOR)) {
    try {
      instances.add(new TitleWave(element))
    } catch (error) {
      console.warn('Unable to initialize hero title wave', error)
    }
  }
}

function scheduleMount() {
  if (mountFrame) cancelAnimationFrame(mountFrame)
  nextTick(() => {
    if (disposed) return
    mountFrame = requestAnimationFrame(() => {
      mountFrame = 0
      mountInstances()
    })
  })
}

watch(() => route.path, scheduleMount)

onMounted(() => {
  let previousTheme = document.documentElement.dataset.theme
  themeObserver = new MutationObserver(() => {
    const theme = document.documentElement.dataset.theme
    if (theme === previousTheme) return
    previousTheme = theme
    for (const instance of instances) instance.refreshPalette()
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  scheduleMount()
})

onBeforeUnmount(() => {
  disposed = true
  clearInstances()
  themeObserver?.disconnect()
  themeObserver = null
})
</script>
