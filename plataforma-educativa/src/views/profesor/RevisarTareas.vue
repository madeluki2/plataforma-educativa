<template>
  <MainLayout>
    <Header titulo="🔍 Revisar Tareas de Estudiantes" />

    <!-- Estadísticas rápidas -->
    <EstadisticasTareas
      :entregas-pendientes="tareasPendientes.length"
      :tareas-revisadas="tareasRevisadasHoy"
      :promedio-general="promedioGeneral"
    />

    <!-- Filtros -->
    <FiltrosTareas 
      @filtrar="aplicarFiltros"
      @limpiar="limpiarFiltros"
    />

    <!-- Lista de tareas para revisar -->
    <Card titulo="📋 Tareas Entregadas por Estudiantes">
      <div v-if="tareasFiltradas.length === 0" class="mensaje-sin-tareas">
        <h4>🎉 No hay tareas pendientes</h4>
        <p>Todas las tareas han sido revisadas.</p>
      </div>

      <table v-else class="tabla-tareas">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Curso</th>
            <th>Tarea</th>
            <th>Fecha Entrega</th>
            <th>Estado</th>
            <th>Puntaje</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="tarea in tareasFiltradas" :key="tarea.id">
            <td data-label="Estudiante">
              <strong>{{ tarea.estudiante }}</strong>
            </td>
            <td data-label="Curso">{{ tarea.curso }}</td>
            <td data-label="Tarea">{{ tarea.tarea }}</td>
            <td data-label="Fecha Entrega">
              {{ formatearFecha(tarea.fechaEntrega) }}
            </td>
            <td data-label="Estado">
              <Badge tipo="estado" :estado="tarea.estado">
                {{ tarea.estado.toUpperCase() }}
              </Badge>
            </td>
            <td data-label="Puntaje">
              {{ tarea.puntaje !== null ? `${tarea.puntaje}/100` : '--' }}
            </td>
            <td data-label="Acciones">
              <div class="acciones-rapidas">
                <Button 
                  tipo="revisar" 
                  class="btn-accion"
                  @click="revisarTarea(tarea)"
                >
                  🔍 Revisar
                </Button>
                <Button 
                  tipo="editar" 
                  class="btn-accion"
                  @click="editarCalificacion(tarea)"
                >
                  ✏️ Editar
                </Button>
                <Button 
                  tipo="descargar" 
                  class="btn-accion"
                  @click="descargarArchivo(tarea.archivo)"
                >
                  📥 Descargar
                </Button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </Card>

    <!-- Modal para revisar tarea -->
    <Modal 
      v-model="mostrarModalRevisar" 
      titulo="📋 Revisar Tarea"
      grande
    >
      <div v-if="tareaEnRevision">
        <Card titulo="Información del Estudiante">
          <p><strong>Estudiante:</strong> {{ tareaEnRevision.estudiante }}</p>
          <p><strong>Curso:</strong> {{ tareaEnRevision.curso }}</p>
          <p><strong>Fecha de entrega:</strong> {{ formatearFecha(tareaEnRevision.fechaEntrega) }}</p>
          <p>
            <strong>Archivo:</strong> {{ tareaEnRevision.archivo }}
            
            <br><br>

            <Button 
              tipo="descargar" 
              class="btn-accion"
              @click="descargarArchivo(tareaEnRevision.archivo)"
            >
              Descargar
            </Button>
          </p>
        </Card>
        
        <Card titulo="Descripción del Estudiante">
          <p>{{ tareaEnRevision.descripcion }}</p>
        </Card>
        
        <Card titulo="Evaluación">
          <InputField
            id="puntaje-tarea"
            v-model.number="evaluacion.puntaje"
            label="Puntaje (0-100)"
            tipo="number"
            :min="0"
            :max="100"
            placeholder="Ej: 85"
          />
          
          <InputField
            id="comentario-tarea"
            v-model="evaluacion.comentario"
            label="Comentarios y retroalimentación"
            tipo="textarea"
            placeholder="Proporciona comentarios constructivos..."
            :rows="5"
          />
          
          <div class="acciones-formulario">
            <Button tipo="crear" @click="guardarRevision">
              💾 Guardar Evaluación
            </Button>
            <Button tipo="cancelar" @click="cerrarModalRevisar">
              Cancelar
            </Button>
          </div>
        </Card>
      </div>
    </Modal>
  </MainLayout>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useTareasStore } from '@/stores/tareas'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'
import Badge from '@/components/common/Badge.vue'
import Modal from '@/components/common/Modal.vue'
import InputField from '@/components/common/InputField.vue'
import EstadisticasTareas from '@/components/tareas/EstadisticasTareas.vue'
import FiltrosTareas from '@/components/tareas/FiltrosTareas.vue'
import { formatters } from '@/utils/formatters'

const tareasStore = useTareasStore()

