<script setup lang="ts">
const store = useCatalogStore()

onMounted(async () => {
  store.bootFromStorage()
  if (!store.products.length || store.products.length === 8) await store.loadRemoteData()
})

const formatPrice = (value: number) => `${new Intl.NumberFormat('ru-RU').format(value)} ₸`
</script>

<template>
  <main>
    <section class="shell hero">
      <div>
        <span class="eyebrow"><i class="pi pi-sparkles" />live catalog sync</span>
        <h1 class="title">VOLT<span class="accent-text">BOARD</span></h1>
        <p class="lead">
          Онлайн-магазин электроники: смартфоны, ноутбуки, аудио и аксессуары с живым каталогом, обзорами техники и редакционной админ-панелью в одном продукте.
        </p>
        <div class="hero-actions">
          <NuxtLink class="circuit-btn" to="/catalog"><i class="pi pi-search" />Открыть каталог</NuxtLink>
          <NuxtLink class="circuit-btn ghost-btn" to="/reviews"><i class="pi pi-bolt" />Читать обзоры</NuxtLink>
        </div>
        <div class="stats">
          <div class="stat"><strong>{{ store.metrics.products }}</strong><span>товаров</span></div>
          <div class="stat"><strong>{{ store.metrics.reviews }}</strong><span>обзоров</span></div>
          <div class="stat"><strong>{{ store.metrics.categories }}</strong><span>категорий</span></div>
          <div class="stat"><strong>24/7</strong><span>поддержка</span></div>
        </div>
      </div>
      <article class="hero-panel">
        <img :src="store.featuredProducts[0]?.cover" alt="Витрина товара">
        <div class="hero-panel-info">
          <span class="tag copper">VoltBoard Pick</span>
          <h3>{{ store.featuredProducts[0]?.title }}</h3>
          <p class="muted">{{ store.featuredProducts[0]?.description }}</p>
        </div>
      </article>
    </section>

    <section class="section">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="eyebrow"><i class="pi pi-star" />подборка</span>
            <h2>Популярные товары</h2>
          </div>
          <NuxtLink class="circuit-btn ghost-btn" to="/catalog">Весь каталог</NuxtLink>
        </div>
        <div v-if="store.loading" class="grid">
          <Skeleton v-for="item in 3" :key="item" height="320px" border-radius="6px" />
        </div>
        <div v-else class="grid">
          <article v-for="product in store.featuredProducts" :key="product.id" class="product-card">
            <img :src="product.cover" :alt="product.title">
            <div class="card-body">
              <span class="tag">{{ product.category }}</span>
              <h3>{{ product.title }}</h3>
              <p class="muted">{{ product.description }}</p>
              <div class="price-row">
                <span class="price">{{ formatPrice(product.price) }}</span>
                <Badge :value="product.rating" severity="info" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="shell">
        <div class="section-head">
          <div>
            <span class="eyebrow"><i class="pi pi-megaphone" />voltboard wire</span>
            <h2>Свежие обзоры</h2>
          </div>
          <NuxtLink class="circuit-btn ghost-btn" to="/reviews">Все обзоры</NuxtLink>
        </div>
        <div class="grid">
          <article v-for="post in store.latestReviews" :key="post.id" class="review-card">
            <img :src="post.image" :alt="post.title">
            <div class="card-body">
              <span class="tag">{{ post.category }}</span>
              <h3>{{ post.title }}</h3>
              <p class="muted">{{ post.excerpt }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
