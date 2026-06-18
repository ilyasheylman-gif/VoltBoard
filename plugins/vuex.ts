import { createStore } from 'vuex'

export default defineNuxtPlugin((nuxtApp) => {
  const legacyStore = createStore({
    state: () => ({
      theme: 'dark',
      notifications: [
        'Склад обновил остатки по категории "Смартфоны"',
        'Логистика подтвердила сроки доставки на эту неделю'
      ]
    }),
    mutations: {
      toggleTheme(state) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark'
      },
      pushNotification(state, message: string) {
        state.notifications.unshift(message)
      }
    }
  })

  nuxtApp.vueApp.use(legacyStore)
  return {
    provide: {
      legacyStore
    }
  }
})
