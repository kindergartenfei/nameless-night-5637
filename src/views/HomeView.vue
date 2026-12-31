<script setup>
import { ref, computed, onMounted } from 'vue'
import { usePosts, pad, formatDate } from '../composables/usePosts'

const { posts, status, error, tags, load } = usePosts()
onMounted(() => load())

const activeTag = ref('')
const query = ref('')

const filtering = computed(() => activeTag.value !== '' || query.value.trim() !== '')

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return posts.value.filter(
    (p) =>
      (!activeTag.value || p.tags.includes(activeTag.value)) &&
      (!q || (p.title + p.excerpt).toLowerCase().includes(q)),
  )
})

// 不筛选时，最新一篇单独做成大版面，其余进目录
const featured = computed(() => (filtering.value ? null : posts.value[0]))
const listed = computed(() => (filtering.value ? results.value : posts.value.slice(1)))

function toggleTag(t) {
  activeTag.value = activeTag.value === t ? '' : t
}
function clearFilters() {
  activeTag.value = ''
  query.value = ''
}
</script>

<template>
  <div class="wrap">
    <section class="masthead" aria-labelledby="title">
      <h1 id="title">
        <span class="line">慢读札记</span>
        <span class="line sub"><span class="slash" aria-hidden="true">／</span>写代码、读书和慢慢想清楚的事</span>
      </h1>
      <p class="intro">
        我是林一，一名前端开发者。这里主要写前端技术、读书笔记和一些工作里的思考，大概每两周更新一篇。
      </p>
    </section>

    <div v-if="status === 'loading' || status === 'idle'" class="state" role="status">
      <p>正在载入文章列表……</p>
    </div>

    <div v-else-if="status === 'error'" class="state" role="alert">
      <h2>文章列表没有载入</h2>
      <p>读取 posts.json 时出错（{{ error }}）。检查网络，或确认 public/posts.json 存在且格式正确。</p>
      <button class="btn" type="button" @click="load(true)">重新载入</button>
    </div>

    <div v-else-if="posts.length === 0" class="state">
      <h2>还没有文章</h2>
      <p>在 public/posts.json 里写入第一篇文章，刷新后会出现在这里。</p>
    </div>

    <template v-else>
      <article v-if="featured" class="featured">
        <p class="label"><span class="slash" aria-hidden="true">／</span>最新一篇</p>
        <div class="featured-grid">
          <span class="big-no" aria-hidden="true">{{ pad(featured.no) }}</span>
          <div>
            <h2 class="featured-title">
              <RouterLink :to="`/posts/${featured.slug}`">{{ featured.title }}</RouterLink>
            </h2>
            <p class="featured-excerpt">{{ featured.excerpt }}</p>
            <p class="meta">
              <time :datetime="featured.date">{{ formatDate(featured.date) }}</time>
              · 约 {{ featured.minutes }} 分钟读完 · {{ featured.tags.join(' / ') }}
            </p>
          </div>
        </div>
      </article>

      <section class="index" aria-labelledby="index-title">
        <div class="index-head">
          <h2 id="index-title" class="label">
            <span class="slash" aria-hidden="true">／</span>{{ filtering ? '筛选结果' : '更早的文章' }}
          </h2>
          <div class="filters">
            <div class="search">
              <label for="q">搜索标题和摘要</label>
              <input id="q" v-model="query" type="search" placeholder="输入关键词" autocomplete="off" />
            </div>
            <div class="tags" role="group" aria-label="按标签筛选">
              <button
                v-for="t in tags"
                :key="t"
                type="button"
                class="tag"
                :aria-pressed="activeTag === t"
                @click="toggleTag(t)"
              >
                {{ t }}
              </button>
            </div>
          </div>
        </div>

        <p v-if="filtering" class="count" role="status">找到 {{ results.length }} 篇</p>

        <div v-if="filtering && results.length === 0" class="state">
          <h2>没有匹配的文章</h2>
          <p>换个关键词，或者取消标签筛选看看全部文章。</p>
          <button class="btn" type="button" @click="clearFilters">清除筛选</button>
        </div>

        <ol v-else class="rows">
          <li v-for="p in listed" :key="p.slug" class="row">
            <span class="row-no" aria-hidden="true">{{ pad(p.no) }}</span>
            <div class="row-main">
              <h3><RouterLink :to="`/posts/${p.slug}`">{{ p.title }}</RouterLink></h3>
              <p class="row-excerpt">{{ p.excerpt }}</p>
            </div>
            <p class="row-meta">
              <time :datetime="p.date">{{ formatDate(p.date) }}</time>
              <span>{{ p.tags.join(' / ') }}</span>
            </p>
          </li>
        </ol>
      </section>
    </template>
  </div>
</template>

