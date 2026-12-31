<template>
  <div class="wrap about">
    <div class="portrait" role="img" aria-label="头像占位">[头像]</div>
    <div class="text">
      <h1><span class="slash" aria-hidden="true">／</span>关于</h1>
      <p class="lead">[你好，我是作者名。用一句话说清你是谁。]</p>
      <p>[第二段：你在做什么工作，或者正在研究什么。写具体的事情，而不是形容词。]</p>
      <p>[第三段：这个博客为什么存在，你希望读的人带走什么。]</p>
      <h2>联系</h2>
      <p class="contact">[你的邮箱]</p>
      <p class="note">把上面的方括号文字替换成你的真实信息，联系方式可以改成 mailto 链接。</p>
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
  font-size: 1.25rem;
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
.note {
  font-size: 0.85rem;
  color: var(--muted);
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
