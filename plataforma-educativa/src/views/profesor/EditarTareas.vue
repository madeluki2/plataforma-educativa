<template>
  <MainLayout>
    <Header titulo="✏️ Editar y Gestionar Tareas" />

    <!-- Lista de tareas creadas por el profesor -->
    <Card titulo="📝 Mis Tareas Creadas">
      <div v-if="tareasStore.tareasProfesor.length === 0" class="mensaje-sin-tareas">
        <h4>📚 No hay tareas creadas</h4>
        <p>Crea tu primera tarea para comenzar.</p>
        <Button tipo="crear-tarea" @click="router.push('/profesor/tareas')">
          ➕ Crear Primera Tarea
        </Button>
      </div>

      <div 
        v-for="tarea in tareasStore.tareasProfesor" 
        :key="tarea.id"
        class="tarea-item-editar"
      >
        <div class="tarea-header-editar">
          <h5>{{ tarea.titulo }}</h5>
          <div>
            <Badge tipo="curso">{{ tarea.curso }}</Badge>
            
            &nbsp;
            
            <Badge tipo="entregas">{{ tarea.entregas || 0 }} entregas</Badge>
          </div>
        </div>
        
        <div class="tarea-info-editar">
          <div>
            <strong>Fecha límite:</strong> 
            {{ formatearFecha(tarea.fechaLimite) }}
          </div>
          <div>
            <strong>Puntaje máximo:</strong> 
            {{ tarea.puntos }} puntos
          </div>
          <div>
            <strong>Estado:</strong> 

            &nbsp;

            <Badge 
              tipo="estado" 
              :estado="tarea.entregas > 0 ? 'activo' : 'inactivo'"
            >
              {{ tarea.entregas > 0 ? 'ACTIVO' : 'INACTIVO' }}
            </Badge>
          </div>
        </div>
        
        <p class="tarea-descripcion">{{ tarea.descripcion }}</p>
        
        <div class="acciones-tarea-profesor">
          <Button tipo="ver-entregas" @click="verEntregas(tarea.id)">
            📋 Ver Entregas ({{ tarea.entregas || 0 }})
          </Button>

          &nbsp;

          <Button tipo="editar" @click="abrirModalEditar(tarea)">
            ✏️ Editar Tarea
          </Button>

          &nbsp;

          <Button tipo="eliminar" @click="eliminarTarea(tarea.id)">
            🗑️ Eliminar
          </Button>

          &nbsp;

          <Button tipo="cancelar" @click="duplicarTarea(tarea.id)">
            📋 Duplicar
          </Button>
        </div>
      </div>
    </Card>

    <!-- Modal para editar tarea -->
    <Modal 
      v-model="mostrarModalEditar" 
      :titulo="`✏️ Editar Tarea: ${tareaSeleccionada?.titulo || ''}`"
      grande
    >
      <TareaForm
        v-if="tareaSeleccionada"
        :tarea="tareaSeleccionada"
        texto-boton="💾 Guardar Cambios"
        @submit="guardarEdicion"
        @cancelar="cerrarModalEditar"
      />
    </Modal>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTareasStore } from '@/stores/tareas'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'
import Badge from '@/components/common/Badge.vue'
import Modal from '@/components/common/Modal.vue'
import TareaForm from '@/components/tareas/TareaForm.vue'
import { formatters } from '@/utils/formatters'

const router = useRouter()
const tareasStore = useTareasStore()

const mostrarModalEditar = ref(false)
const tareaSeleccionada = ref(null)

const { formatearFecha } = formatters

function abrirModalEditar(tarea) {
  tareaSeleccionada.value = { ...tarea }
  mostrarModalEditar.value = true
}

function cerrarModalEditar() {
  mostrarModalEditar.value = false
  tareaSeleccionada.value = null
}

function guardarEdicion(datos) {
  if (tareaSeleccionada.value) {
    const exito = tareasStore.editarTarea(tareaSeleccionada.value.id, datos)
    if (exito) {
      alert('✅ Tarea actualizada correctamente')
      cerrarModalEditar()
    } else {
      alert('❌ Error al actualizar la tarea')
    }
  }
}

function eliminarTarea(id) {
  if (confirm('¿Estás seguro de que quieres eliminar esta tarea? Esta acción no se puede deshacer.')) {
    const exito = tareasStore.eliminarTarea(id)
    if (exito) {
      alert('🗑️ Tarea eliminada correctamente')
    }
  }
}

function duplicarTarea(id) {
  const nuevaTarea = tareasStore.duplicarTarea(id)
  if (nuevaTarea) {
    alert('📋 Tarea duplicada correctamente')
  }
}

function verEntregas(id) {
  localStorage.setItem('tareaSeleccionadaRevisar', id)
  router.push('/profesor/tareas/revisar')
}
</script>

<style scoped>
.tarea-item-editar {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 15px;
  transition: var(--transition);
}

.tarea-item-editar:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}

.tarea-header-editar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  flex-wrap: wrap;
  gap: 10px;
}

.tarea-header-editar h5 {
  margin: 0;
  color: var(--color-primario);
  font-size: 1.2em;
}

.tarea-info-editar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  margin-bottom: 15px;
}

.tarea-descripcion {
  color: #666;
  line-height: 1.5;
  margin-bottom: 15px;
  padding: 10px;
  background: white;
  border-radius: 5px;
  border-left: 3px solid var(--color-primario);
}

@media (max-width: 768px) {
  .tarea-header-editar {
    flex-direction: column;
    align-items: flex-start;
  }

  .tarea-info-editar {
    grid-template-columns: 1fr;
  }

  .acciones-tarea-profesor {
    flex-direction: column;
  }

  .acciones-tarea-profesor button {
    width: 100%;
  }
}
</style>