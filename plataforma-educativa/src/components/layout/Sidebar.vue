<template>
  <aside class="sidebar">
    <h1>{{ rolTexto }}</h1>
    
    <nav>
      <router-link 
        v-for="item in menuItems" 
        :key="item.path"
        :to="item.path"
        class="nav-link"
      >
        {{ item.icon }} {{ item.label }}
      </router-link>
    </nav>

    <!-- Información del usuario -->
    <div class="user-info">
      <div class="user-details">
        <div class="user-name">👤 {{ authStore.userName }}</div>
        <div class="user-email">{{ authStore.userEmail }}</div>
        <div class="user-role">{{ authStore.userRole.toUpperCase() }}</div>
      </div>
      
      <div class="user-actions">
        <button class="btn-cambiar-cuenta" @click="cambiarCuenta">
          🔄 Cambiar Cuenta
        </button>
        <button class="btn-cerrar-sesion" @click="cerrarSesion">
          🚪 Cerrar Sesión
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

// Texto del rol
const rolTexto = computed(() => {
  return authStore.userRole === 'estudiante' ? 'Estudiante' : 'Profesor'
})

// Menú según el rol
const menuItems = computed(() => {
  if (authStore.userRole === 'estudiante') {
    return [
      { path: '/estudiante/perfil', label: 'Perfil', icon: '👤' },
      { path: '/estudiante/cursos', label: 'Mis Cursos', icon: '📚' },
      { path: '/estudiante/tareas', label: 'Tareas', icon: '📝' },
      { path: '/estudiante/calificaciones', label: 'Calificaciones', icon: '📊' }
    ]
  } else {
    return [
      { path: '/profesor/perfil', label: 'Perfil', icon: '👤' },
      { path: '/profesor/cursos', label: 'Cursos Asignados', icon: '📚' },
      { path: '/profesor/tareas', label: 'Gestionar Tareas', icon: '📝' },
      { path: '/profesor/calificaciones', label: 'Calificaciones', icon: '📊' },
      { path: '/profesor/gestion-datos', label: 'Gestión de Datos', icon: '💾' }
    ]
  }
})

function cambiarCuenta() {
  if (confirm('¿Quieres cambiar de cuenta? Se cerrará la sesión actual.')) {
    authStore.logout()
    router.push('/login')
  }
}

function cerrarSesion() {
  if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
    authStore.logout()
    router.push('/login')
  }
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  background: #2c3e50;
  color: white;
  padding: 20px;
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  overflow-y: auto;
}

.sidebar h1 {
  font-size: 1.5em;
  margin-bottom: 30px;
  border-bottom: 2px solid #34495e;
  padding-bottom: 10px;
  text-align: center;
  color: white;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 30px;
}

.nav-link {
  color: #ecf0f1;
  text-decoration: none;
  padding: 12px 15px;
  border-radius: 5px;
  transition: background 0.3s;
  font-size: 0.95em;
}

.nav-link:hover {
  background: #34495e;
}

.nav-link.router-link-active {
  background: #34495e;
  font-weight: bold;
}

.user-info {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 15px;
  margin-top: auto;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.user-details {
  margin-bottom: 15px;
}

.user-name {
  font-weight: bold;
  font-size: 1em;
  margin-bottom: 5px;
}

.user-email {
  font-size: 0.85em;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
  word-break: break-word;
}

.user-role {
  font-size: 0.8em;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.2);
  padding: 2px 8px;
  border-radius: 10px;
  display: inline-block;
}

.user-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
  }
}
</style>