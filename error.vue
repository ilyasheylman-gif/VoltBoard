<script setup lang="ts">
defineProps<{ error: { statusCode?: number, message?: string } }>()
</script>

<template>
  <main class="error-page">
    <div class="blueprint-card login-card">
      <span class="eyebrow"><i class="pi pi-exclamation-triangle" />Ошибка {{ error.statusCode || 500 }}</span>
      <h1 class="title accent-text">Signal Lost</h1>
      <p class="lead">Эта схема не найдена. Вернитесь в каталог или в панель управления.</p>
      <div class="hero-actions">
        <NuxtLink class="circuit-btn" to="/"><i class="pi pi-home" />На главную</NuxtLink>
        <NuxtLink class="circuit-btn ghost-btn" to="/admin"><i class="pi pi-lock" />В админку</NuxtLink>
      </div>
    </div>
  </main>
</template>
