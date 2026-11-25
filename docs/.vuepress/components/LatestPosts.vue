<template>
  <section class="latest-posts">
    <header class="posts-header">
      <h2 class="posts-title">{{ t('latestPosts.title') }}</h2>
      <p class="posts-subtitle">{{ t('latestPosts.subtitle') }}</p>
    </header>

    <div v-if="posts.length" class="posts-grid">
      <a v-for="post in posts" :key="post.path" :href="withBase(post.path)" class="post-card">
        <div v-if="post.tags?.length" class="post-tags">
          <span v-for="tag in post.tags" :key="tag" class="post-tag">{{ tag }}</span>
        </div>
        <h3 class="post-title">{{ post.title }}</h3>
        <p v-if="post.excerpt" class="post-excerpt">{{ post.excerpt }}</p>
        <div class="post-meta">
          <span v-if="post.createTime" class="post-date">{{ post.createTime }}</span>
          <span v-if="post.readingTime" class="post-reading">{{ post.readingTime }} min</span>
        </div>
      </a>
    </div>

    <div v-else class="posts-empty">
      <p>{{ t('latestPosts.empty') }}</p>
    </div>

    <div class="posts-more">
      <a class="posts-more-link" :href="blogLink">
        {{ t('latestPosts.more') }}
        <span class="posts-more-arrow">→</span>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouteLocale, withBase } from 'vuepress/client'
import { postsData } from 'vuepress-theme-plume/composables'
import { useI18n } from '../composables/useI18n'

const props = withDefaults(
  defineProps<{
    count?: number
    collection?: string
  }>(),
  {
    count: 6,
    collection: 'blog',
  },
)

const { t, withLocale } = useI18n()
const routeLocale = useRouteLocale()

const blogLink = computed(() => withBase(withLocale('/blog/')))

interface PostItem {
  path: string
  title: string
  createTime?: string
  tags?: string[]
  excerpt?: string
  sticky?: boolean
  draft?: boolean
  encrypt?: boolean
  readingTime?: number
}

const posts = computed<PostItem[]>(() => {
  const key = `${routeLocale.value}${props.collection}/`.replace(/\/{2,}/g, '/')
  const list = (postsData.value?.[key] ?? []) as PostItem[]
  return [...list]
    .filter((post) => !post.draft && !post.encrypt)
    .sort((a, b) => {
      if (Boolean(a.sticky) !== Boolean(b.sticky)) return a.sticky ? -1 : 1
      return (b.createTime ?? '').localeCompare(a.createTime ?? '')
    })
    .slice(0, props.count)
})
</script>

<style scoped>
.latest-posts {
  max-width: 1200px;
  margin: 0 auto;
  padding: 56px 24px;
}

.posts-header {
  text-align: center;
  margin-bottom: 36px;
}

.posts-title {
  font-size: 24px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.posts-subtitle {
  font-size: 15px;
  color: var(--vp-c-text-2);
  margin: 0;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

@media (max-width: 960px) {
  .posts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }
}

.post-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 22px 20px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.post-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-3px);
}

.post-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.post-tag {
  padding: 1px 8px;
  font-size: 12px;
  line-height: 20px;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  border-radius: 6px;
}

.post-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--vp-c-text-1);
  transition: color 0.2s ease;
}

.post-card:hover .post-title {
  color: var(--vp-c-brand-1);
}

.post-excerpt {
  margin: 0;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: auto;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.posts-empty {
  padding: 32px;
  text-align: center;
  color: var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

.posts-more {
  margin-top: 28px;
  text-align: center;
}

.posts-more-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.posts-more-arrow {
  transition: transform 0.2s ease;
}

.posts-more-link:hover .posts-more-arrow {
  transform: translateX(4px);
}
</style>
