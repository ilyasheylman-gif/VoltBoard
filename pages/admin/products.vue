<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { ProductItem } from '~/stores/catalog'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const toast = useToast()
const dialog = ref(false)
const editing = reactive<ProductItem>({ id: 0, title: '', category: '', brand: '', price: 0, rating: 4, status: 'Новинка', cover: '', description: '' })

onMounted(() => store.bootFromStorage())

const openNew = () => {
  Object.assign(editing, { id: 0, title: '', category: '', brand: '', price: 0, rating: 4, status: 'Новинка', cover: '', description: '' })
  dialog.value = true
}
const openEdit = (row: ProductItem) => {
  Object.assign(editing, row)
  dialog.value = true
}
const save = () => {
  store.upsertProduct({ ...editing })
  toast.add({ severity: 'success', summary: 'Товар сохранён', life: 2200 })
  dialog.value = false
}
const remove = (id: number) => {
  store.removeProduct(id)
  toast.add({ severity: 'warn', summary: 'Товар удалён', life: 2200 })
}
</script>

<template>
  <section class="admin-card">
    <div class="section-head">
      <h2>Товары</h2>
      <button class="circuit-btn" @click="openNew"><i class="pi pi-plus" />Добавить</button>
    </div>
    <DataTable :value="store.products" paginator :rows="6" responsive-layout="scroll">
      <Column field="title" header="Название" sortable />
      <Column field="category" header="Категория" sortable />
      <Column field="brand" header="Бренд" />
      <Column field="price" header="Цена, ₸" sortable />
      <Column field="rating" header="Рейтинг" sortable />
      <Column header="Действия">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text rounded @click="openEdit(data)" />
          <Button icon="pi pi-trash" text rounded severity="danger" @click="remove(data.id)" />
        </template>
      </Column>
    </DataTable>
    <Dialog v-model:visible="dialog" modal header="Карточка товара" :style="{ width: 'min(620px, 95vw)' }">
      <form class="form-panel" @submit.prevent="save">
        <InputText v-model="editing.title" required placeholder="Название" />
        <InputText v-model="editing.category" required placeholder="Категория" />
        <InputText v-model="editing.brand" required placeholder="Бренд" />
        <InputNumber v-model="editing.price" :min="0" placeholder="Цена, ₸" />
        <InputNumber v-model="editing.rating" :min="1" :max="5" :step="0.1" placeholder="Рейтинг" />
        <InputText v-model="editing.status" placeholder="Статус" />
        <InputText v-model="editing.cover" class="full" placeholder="URL изображения" />
        <Textarea v-model="editing.description" class="full" rows="4" placeholder="Описание" />
        <button class="circuit-btn" type="submit">Сохранить</button>
      </form>
    </Dialog>
  </section>
</template>
