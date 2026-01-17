<template>
  <MainLayout>
    <div class="header-tareas">
      <h3>Gestión de Tareas</h3>
      <Button tipo="crear-tarea" @click="mostrarModalCrear = true">
        ➕ Crear Nueva Tarea
      </Button>
    </div>

    <br>

    <!-- Estadísticas -->
    <EstadisticasTareas
      :total-tareas="tareasStore.tareasProfesor.length"
      :tareas-activas="tareasStore.tareasActivas.length"
      :entregas-pendientes="totalEntregas"
      :tareas-revisadas="tareasStore.tareasRevisadas.length"
    />

    <!-- Lista de Tareas Creadas -->
    <Card titulo="📋 Mis Tareas Creadas">
      <div v-if="tareasStore.tareasProfesor.length === 0" class="mensaje-sin-tareas">
        <p>📝 Aún no has creado ninguna tarea.</p>
        <p>¡Usa el botón "Crear Nueva Tarea" para comenzar!</p>
      </div>

      <div 
        v-for="tarea in tareasStore.tareasProfesor" 
        :key="tarea.id"
        class="tarea-item-profesor"
      >
        <div class="tarea-header">
          <h5>{{ tarea.titulo }}</h5>
          <Badge tipo="curso">{{ tarea.curso }}</Badge>
        </div>
        
        <div class="tarea-info">
          <div>
            <strong>Fecha límite:</strong> 
            {{ formatearFecha(tarea.fechaLimite) }}
          </div>
          <div>
            <strong>Entregas:</strong> 
            {{ tarea.entregas }} estudiantes
          </div>
          <div>
            <strong>Puntaje:</strong> 
            {{ tarea.puntos }} puntos
          </div>
        </div>
        
        <div class="tarea-descripcion">
          <p>{{ tarea.descripcion }}</p>
        </div>
        
        <div class="acciones-tarea-profesor">
          <Button tipo="ver-entregas" @click="verEntregas(tarea.id)">
            📋 Ver Entregas ({{ tarea.entregas }})
          </Button>

          &nbsp;

          <Button tipo="editar" @click="editarTarea(tarea.id)">
            ✏️ Editar Tarea
          </Button>

          &nbsp;
          
          <Button tipo="eliminar" @click="eliminarTarea(tarea.id)">
            🗑️ Eliminar
          </Button>
        </div>
      </div>
    </Card>

    <!-- Tareas Pendientes de Revisión -->
    <Card titulo="🔍 Tareas para Revisar">
      <div v-if="tareasStore.tareasEntregadas.length === 0" class="mensaje-sin-entregas">
        <p>🎉 No hay entregas pendientes de revisión.</p>
        <Button tipo="primario" @click="irARevisarTareas">
          Ir a Revisar Tareas
        </Button>
      </div>
      <div v-else>
        <p>Hay {{ tareasStore.tareasEntregadas.length }} entregas pendientes</p>
        <Button tipo="primario" @click="irARevisarTareas">
          🔍 Revisar Ahora
        </Button>
      </div>
    </Card>

    <!-- Modal Crear Tarea -->
    <Modal 
      v-model="mostrarModalCrear" 
      titulo="➕ Crear Nueva Tarea"
      grande
    >
      <TareaForm
        texto-boton="🚀 Crear Tarea"
        @submit="crearTarea"
        @cancelar="mostrarModalCrear = false"
      />
    </Modal>
  </MainLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTareasStore } from '@/stores/tareas'
import MainLayout from '@/components/layout/MainLayout.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'
import Badge from '@/components/common/Badge.vue'
import Modal from '@/components/common/Modal.vue'
import TareaForm from '@/components/tareas/TareaForm.vue'
import EstadisticasTareas from '@/components/tareas/EstadisticasTareas.vue'
import { formatters } from '@/utils/formatters'

const router = useRouter()
const tareasStore = useTareasStore()

const mostrarModalCrear = ref(false)

const { formatearFecha } = formatters

const totalEntregas = computed(() => {
  return tareasStore.tareasProfesor.reduce((sum, t) => sum + (t.entregas || 0), 0)
})

function crearTarea(datos) {
  const nuevaTarea = tareasStore.crearTarea(datos)
  mostrarModalCrear.value = false
  alert('✅ Tarea creada correctamente')
}

function editarTarea(id) {
  localStorage.setItem('tareaSeleccionadaEditar', id)
  router.push('/profesor/tareas/editar')
}

function verEntregas(id) {
  localStorage.setItem('tareaSeleccionadaRevisar', id)
  router.push('/profesor/tareas/revisar')
}

function eliminarTarea(id) {
  if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
    tareasStore.eliminarTarea(id)
    alert('Tarea eliminada correctamente')
  }
}

function irARevisarTareas() {
  router.push('/profesor/tareas/revisar')
}
</script>