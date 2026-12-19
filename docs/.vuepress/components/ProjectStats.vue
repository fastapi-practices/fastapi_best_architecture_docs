<template>
  <section class="project-stats">
    <div class="stats-row">
      <a
        v-for="item in items"
        :key="item.key"
        :href="item.href"
        target="_blank"
        rel="noreferrer"
        class="stats-item"
        :class="{ 'is-loading': item.loading }"
      >
        <span class="stats-value">
          <span v-if="item.loading" class="stats-skeleton"></span>
          <template v-else>{{ item.display }}</template>
        </span>
        <span class="stats-label">{{ item.label }}</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import { withBase } from 'vuepress/client'
import { useI18n } from '../composables/useI18n'

const { t, withLocale } = useI18n()

interface RawStats {
  stars: number | null
  forks: number | null
  watchers: number | null
  contributors: number | null
  plugins: number | null
}

const CACHE_KEY = 'fba_project_stats_cache'
const CACHE_TTL = 24 * 60 * 60 * 1000

const REPO = 'fastapi-practices/fastapi-best-architecture'

interface RepoStatsSource {
  url: string
  parse: (data: any) => Partial<RawStats>
}

interface ContributorsSource {
  url: string
  parse: (data: any, res: Response) => number | null
}

// 多镜像 fallback，规避 api.github.com 60 次/小时 的匿名限频
const REPO_STATS_SOURCES: RepoStatsSource[] = [
  // ungh.cc（UnJS 团队维护的 GitHub 镜像，服务端缓存 + 无频率限制）
  {
    url: `https://ungh.cc/repos/${REPO}`,
    parse: (data) => ({
      stars: typeof data?.repo?.stars === 'number' ? data.repo.stars : null,
      forks: typeof data?.repo?.forks === 'number' ? data.repo.forks : null,
      watchers: typeof data?.repo?.watchers === 'number' ? data.repo.watchers : null,
    }),
  },
  // GitHub 官方 API
  {
    url: `https://api.github.com/repos/${REPO}`,
    parse: (data) => ({
      stars: typeof data?.stargazers_count === 'number' ? data.stargazers_count : null,
      forks: typeof data?.forks_count === 'number' ? data.forks_count : null,
      watchers: typeof data?.subscribers_count === 'number' ? data.subscribers_count : null,
    }),
  },
  // kkgithub 镜像
  {
    url: `https://api.kkgithub.com/repos/${REPO}`,
    parse: (data) => ({
      stars: typeof data?.stargazers_count === 'number' ? data.stargazers_count : null,
      forks: typeof data?.forks_count === 'number' ? data.forks_count : null,
      watchers: typeof data?.subscribers_count === 'number' ? data.subscribers_count : null,
    }),
  },
]

const CONTRIBUTORS_SOURCES: ContributorsSource[] = [
  // ungh.cc 直接返回数组，长度即贡献者数
  {
    url: `https://ungh.cc/repos/${REPO}/contributors`,
    parse: (data) => Array.isArray(data?.contributors) ? data.contributors.length : null,
  },
  // GitHub 官方 API：anon=1 + Link 头解析末页页码 = 总数
  {
    url: `https://api.github.com/repos/${REPO}/contributors?per_page=1&anon=1`,
    parse: (data, res) => {
      const link = res.headers.get('Link') || ''
      const lastMatch = link.match(/page=(\d+)>;\s*rel="last"/)
      if (lastMatch) return parseInt(lastMatch[1], 10)
      return Array.isArray(data) ? data.length : null
    },
  },
  // kkgithub 镜像
  {
    url: `https://api.kkgithub.com/repos/${REPO}/contributors?per_page=1&anon=1`,
    parse: (data, res) => {
      const link = res.headers.get('Link') || ''
      const lastMatch = link.match(/page=(\d+)>;\s*rel="last"/)
      if (lastMatch) return parseInt(lastMatch[1], 10)
      return Array.isArray(data) ? data.length : null
    },
  },
]

// 插件市场数据集，包含 PR 收录与主题收录的插件
const PLUGIN_MARKET_DATA_SOURCES = [
  'https://raw.githubusercontent.com/fastapi-practices/plugins/refs/heads/master/plugins-market.json',
  'https://fastly.jsdelivr.net/gh/fastapi-practices/plugins@master/plugins-market.json',
  'https://cdn.jsdelivr.net/gh/fastapi-practices/plugins@master/plugins-market.json',
]

// 插件清单，作为市场数据不可用时的兜底
const PLUGINS_DATA_SOURCES = [
  'https://raw.githubusercontent.com/fastapi-practices/plugins/refs/heads/master/plugins-data.ts',
  'https://fastly.jsdelivr.net/gh/fastapi-practices/plugins@master/plugins-data.ts',
  'https://cdn.jsdelivr.net/gh/fastapi-practices/plugins@master/plugins-data.ts',
]

