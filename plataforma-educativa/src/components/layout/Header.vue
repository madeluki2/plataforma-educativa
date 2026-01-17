<template>
  <div class="header-con-sesion">
    <h3>{{ titulo }}</h3>
    
    <div class="info-usuario-header" v-if="authStore.isAuthenticated">
      <div>
        <strong>👤 {{ authStore.userName }}</strong>
        <div class="rol-badge">{{ authStore.userRole.toUpperCase() }}</div>
      </div>
      
      <div class="acciones-sesion" v-if="mostrarAcciones">
        <button class="btn-sesion-pequeno" @click="cambiarCuenta">
          🔄 Cambiar
        </button>
        <button class="btn-sesion-pequeno" @click="cerrarSesion">
          🚪 Salir
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  titulo: {
    type: String,
    default: 'Panel'
  },
  mostrarAcciones: {
    type: Boolean,
    default: true
  }
})

const router = useRouter()
const authStore = useAuthStore()

function cambiarCuenta() {
  if (confirm('¿Quieres cambiar de cuenta?')) {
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
.header-con-sesion {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.header-con-sesion h3 {
  margin: 0;
  color: var(--color-primario);
  font-size: 1.6em;
  font-weight: bold;
}

.info-usuario-header {
  display: flex;
  align-items: center;
  gap: 15px;
  background: var(--color-blanco);
  padding: 10px 15px;
  border-radius: var(--border-radius);
  box-shadow: var(--sombra);
}

.rol-badge {
  font-size: 0.75em;
  color: #666;
  margin-top: 2px;
}

.acciones-sesion {
  display: flex;
  gap: 10px;
}

.btn-sesion-pequeno {
  background: var(--color-primario);
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.85em;
  transition: var(--transition);
}

.btn-sesion-pequeno:hover {
  background: #1565c0;
  transform: translateY(-1px);
}

/* Responsive */
@media (max-width: 768px) {
  .header-con-sesion {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }
  
  .info-usuario-header {
    flex-direction: column;
  }
  
  .acciones-sesion {
    width: 100%;
    justify-content: center;
  }
}
</style>