<style scoped>
.masthead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 20rem);
  gap: 2rem 4rem;
  align-items: end;
  padding: clamp(3rem, 9vw, 7rem) 0 clamp(2.5rem, 6vw, 4.5rem);
}
.line {
  display: block;
}
h1 {
  font-size: clamp(3rem, 11vw, 8.5rem);
  letter-spacing: -0.02em;
  line-height: 1;
  overflow-wrap: anywhere;
}
h1 .sub {
  font-size: clamp(1.25rem, 3vw, 2rem);
  font-weight: 400;
  margin-top: 1.25rem;
  letter-spacing: 0;
}
h1 .sub .slash {
  margin-left: 0;
}
.intro {
  color: var(--muted);
  border-left: 2px solid var(--ink);
  padding-left: 1.25rem;
}

.label {
  font-family: var(--sans);
  font-size: 0.95rem;
  font-weight: 700;
}
.label .slash {
  margin-left: 0;
  font-size: 1.2em;
}

/* 最新文章：编号做大，标题压在编号旁，是首页唯一的视觉焦点 */
.featured {
  border-top: 2px solid var(--ink);
  padding: 1.5rem 0 clamp(3rem, 7vw, 5rem);
}
.featured-grid {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: clamp(1rem, 4vw, 3rem);
  align-items: start;
  margin-top: 1rem;
}
.big-no {
  font-family: var(--serif);
  font-weight: 900;
  font-size: clamp(5rem, 16vw, 12rem);
  line-height: 0.8;
  color: transparent;
  -webkit-text-stroke: 2px var(--ink);
}
.featured-title {
  font-size: clamp(1.9rem, 5vw, 3.6rem);
  margin-bottom: 1.25rem;
}
.featured-title a,
.row h3 a {
  text-decoration: none;
  background-image: linear-gradient(var(--accent), var(--accent));
  background-size: 0 3px;
  background-repeat: no-repeat;
  background-position: 0 100%;
  transition: background-size 0.25s ease, color 0.15s;
}
.featured-title a:hover,
.row h3 a:hover {
  background-size: 100% 3px;
}
.featured-excerpt {
  font-size: 1.15rem;
  max-width: 38rem;
  margin-bottom: 1rem;
}
.meta {
  color: var(--muted);
  font-size: 0.9rem;
}

.index {
  border-top: 2px solid var(--ink);
  padding-top: 1.5rem;
}
.index-head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 1.5rem 3rem;
  align-items: start;
  margin-bottom: 1.5rem;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  justify-content: flex-end;
  align-items: end;
}
.search {
  display: grid;
  gap: 0.25rem;
}
.search label {
  font-size: 0.8rem;
  color: var(--muted);
}
.search input {
  font: inherit;
  font-size: 0.95rem;
  min-height: 44px;
  width: min(16rem, 100%);
  padding: 0.4rem 0.75rem;
  background: transparent;
  color: var(--ink);
  border: 0;
  border-bottom: 2px solid var(--ink);
  border-radius: 0;
}
.search input::placeholder {
  color: var(--muted);
}
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.tag {
  font: inherit;
  font-size: 0.85rem;
  min-height: 44px;
  padding: 0 0.9rem;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--ink);
  border-radius: 999px;
  transition: border-color 0.15s, background-color 0.15s, color 0.15s;
}
.tag:hover {
  border-color: var(--ink);
}
.tag:active {
  transform: translateY(1px);
}
/* 选中：反色填充，不只靠颜色 */
.tag[aria-pressed='true'] {
  background: var(--ink);
  color: var(--bg);
  border-color: var(--ink);
  font-weight: 700;
}
.count {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.rows {
  list-style: none;
  margin: 0;
  padding: 0;
}
.row {
  position: relative;
  display: grid;
  grid-template-columns: 4.5rem minmax(0, 1fr) 9rem;
  gap: 1.5rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid var(--line);
}
.row-no {
  font-family: var(--serif);
  font-weight: 900;
  font-size: 2rem;
  line-height: 1;
  color: var(--muted);
}
.row h3 {
  font-size: clamp(1.3rem, 2.5vw, 1.65rem);
  margin-bottom: 0.5rem;
}
/* 整行可点：标题链接的伪元素铺满整行，扩大点击区域 */
.row h3 a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.row:hover h3 a {
  background-size: 100% 3px;
}
.row-excerpt {
  color: var(--muted);
}
.row-meta {
  display: grid;
  gap: 0.25rem;
  text-align: right;
  color: var(--muted);
  font-size: 0.85rem;
}

@media (max-width: 760px) {
  .masthead,
  .index-head {
    grid-template-columns: minmax(0, 1fr);
  }
  .filters {
    justify-content: flex-start;
  }
  .search,
  .search input {
    width: 100%;
  }
  .row {
    grid-template-columns: 2.75rem minmax(0, 1fr);
    gap: 0.5rem 1rem;
  }
  .row-no {
    font-size: 1.5rem;
  }
  .row-meta {
    grid-column: 2;
    text-align: left;
    display: flex;
    flex-wrap: wrap;
    gap: 0 1rem;
  }
  .featured-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
