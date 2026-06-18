<script setup lang="ts">
definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const { $legacyStore } = useNuxtApp()

onMounted(() => store.bootFromStorage())

const chartData = computed(() => ({
  labels: store.categories.map((item) => item.name),
  datasets: [{
    label: 'Товары',
    data: store.categories.map((item) => item.items),
    backgroundColor: store.categories.map((item) => item.color)
  }]
}))

const chartOptions = {
  plugins: { legend: { labels: { color: '#e9f1fb' } } },
  scales: {
    x: { ticks: { color: '#8ea3bf' }, grid: { color: 'rgba(56,189,248,.12)' } },
    y: { ticks: { color: '#8ea3bf' }, grid: { color: 'rgba(56,189,248,.12)' } }
  }
}
</script>

<template>
  <section>
    <div class="admin-grid">
      <article class="admin-card"><span class="muted">Товары</span><h2>{{ store.metrics.products }}</h2></article>
      <article class="admin-card"><span class="muted">Обзоры</span><h2>{{ store.metrics.reviews }}</h2></article>
      <article class="admin-card"><span class="muted">Категории</span><h2>{{ store.metrics.categories }}</h2></article>
      <article class="admin-card"><span class="muted">Активные сотрудники</span><h2>{{ store.metrics.users }}</h2></article>
    </div>
    <div class="grid" style="margin-top: 18px;">
      <article class="admin-card" style="grid-column: span 2;">
        <h3>Товары по категориям</h3>
        <Chart type="bar" :data="chartData" :options="chartOptions" style="height: 320px;" />
      </article>
      <article class="admin-card">
        <h3>Vuex уведомления</h3>
        <p v-for="note in $legacyStore.state.notifications" :key="note" class="muted">{{ note }}</p>
      </article>
    </div>
  </section>
</template>
