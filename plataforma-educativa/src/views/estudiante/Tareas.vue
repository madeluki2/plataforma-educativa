<template>
  <MainLayout>
    <Header titulo="Tareas Pendientes" />

    <!-- Tareas del sistema (creadas por el profesor) -->
    <div v-if="tareasStore.tareasActivas.length">
      <TareaCard 
        v-for="tarea in tareasStore.tareasActivas" 
        :key="tarea.id"
        :tarea="tarea"
      >
        <template #acciones>
          <div v-if="obtenerEstado(tarea.id) === 'entregada'">
            <button class="btn-entregada" disabled>✅ Ya entregada</button>
            <span class="estado-entregada">
              Entregada - Esperando calificación
            </span>
          </div>
          <div v-else>
            <Button 
              tipo="realizar" 
              @click="realizarTarea(tarea.id, tarea.curso)"
            >
              ✅ Realizar Tarea
            </Button>

            &nbsp;

            <Button 
              tipo="rechazar" 
              @click="rechazarTarea(tarea.id)"
            >
              ❌ No puedo hacerla
            </Button>
          </div>
        </template>
      </TareaCard>
    </div>

    <!-- Tareas fijas (ejemplo) -->
    <TareaCard 
      v-if="!estaOculta('tarea-js')"
      :tarea="{
        titulo: 'Proyecto final de JavaScript',
        curso: 'JavaScript Básico',
        fechaLimite: '2024-10-30',
        descripcion: 'Desarrolla una aplicación interactiva completando todos los criterios del curso.'
      }"
    >
      <template #acciones>
        <Button tipo="realizar" @click="realizarTareaFija('js')">
          ✅ Realizar Tarea
        </Button>
        
        <Button tipo="rechazar" @click="rechazarTareaFija('js')">
          ❌ Rechazar
        </Button>
      </template>
    </TareaCard>

    <TareaCard 
      v-if="!estaOculta('tarea-python')"
      :tarea="{
        titulo: 'Ejercicio de clases en Python',
        curso: 'Python Avanzado',
        fechaLimite: '2024-11-02',
        descripcion: 'Escribe un programa en Python que utilice clases y herencia para resolver un problema.'
      }"
    >
      <template #acciones>
        <Button tipo="realizar" @click="realizarTareaFija('python')">
          ✅ Realizar Tarea
        </Button>
        <Button tipo="rechazar" @click="rechazarTareaFija('python')">
          ❌ Rechazar
        </Button>
      </template>
    </TareaCard>

    <!-- Mensaje cuando no hay tareas -->
    <Card v-if="!hayTareas" class="mensaje-sin-tareas">
      <h4>🎉 No tienes tareas pendientes</h4>
      <p>Todas las tareas han sido completadas o rechazadas.</p>
    </Card>
  </MainLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTareasStore } from '@/stores/tareas'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'
import TareaCard from '@/components/tareas/TareaCard.vue'

const router = useRouter()
const tareasStore = useTareasStore()

const tareasOcultas = ref(new Set())

const hayTareas = computed(() => {
  const tieneActivas = tareasStore.tareasActivas.length > 0
  const tieneJS = !tareasOcultas.value.has('tarea-js')
  const tienePython = !tareasOcultas.value.has('tarea-python')
  return tieneActivas || tieneJS || tienePython
})

function obtenerEstado(idTarea) {
  return tareasStore.obtenerEstadoTarea(idTarea)
}

function estaOculta(idTarea) {
  return tareasOcultas.value.has(idTarea)
}

function realizarTarea(idTarea, curso) {
  tareasStore.actualizarEstadoTarea(idTarea, 'en_progreso')
  
  if (curso.toLowerCase().includes('javascript')) {
    router.push('/estudiante/tareas/realizar-js')
  } else if (curso.toLowerCase().includes('python')) {
    router.push('/estudiante/tareas/realizar-python')
  }
}

function rechazarTarea(idTarea) {
  if (confirm('¿Estás seguro de que no puedes realizar esta tarea? Esto notificará al profesor.')) {
    tareasStore.actualizarEstadoTarea(idTarea, 'rechazada')
    alert('El profesor ha sido notificado. Gracias por tu honestidad.')
  }
}

function realizarTareaFija(tipo) {
  if (tipo === 'js') {
    router.push('/estudiante/tareas/realizar-js')
  } else if (tipo === 'python') {
    router.push('/estudiante/tareas/realizar-python')
  }
}

function rechazarTareaFija(tipo) {
  if (confirm('¿Estás seguro de que no puedes realizar esta tarea?')) {
    tareasOcultas.value.add(`tarea-${tipo}`)
    alert('Tarea rechazada.')
  }
}
</script>