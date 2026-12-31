<template>
  <div class="wrap about">
    <div class="portrait" role="img" aria-label="林一的头像">林</div>
    <div class="text">
      <h1><span class="slash" aria-hidden="true">／</span>关于</h1>
      <p class="lead">你好，我是林一，一个写代码的人，也喜欢把想法写下来。</p>
      <p>白天做前端开发，主要和网页、组件和各种构建工具打交道；业余时间在读一些关于设计和写作的书，偶尔折腾自己的小工具。</p>
      <p>这个博客是我的笔记本：记录踩过的坑、读到的好东西，以及花了很久才想明白的事。如果其中某一篇刚好帮你省下一点时间，那就很好了。</p>
      <h2>联系</h2>
      <p class="contact"><a href="mailto:hello@example.com">hello@example.com</a></p>
    </div>
  </div>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: minmax(0, 18rem) minmax(0, 38rem);
  gap: clamp(2rem, 6vw, 5rem);
  padding-top: clamp(3rem, 8vw, 6rem);
  align-items: start;
}
.portrait {
  aspect-ratio: 4 / 5;
  display: grid;
  place-items: center;
  background: var(--surface);
  border: 2px solid var(--ink);
  font-family: var(--serif);
  font-size: clamp(3rem, 10vw, 6rem);
  color: var(--muted);
}
h1 {
  font-size: clamp(2.8rem, 8vw, 5.5rem);
  margin-bottom: 2rem;
}
h1 .slash {
  margin-left: 0;
}
.text p {
  margin-bottom: 1.1rem;
}
.lead {
  font-family: var(--serif);
  font-size: 1.5rem;
  line-height: 1.5;
}
h2 {
  font-size: 1.3rem;
  margin: 2.5rem 0 0.75rem;
}
@media (max-width: 760px) {
  .about {
    grid-template-columns: minmax(0, 1fr);
  }
  .portrait {
    max-width: 12rem;
  }
}
</style>
