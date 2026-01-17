<template>
  <div class="app-container">
    <Sidebar v-if="authStore.isAuthenticated" />
    
    <main class="main-content">
      <slot></slot>
    </main>
  </div>
</template>

<script setup>
import Sidebar from './Sidebar.vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  padding: 30px;
  margin-left: 250px;
  background: var(--color-secundario);
}

/* Cuando no hay sidebar */
.app-container:has(.main-content:only-child) .main-content {
  margin-left: 0;
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
    padding: 15px;
  }
}
</style>