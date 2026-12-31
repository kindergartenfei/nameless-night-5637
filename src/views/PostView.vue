<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePosts, pad, formatDate } from '../composables/usePosts'

const route = useRoute()
const { posts, status, error, load } = usePosts()
onMounted(() => load())

const index = computed(() => posts.value.findIndex((p) => p.slug === route.params.slug))
const post = computed(() => posts.value[index.value])
const newer = computed(() => (index.value > 0 ? posts.value[index.value - 1] : null))
const older = computed(() => (index.value >= 0 ? posts.value[index.value + 1] : null))

watch(
  [post, status],
  () => {
    if (post.value) document.title = `${post.value.title} · [博客名]`
    else if (status.value === 'ready') document.title = '找不到文章 · [博客名]'
  },
  { immediate: true },
)
</script>

<template>
  <div class="wrap">
    <div v-if="status === 'loading' || status === 'idle'" class="state" role="status">
      <p>正在载入文章……</p>
    </div>

    <div v-else-if="status === 'error'" class="state" role="alert">
      <h1 class="state-h">文章没有载入</h1>
      <p>读取 posts.json 时出错（{{ error }}）。</p>
      <button class="btn" type="button" @click="load(true)">重新载入</button>
    </div>

    <div v-else-if="!post" class="state">
      <h1 class="state-h">找不到这篇文章</h1>
      <p>地址里的文章「{{ route.params.slug }}」不存在，可能已被删除或改名。</p>
      <RouterLink to="/" class="btn">回到文章列表</RouterLink>
    </div>

    <article v-else class="post">
      <RouterLink to="/" class="back">← 全部文章</RouterLink>
      <header class="post-head">
        <p class="no"><span class="slash" aria-hidden="true">／</span>No.{{ pad(post.no) }}</p>
        <h1>{{ post.title }}</h1>
        <p class="meta">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time>
          · 约 {{ post.minutes }} 分钟读完 · {{ post.tags.join(' / ') }}
        </p>
      </header>

      <div class="body">
        <template v-for="(b, i) in post.body" :key="i">
          <h2 v-if="b.type === 'h2'">{{ b.text }}</h2>
          <blockquote v-else-if="b.type === 'quote'"><p>{{ b.text }}</p></blockquote>
          <pre v-else-if="b.type === 'code'" tabindex="0"><code>{{ b.text }}</code></pre>
          <p v-else>{{ b.text }}</p>
        </template>
      </div>

      <nav class="pager" aria-label="上一篇和下一篇">
        <RouterLink v-if="older" :to="`/posts/${older.slug}`" class="pager-link">
          <span class="pager-dir">更早一篇</span>
          <span class="pager-title">{{ older.title }}</span>
        </RouterLink>
        <span v-else></span>
        <RouterLink v-if="newer" :to="`/posts/${newer.slug}`" class="pager-link next">
          <span class="pager-dir">更新一篇</span>
          <span class="pager-title">{{ newer.title }}</span>
        </RouterLink>
      </nav>
    </article>
  </div>
</template>

<style scoped>
.state-h {
  font-size: 2rem;
  margin-bottom: 0.75rem;
}
.state .btn {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
.post {
  max-width: 44rem;
  padding-top: 2rem;
}
.back {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 0.9rem;
  color: var(--muted);
  text-decoration: none;
}
.back:hover {
  color: var(--accent);
}
.post-head {
  padding: 2rem 0 2.5rem;
  border-bottom: 2px solid var(--ink);
  margin-bottom: 2.5rem;
}
.no {
  font-family: var(--serif);
  font-weight: 900;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}
.no .slash {
  margin-left: 0;
}
h1 {
  font-size: clamp(2.2rem, 6vw, 3.8rem);
  margin-bottom: 1.25rem;
}
.meta {
  color: var(--muted);
  font-size: 0.9rem;
}
.body {
  display: grid;
  gap: 1.4rem;
}
.body h2 {
  font-size: 1.6rem;
  margin-top: 1.5rem;
}
blockquote {
  margin: 0.5rem 0;
  padding: 0.25rem 0 0.25rem 1.5rem;
  border-left: 4px solid var(--accent);
  font-family: var(--serif);
  font-size: 1.3rem;
  line-height: 1.6;
}
pre {
  margin: 0;
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border-radius: 2px;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 0.875rem;
  line-height: 1.65;
}
.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-top: 4rem;
  padding-top: 1.5rem;
  border-top: 2px solid var(--ink);
}
.pager-link {
  display: grid;
  gap: 0.25rem;
  min-height: 44px;
  text-decoration: none;
}
.pager-link.next {
  text-align: right;
}
.pager-dir {
  font-size: 0.85rem;
  color: var(--muted);
}
.pager-title {
  font-family: var(--serif);
  font-weight: 900;
  font-size: 1.15rem;
  line-height: 1.35;
}
.pager-link:hover .pager-title {
  color: var(--accent);
}
@media (max-width: 560px) {
  .pager {
    grid-template-columns: 1fr;
  }
  .pager-link.next {
    text-align: left;
  }
}
</style>
