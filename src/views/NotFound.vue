<template>
  <div class="wrap state">
    <h1><span class="slash" aria-hidden="true">／</span>404</h1>
    <p>这个地址没有对应的页面。</p>
    <RouterLink to="/" class="btn">回到文章列表</RouterLink>
  </div>
</template>

<style scoped>
h1 {
  font-size: 5rem;
  margin-bottom: 1rem;
}
h1 .slash {
  margin-left: 0;
}
.btn {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
}
</style>
