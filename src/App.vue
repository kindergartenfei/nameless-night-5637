<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from './composables/useTheme'

const { theme, toggle } = useTheme()
const route = useRoute()

watch(
  () => route.meta.title,
  (t) => {
    if (t) document.title = `${t} · [博客名]`
  },
  { immediate: true },
)
</script>

<template>
  <a class="skip" href="#main">跳到正文</a>
  <header class="site-header">
    <div class="wrap bar">
      <RouterLink to="/" class="brand">[博客名]</RouterLink>
      <nav aria-label="主导航">
        <RouterLink
          to="/"
          class="nav-link"
          :class="{ 'is-current': route.name === 'home' || route.name === 'post' }"
          :aria-current="route.name === 'post' ? 'page' : undefined"
        >文章</RouterLink>
        <RouterLink to="/about" class="nav-link" active-class="is-current">关于</RouterLink>
        <button
          class="theme-btn"
          type="button"
          :aria-label="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
          @click="toggle"
        >
          <svg v-if="theme === 'dark'" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="5" fill="currentColor" />
            <g stroke="currentColor" stroke-width="2" stroke-linecap="square">
              <path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
            </g>
          </svg>
          <svg v-else aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
            <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor" />
          </svg>
        </button>
      </nav>
    </div>
  </header>

  <main id="main">
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>

  <footer class="site-footer">
    <div class="wrap foot">
      <p>© 2026 [作者名]</p>
      <a href="#main">回到顶部</a>
    </div>
  </footer>
</template>

<style scoped>
.skip {
  position: absolute;
  left: 1rem;
  top: -3rem;
  background: var(--ink);
  color: var(--bg);
  padding: 0.5rem 1rem;
  z-index: 10;
}
.skip:focus {
  top: 1rem;
}

.site-header {
  border-bottom: 2px solid var(--ink);
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 4rem;
  gap: 1rem;
}
.brand {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-family: var(--serif);
  font-weight: 900;
  font-size: 1.15rem;
  text-decoration: none;
  white-space: nowrap;
}
nav {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}
.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 0.85rem;
  text-decoration: none;
  font-size: 0.95rem;
  border-bottom: 3px solid transparent;
}
.nav-link:hover {
  color: var(--accent);
}
/* 当前页：粗下划线，不只靠颜色区分 */
.nav-link.is-current {
  font-weight: 700;
  border-bottom-color: var(--ink);
}
.theme-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-left: 0.25rem;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink);
  transition: background-color 0.15s;
}
.theme-btn:hover {
  background: var(--surface);
}
.theme-btn:active {
  background: var(--line);
}

.site-footer {
  margin-top: 6rem;
  border-top: 2px solid var(--ink);
}
.foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 4.5rem;
  font-size: 0.9rem;
  color: var(--muted);
}
.foot a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
}
.foot a:hover {
  color: var(--accent);
}
</style>
