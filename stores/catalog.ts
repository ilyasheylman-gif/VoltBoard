import { defineStore } from 'pinia'
import { seedCategories, seedProducts, seedReviews, seedUsers } from '~/data/seeds'

export type ProductItem = typeof seedProducts[number]
export type ReviewItem = typeof seedReviews[number]
export type CategoryItem = typeof seedCategories[number]
export type UserItem = typeof seedUsers[number]

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: clone(seedProducts) as ProductItem[],
    reviews: clone(seedReviews) as ReviewItem[],
    categories: clone(seedCategories) as CategoryItem[],
    users: clone(seedUsers) as UserItem[],
    loading: false,
    error: '',
    search: '',
    category: 'All',
    adminAuthed: false
  }),
  getters: {
    featuredProducts: (state) => state.products.slice(0, 3),
    latestReviews: (state) => state.reviews.slice(0, 3),
    filteredProducts: (state) => {
      const query = state.search.toLowerCase()
      return state.products.filter((product) => {
        const matchesQuery = [product.title, product.category, product.brand].join(' ').toLowerCase().includes(query)
        const matchesCategory = state.category === 'All' || product.category === state.category
        return matchesQuery && matchesCategory
      })
    },
    filterCategories: (state) => ['All', ...Array.from(new Set(state.products.map((product) => product.category)))],
    metrics: (state) => ({
      products: state.products.length,
      reviews: state.reviews.length,
      categories: state.categories.length,
      users: state.users.filter((user) => user.active).length
    })
  },
  actions: {
    bootFromStorage() {
      if (!import.meta.client) return
      const saved = localStorage.getItem('voltboard-admin-data')
      const authed = localStorage.getItem('voltboard-admin-authed')
      if (saved) {
        const parsed = JSON.parse(saved)
        this.products = parsed.products || this.products
        this.reviews = parsed.reviews || this.reviews
        this.categories = parsed.categories || this.categories
        this.users = parsed.users || this.users
      }
      this.adminAuthed = authed === 'true'
    },
    persist() {
      if (!import.meta.client) return
      localStorage.setItem('voltboard-admin-data', JSON.stringify({
        products: this.products,
        reviews: this.reviews,
        categories: this.categories,
        users: this.users
      }))
      localStorage.setItem('voltboard-admin-authed', String(this.adminAuthed))
    },
    async loadRemoteData() {
      this.loading = true
      this.error = ''
      const config = useRuntimeConfig()
      try {
        const response = await $fetch<any[]>(`${config.public.catalogApiBase}/products/category/electronics`)

        if (Array.isArray(response) && response.length) {
          this.products = response.slice(0, 8).map((item: any, index: number) => ({
            id: item.id || Date.now() + index,
            title: item.title || 'Без названия',
            category: 'Электроника',
            brand: seedProducts[index % seedProducts.length].brand,
            price: Math.round((item.price || 99) * 480),
            rating: item.rating?.rate || 4.3,
            status: index < 2 ? 'Хит' : 'Новинка',
            cover: item.image || seedProducts[index % seedProducts.length].cover,
            description: item.description || 'Товар из живого каталога электроники.'
          }))
        }

        this.persist()
      } catch (error) {
        this.error = 'Не удалось загрузить внешний каталог. Показаны локальные данные.'
      } finally {
        this.loading = false
      }
    },
    login(email: string, password: string) {
      this.adminAuthed = email.length > 3 && password.length >= 4
      this.persist()
      return this.adminAuthed
    },
    logout() {
      this.adminAuthed = false
      this.persist()
    },
    upsertProduct(payload: ProductItem) {
      const index = this.products.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.products[index] = payload
      else this.products.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeProduct(id: number) {
      this.products = this.products.filter((item) => item.id !== id)
      this.persist()
    },
    upsertReview(payload: ReviewItem) {
      const index = this.reviews.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.reviews[index] = payload
      else this.reviews.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeReview(id: number) {
      this.reviews = this.reviews.filter((item) => item.id !== id)
      this.persist()
    },
    upsertCategory(payload: CategoryItem) {
      const index = this.categories.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.categories[index] = payload
      else this.categories.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeCategory(id: number) {
      this.categories = this.categories.filter((item) => item.id !== id)
      this.persist()
    },
    upsertUser(payload: UserItem) {
      const index = this.users.findIndex((item) => item.id === payload.id)
      if (index >= 0) this.users[index] = payload
      else this.users.unshift({ ...payload, id: Date.now() })
      this.persist()
    },
    removeUser(id: number) {
      this.users = this.users.filter((item) => item.id !== id)
      this.persist()
    }
  }
})
