import { ref, computed } from 'vue'

const posts = ref([])
const status = ref('idle') // idle | loading | ready | error
const error = ref('')

async function load(force = false) {
  if (!force && (status.value === 'ready' || status.value === 'loading')) return
  status.value = 'loading'
  error.value = ''
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}posts.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    posts.value = data
      .map((p) => ({ ...p, minutes: readingMinutes(p.body) }))
      .sort((a, b) => b.date.localeCompare(a.date))
      .map((p, i, arr) => ({ ...p, no: arr.length - i }))
    status.value = 'ready'
  } catch (e) {
    error.value = e.message
    status.value = 'error'
  }
}

// 中文按约 400 字/分钟估算阅读时长
function readingMinutes(body) {
  const chars = body.reduce((n, b) => n + b.text.length, 0)
  return Math.max(1, Math.round(chars / 400))
}

export function usePosts() {
  const tags = computed(() => [...new Set(posts.value.flatMap((p) => p.tags))])
  return { posts, status, error, tags, load }
}

export function pad(n) {
  return String(n).padStart(2, '0')
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-')
  return `${y}.${m}.${d}`
}
