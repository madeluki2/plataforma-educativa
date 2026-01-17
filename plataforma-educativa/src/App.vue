<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

onMounted(() => {
  // Verificar sesión al iniciar la aplicación
  authStore.checkAuth()
})
</script>

<style>
/* Los estilos globales ya están en main.css */
</style>