const mostrarModalRevisar = ref(false)
const tareaEnRevision = ref(null)
const filtrosActivos = reactive({})

const evaluacion = reactive({
  puntaje: null,
  comentario: ''
})

const { formatearFecha } = formatters

// Tareas de ejemplo para demostración
const tareasEjemplo = ref([
  {
    id: 'tarea_001',
    estudiante: 'Ana García',
    curso: 'JavaScript Básico',
    tarea: 'Proyecto Final - Calculadora',
    fechaEntrega: '2024-01-25',
    estado: 'entregado',
    puntaje: null,
    archivo: 'calculadora.zip',
    descripcion: 'Implementé una calculadora con funciones básicas y validación de entrada.',
    comentarioProfesor: ''
  },
  {
    id: 'tarea_002',
    estudiante: 'Carlos López',
    curso: 'Python Avanzado',
    tarea: 'Sistema de Gestión de Vehículos',
    fechaEntrega: '2024-01-24',
    estado: 'pendiente',
    puntaje: null,
    archivo: 'vehiculos.py',
    descripcion: 'Creé las clases Vehiculo, Automovil y Motocicleta con herencia.',
    comentarioProfesor: ''
  }
])

const tareasPendientes = computed(() => {
  return [...tareasStore.tareasEstudiante, ...tareasEjemplo.value].filter(
    t => t.estado === 'pendiente' || t.estado === 'entregado'
  )
})

const tareasFiltradas = computed(() => {
  let tareas = [...tareasPendientes.value]

  if (filtrosActivos.curso) {
    tareas = tareas.filter(t => t.curso.toLowerCase().includes(filtrosActivos.curso))
  }

  if (filtrosActivos.estado) {
    tareas = tareas.filter(t => t.estado === filtrosActivos.estado)
  }

  if (filtrosActivos.fecha) {
    tareas = tareas.filter(t => t.fechaEntrega === filtrosActivos.fecha)
  }

  return tareas
})

const tareasRevisadasHoy = computed(() => {
  const hoy = new Date().toISOString().split('T')[0]
  return tareasStore.tareasRevisadas.filter(
    t => t.fechaRevisado === hoy
  ).length
})

const promedioGeneral = computed(() => {
  const tareasCalificadas = tareasStore.tareasRevisadas.filter(t => t.puntaje !== null)
  if (tareasCalificadas.length === 0) return '0.0'
  const suma = tareasCalificadas.reduce((sum, t) => sum + t.puntaje, 0)
  return (suma / tareasCalificadas.length).toFixed(1)
})

function aplicarFiltros(filtros) {
  Object.assign(filtrosActivos, filtros)
}

function limpiarFiltros() {
  Object.keys(filtrosActivos).forEach(key => delete filtrosActivos[key])
}

function revisarTarea(tarea) {
  tareaEnRevision.value = { ...tarea }
  evaluacion.puntaje = tarea.puntaje
  evaluacion.comentario = tarea.comentarioProfesor || ''
  mostrarModalRevisar.value = true
}

function cerrarModalRevisar() {
  mostrarModalRevisar.value = false
  tareaEnRevision.value = null
  evaluacion.puntaje = null
  evaluacion.comentario = ''
}

function guardarRevision() {
  if (!evaluacion.puntaje && evaluacion.puntaje !== 0) {
    alert('⚠️ Por favor, asigna un puntaje')
    return
  }

  if (evaluacion.puntaje < 0 || evaluacion.puntaje > 100) {
    alert('❌ El puntaje debe ser un número entre 0 y 100')
    return
  }

  const exito = tareasStore.calificarTarea(
    tareaEnRevision.value.id,
    evaluacion.puntaje,
    evaluacion.comentario
  )

  if (exito) {
    alert('✅ Evaluación guardada correctamente')
    cerrarModalRevisar()
  } else {
    alert('❌ Error al guardar la evaluación')
  }
}

function editarCalificacion(tarea) {
  const nuevoPuntaje = prompt(`Editar puntaje para ${tarea.estudiante} (0-100):`, tarea.puntaje || '')
  
  if (nuevoPuntaje !== null) {
    const puntajeNum = parseInt(nuevoPuntaje)
    if (!isNaN(puntajeNum) && puntajeNum >= 0 && puntajeNum <= 100) {
      tareasStore.calificarTarea(tarea.id, puntajeNum, tarea.comentarioProfesor || '')
      alert('✅ Puntaje actualizado correctamente')
    } else {
      alert('❌ El puntaje debe ser un número entre 0 y 100')
    }
  }
}

function descargarArchivo(nombreArchivo) {
  alert(`📥 Descargando archivo: ${nombreArchivo}\n(-- Implementación el proceso :D --)`)
}
</script>

<style scoped>
.btn-accion {
  font-size: 0.8em;
  padding: 6px 10px;
}
</style>