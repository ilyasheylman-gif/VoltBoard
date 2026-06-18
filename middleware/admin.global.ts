export default defineNuxtRouteMiddleware((to) => {
  if (!to.path.startsWith('/admin') || to.path === '/admin/login' || !import.meta.client) return
  const authed = localStorage.getItem('voltboard-admin-authed') === 'true'
  if (!authed) return navigateTo('/admin/login')
})
