<script setup lang="ts">
import { onMounted } from 'vue'
import { withBase } from 'vuepress/client'

const REDIRECT_FLAG = 'fba-locale-auto-redirected'

onMounted(() => {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return

  const browserLang = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
  if (!browserLang.startsWith('en')) return

  try {
    if (sessionStorage.getItem(REDIRECT_FLAG)) return
  } catch {
    // storage unavailable, continue without guard
  }

  const base = withBase('/')
  const pathname = window.location.pathname
  if (!pathname.startsWith(base)) return

  const rest = pathname.slice(base.length)
  if (rest === 'en' || rest.startsWith('en/')) return

  const target = `${base}en/${rest}${window.location.search}${window.location.hash}`

  try {
    sessionStorage.setItem(REDIRECT_FLAG, '1')
  } catch {
    // ignore storage write failure
  }

  window.location.replace(target)
})
</script>

<template>
  <slot />
</template>
