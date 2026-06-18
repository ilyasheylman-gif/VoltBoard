<script setup lang="ts">
const store = useCatalogStore()
const query = ref('')

const posts = computed(() => {
  const value = query.value.toLowerCase()
  return store.reviews.filter((post) => [post.title, post.category, post.excerpt].join(' ').toLowerCase().includes(value))
})

onMounted(() => {
  store.bootFromStorage()
})
</script>

<template>
  <main class="shell">
    <section class="page-hero">
      <span class="eyebrow"><i class="pi pi-bolt" />редакционная лента</span>
      <h1 class="page-title">VoltBoard Wire</h1>
      <p class="lead">Обзоры устройств, сравнения и подборки техники в одном потоке.</p>
    </section>

    <div class="filters">
      <InputText v-model="query" placeholder="Найти материал" />
    </div>

    <div v-if="!posts.length" class="empty-state">
      <h3>Лента пуста</h3>
      <p>Нет материалов под этот запрос.</p>
    </div>
    <div v-else class="grid">
      <article v-for="post in posts" :key="post.id" class="review-card">
        <img :src="post.image" :alt="post.title">
        <div class="card-body">
          <span class="tag">{{ post.category }}</span>
          <h3>{{ post.title }}</h3>
          <p class="muted">{{ post.author }} / {{ post.date }}</p>
          <p>{{ post.excerpt }}</p>
        </div>
      </article>
    </div>
  </main>
</template>