const stats = reactive<RawStats>({
  stars: null,
  forks: null,
  watchers: null,
  contributors: null,
  plugins: null,
})

const loading = reactive({
  github: true,
  contributors: true,
  plugins: true,
})

const format = (n: number | null): string => {
  if (n === null) return '—'
  return n.toLocaleString('en-US')
}

const items = computed(() => [
  {
    key: 'stars',
    label: t('projectStats.stars'),
    display: format(stats.stars),
    loading: loading.github,
    href: `https://github.com/${REPO}/stargazers`,
  },
  {
    key: 'forks',
    label: t('projectStats.forks'),
    display: format(stats.forks),
    loading: loading.github,
    href: `https://github.com/${REPO}/network/members`,
  },
  {
    key: 'contributors',
    label: t('projectStats.contributors'),
    display: format(stats.contributors),
    loading: loading.contributors,
    href: `https://github.com/${REPO}/graphs/contributors`,
  },
  {
    key: 'plugins',
    label: t('projectStats.plugins'),
    display: format(stats.plugins),
    loading: loading.plugins,
    href: withBase(withLocale('/marketplace.html')),
  },
])

const loadCache = (): { data: RawStats, timestamp: number } | null => {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (typeof parsed?.timestamp === 'number' && parsed.data) {
      return parsed
    }
  } catch (e) {
    console.warn('ProjectStats cache read failed:', e)
  }
  return null
}

const saveCache = () => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data: { ...stats }, timestamp: Date.now() }))
  } catch (e) {
    console.warn('ProjectStats cache write failed:', e)
  }
}

const fetchRepoStats = async () => {
  for (const source of REPO_STATS_SOURCES) {
    try {
      const res = await fetch(source.url, { headers: { Accept: 'application/json' } })
      if (!res.ok) continue
      const data = await res.json()
      const parsed = source.parse(data)
      if (typeof parsed.stars === 'number') stats.stars = parsed.stars
      if (typeof parsed.forks === 'number') stats.forks = parsed.forks
      if (typeof parsed.watchers === 'number') stats.watchers = parsed.watchers
      if (stats.stars !== null && stats.forks !== null) break
    } catch (e) {
      // try next
    }
  }
  loading.github = false
}

const fetchContributors = async () => {
  for (const source of CONTRIBUTORS_SOURCES) {
    try {
      const res = await fetch(source.url, { headers: { Accept: 'application/json' } })
      if (!res.ok) continue
      const data = await res.json().catch(() => null)
      const count = source.parse(data, res)
      if (typeof count === 'number' && count > 0) {
        stats.contributors = count
        break
      }
    } catch (e) {
      // try next
    }
  }
  loading.contributors = false
}

const fetchPlugins = async () => {
  // 优先使用插件市场数据集
  for (const url of PLUGIN_MARKET_DATA_SOURCES) {
    try {
      const res = await fetch(url, { cache: 'no-cache' })
      if (!res.ok) continue
      const data = JSON.parse(await res.text())
      const count = Array.isArray(data?.plugins) ? data.plugins.length : 0
      if (count > 0) {
        stats.plugins = count
        loading.plugins = false
        return
      }
    } catch (e) {
      // try next source
    }
  }

  for (const url of PLUGINS_DATA_SOURCES) {
    try {
      const res = await fetch(url, { cache: 'no-cache' })
      if (!res.ok) continue
      const text = await res.text()
      const startIdx = text.search(/export\s+const\s+pluginDataList[^=]*=\s*\[/)
      if (startIdx < 0) continue
      const slice = text.slice(startIdx)
      const itemCount = (slice.match(/"git"\s*:\s*\{/g) || []).length
      if (itemCount > 0) {
        stats.plugins = itemCount
        break
      }
    } catch (e) {
      // try next source
    }
  }
  loading.plugins = false
}

onMounted(async () => {
  const cached = loadCache()
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    Object.assign(stats, cached.data)
    loading.github = false
    loading.contributors = false
    loading.plugins = false
    return
  }

  await Promise.all([fetchRepoStats(), fetchContributors(), fetchPlugins()])
  saveCache()
})
</script>

<style scoped>
.project-stats {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

.stats-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: center;
  gap: 20px 48px;
}

.stats-item {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.stats-item:hover {
  opacity: 0.78;
}

.stats-value {
  display: inline-flex;
  align-items: baseline;
  font-size: clamp(26px, 2.8vw, 36px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}

.stats-label {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.4;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.stats-skeleton {
  display: inline-block;
  width: 64px;
  height: 32px;
  border-radius: 6px;
  background: linear-gradient(90deg, var(--vp-c-bg-soft), var(--vp-c-divider), var(--vp-c-bg-soft));
  background-size: 200% 100%;
  animation: stats-shimmer 1.4s linear infinite;
}

@keyframes stats-shimmer {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 768px) {
  .stats-row {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 28px 20px;
  }

  .stats-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
