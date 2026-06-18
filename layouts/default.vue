<template>
  <div>
    <div class="grid-overlay" />
    <header class="nav">
      <div class="shell nav-inner">
        <NuxtLink class="brand" to="/">
          <span class="brand-mark"><i class="pi pi-bolt" /></span>
          <span>VOLTBOARD</span>
        </NuxtLink>
        <nav class="nav-links">
          <NuxtLink class="nav-link" to="/">Главная</NuxtLink>
          <NuxtLink class="nav-link" to="/catalog">Каталог</NuxtLink>
          <NuxtLink class="nav-link" to="/reviews">Обзоры</NuxtLink>
          <NuxtLink class="nav-link" to="/about">О магазине</NuxtLink>
          <NuxtLink class="nav-link" to="/contact">Контакты</NuxtLink>
          <NuxtLink class="circuit-btn" to="/admin"><i class="pi pi-lock" />Админка</NuxtLink>
        </nav>
      </div>
    </header>
    <slot />
    <footer class="footer">
      <div class="shell">
        VOLTBOARD / онлайн-магазин электроники. Каталог, обзоры техники и редакционная админ-панель на NuxtJS, Pinia, Vuex, PrimeVue.
      </div>
    </footer>
  </div>
</template>
