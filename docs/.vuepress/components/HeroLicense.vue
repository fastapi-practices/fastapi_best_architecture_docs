<template>
  <span class="hero-license-mount" hidden aria-hidden="true" />
</template>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute, useRouteLocale } from 'vuepress/client'

const LICENSE_URL = 'https://github.com/fastapi-practices/fastapi-best-architecture/blob/master/LICENSE'

const route = useRoute()
const routeLocale = useRouteLocale()

let frame = 0
let disposed = false
let injected: HTMLElement | null = null

function cleanup() {
  injected?.remove()
  injected = null
}

function injectLicense() {
  cleanup()
  if (disposed) return

  const actions = document.querySelector<HTMLElement>('.vp-home-hero .actions')
  if (!actions) return

  const isEn = routeLocale.value.startsWith('/en')
  const line = document.createElement('div')
  line.className = 'hero-license'

  const link = document.createElement('a')
  link.className = 'hero-license-link'
  link.href = LICENSE_URL
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.textContent = 'MIT'

  if (isEn) {
    line.append('Licensed under ', link, ' · Free for commercial use')
  } else {
    line.append('采用 ', link, ' 开源协议 · 永久免费商用')
  }

  actions.appendChild(line)
  injected = line
}

function scheduleInject() {
  if (frame) cancelAnimationFrame(frame)
  nextTick(() => {
    if (disposed) return
    frame = requestAnimationFrame(() => {
      frame = 0
      injectLicense()
    })
  })
}

watch(() => route.path, scheduleInject)

onMounted(() => {
  scheduleInject()
})

onBeforeUnmount(() => {
  disposed = true
  if (frame) cancelAnimationFrame(frame)
  cleanup()
})
</script>
