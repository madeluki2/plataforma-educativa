<template>
  <MainLayout>
    <Header titulo="Mi Perfil" />

    <Card titulo="Información Personal" id="perfil-card">
      <div class="perfil-info">
        <div class="perfil-avatar">
          <div class="avatar-circulo">
            {{ iniciales }}
          </div>
        </div>
        
        <div class="perfil-datos">
          <div class="dato-item">
            <strong>Nombre:</strong>
            <span>{{ authStore.userName }}</span>
          </div>
          
          <div class="dato-item">
            <strong>Correo:</strong>
            <span>{{ authStore.userEmail }}</span>
          </div>
          
          <div class="dato-item">
            <strong>Rol:</strong>
            <Badge tipo="estado" estado="activo">
              {{ authStore.userRole.toUpperCase() }}
            </Badge>
          </div>
        </div>
      </div>

      <div class="perfil-acciones">
        <Button tipo="editar" disabled>
          ✏️ Editar Perfil
        </Button>
        <Button tipo="cancelar" @click="cambiarPassword">
          🔒 Cambiar Contraseña
        </Button>
      </div>
    </Card>

    <br>

    <Card titulo="Estadísticas de Enseñanza">
      <div class="estadisticas-perfil">
        <div class="estadistica-item">
          <div class="estadistica-valor">4</div>
          <div class="estadistica-label">Cursos Asignados</div>
        </div>
        <div class="estadistica-item">
          <div class="estadistica-valor">{{ tareasStore.tareasProfesor.length }}</div>
          <div class="estadistica-label">Tareas Creadas</div>
        </div>
        <div class="estadistica-item">
          <div class="estadistica-valor">{{ tareasStore.tareasRevisadas.length }}</div>
          <div class="estadistica-label">Tareas Revisadas</div>
        </div>
        <div class="estadistica-item">
          <div class="estadistica-valor">127</div>
          <div class="estadistica-label">Estudiantes Atendidos</div>
        </div>
      </div>
    </Card>

  </MainLayout>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useTareasStore } from '@/stores/tareas'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Badge from '@/components/common/Badge.vue'
import Button from '@/components/common/Button.vue'
import { formatters } from '@/utils/formatters'

const authStore = useAuthStore()
const tareasStore = useTareasStore()

const iniciales = computed(() => {
  return formatters.obtenerIniciales(authStore.userName)
})

function cambiarPassword() {
  alert('Funcionalidad de cambio de contraseña disponible próximamente.')
}
</script>

<style scoped>
#perfil-card {
  max-width: 700px;
  margin: 0 auto;
}

.perfil-info {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  align-items: flex-start;
}

.perfil-avatar {
  flex-shrink: 0;
}

.avatar-circulo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5em;
  font-weight: bold;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.perfil-datos {
  flex: 1;
}

.dato-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #f0f0f0;
}

.dato-item:last-child {
  border-bottom: none;
}

.dato-item strong {
  color: var(--color-primario);
  min-width: 100px;
}

.perfil-acciones {
  display: flex;
  gap: 15px;
  justify-content: center;
  padding-top: 20px;
  border-top: 2px solid #f0f0f0;
}

.estadisticas-perfil {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.estadistica-item {
  text-align: center;
  padding: 20px;
  background: linear-gradient(135deg, #f8f9fa, #e9ecef);
  border-radius: 10px;
  transition: var(--transition);
}

.estadistica-item:hover {
  transform: translateY(-3px);
  box-shadow: var(--sombra-hover);
}

.estadistica-valor {
  font-size: 2.5em;
  font-weight: bold;
  color: var(--color-primario);
  margin-bottom: 10px;
}

.estadistica-label {
  font-size: 0.9em;
  color: #666;
  font-weight: 600;
}

@media (max-width: 768px) {
  .perfil-info {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .dato-item {
    flex-direction: column;
    gap: 5px;
  }

  .perfil-acciones {
    flex-direction: column;
  }

  .estadisticas-perfil {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>