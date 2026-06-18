<script setup lang="ts">
const store = useCatalogStore()

onMounted(() => {
  store.bootFromStorage()
  store.loadRemoteData()
})

const formatPrice = (value: number) => `${new Intl.NumberFormat('ru-RU').format(value)} ₸`
</script>

<template>
  <main class="shell">
    <section class="page-hero">
      <span class="eyebrow"><i class="pi pi-desktop" />каталог электроники</span>
      <h1 class="page-title">Товары в одной схеме</h1>
      <p class="lead">Поиск в реальном времени, фильтры по категориям и карточки с рейтингом для быстрого выбора устройства.</p>
      <p v-if="store.error" class="muted">{{ store.error }}</p>
    </section>

    <div class="filters">
      <InputText v-model="store.search" placeholder="Поиск по названию, категории или бренду" />
      <Select v-model="store.category" :options="store.filterCategories" placeholder="Категория" />
      <button class="circuit-btn" @click="store.loadRemoteData"><i class="pi pi-refresh" />Обновить каталог</button>
    </div>

    <div v-if="store.loading" class="grid">
      <Skeleton v-for="item in 6" :key="item" height="320px" border-radius="6px" />
    </div>
    <div v-else-if="!store.filteredProducts.length" class="empty-state">
      <i class="pi pi-search" />
      <h3>Ничего не найдено</h3>
      <p>Попробуйте изменить запрос или фильтр категории.</p>
    </div>
    <div v-else class="grid">
      <article v-for="product in store.filteredProducts" :key="product.id" class="product-card">
        <img :src="product.cover" :alt="product.title">
        <div class="card-body">
          <span class="tag">{{ product.status }}</span>
          <h3>{{ product.title }}</h3>
          <p class="muted">{{ product.category }} / {{ product.brand }}</p>
          <p>{{ product.description }}</p>
          <div class="price-row">
            <span class="price">{{ formatPrice(product.price) }}</span>
            <Badge :value="product.rating" severity="info" />
          </div>
        </div>
      </article>
    </div>
  </main>
</template>
