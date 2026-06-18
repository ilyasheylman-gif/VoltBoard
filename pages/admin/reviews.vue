<script setup lang="ts">
import { useToast } from 'primevue/usetoast'
import type { ReviewItem } from '~/stores/catalog'

definePageMeta({ layout: 'admin' })

const store = useCatalogStore()
const toast = useToast()
const dialog = ref(false)
const editing = reactive<ReviewItem>({ id: 0, title: '', category: '', author: '', date: '', status: 'Draft', image: '', excerpt: '' })

onMounted(() => store.bootFromStorage())

const openNew = () => {
  Object.assign(editing, { id: 0, title: '', category: '', author: '', date: new Date().toISOString().slice(0, 10), status: 'Draft', image: '', excerpt: '' })
  dialog.value = true
}
const openEdit = (row: ReviewItem) => {
  Object.assign(editing, row)
  dialog.value = true
}
const save = () => {
  store.upsertReview({ ...editing })
  toast.add({ severity: 'success', summary: 'Обзор сохранён', life: 2200 })
  dialog.value = false
}
const remove = (id: number) => {
  store.removeReview(id)
  toast.add({ severity: 'warn', summary: 'Обзор удалён', life: 2200 })
}
</script>

<template>
  <section class="admin-card">
    <div class="section-head">
      <h2>Обзоры</h2>
      <button class="circuit-btn" @click="openNew"><i class="pi pi-plus" />Добавить</button>
    </div>
    <DataTable :value="store.reviews" paginator :rows="6" responsive-layout="scroll">
      <Column field="title" header="Заголовок" sortable />
      <Column field="category" header="Тип" sortable />
      <Column field="author" header="Автор" />
      <Column field="status" header="Статус" />
      <Column header="Действия">
        <template #body="{ data }">
          <Button icon="pi pi-pencil" text rounded @click="openEdit(data)" />
          <Button icon="pi pi-trash" text rounded severity="danger" @click="remove(data.id)" />
        </template>
      </Column>
    </DataTable>
    <Dialog v-model:visible="dialog" modal header="Материал" :style="{ width: 'min(620px, 95vw)' }">
      <form class="form-panel" @submit.prevent="save">
        <InputText v-model="editing.title" required placeholder="Заголовок" />
        <InputText v-model="editing.category" required placeholder="Тип материала" />
        <InputText v-model="editing.author" required placeholder="Автор" />
        <InputText v-model="editing.date" required placeholder="Дата" />
        <InputText v-model="editing.status" placeholder="Статус" />
        <InputText v-model="editing.image" class="full" placeholder="URL изображения" />
        <Textarea v-model="editing.excerpt" class="full" rows="4" placeholder="Краткое описание" />
        <button class="circuit-btn" type="submit">Сохранить</button>
      </form>
    </Dialog>
  </section>
</template>
