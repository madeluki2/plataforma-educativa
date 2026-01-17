<template>
  <div class="estadisticas-tareas">
    <div 
      v-for="estadistica in estadisticas" 
      :key="estadistica.label"
      class="estadistica-card"
    >
      <h4>{{ estadistica.icono }} {{ estadistica.label }}</h4>
      <div class="numero">{{ estadistica.valor }}</div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  totalTareas: {
    type: Number,
    default: 0
  },
  tareasActivas: {
    type: Number,
    default: 0
  },
  entregasPendientes: {
    type: Number,
    default: 0
  },
  tareasRevisadas: {
    type: Number,
    default: 0
  },
  promedioGeneral: {
    type: [Number, String],
    default: '0.0'
  }
})

const estadisticas = computed(() => {
  const stats = []
  
  if (props.totalTareas !== undefined) {
    stats.push({
      icono: '📚',
      label: 'Total Tareas',
      valor: props.totalTareas
    })
  }
  
  if (props.tareasActivas !== undefined) {
    stats.push({
      icono: '⏰',
      label: 'Activas',
      valor: props.tareasActivas
    })
  }
  
  if (props.entregasPendientes !== undefined) {
    stats.push({
      icono: '📤',
      label: 'Entregas Pendientes',
      valor: props.entregasPendientes
    })
  }
  
  if (props.tareasRevisadas !== undefined) {
    stats.push({
      icono: '✅',
      label: 'Revisadas',
      valor: props.tareasRevisadas
    })
  }
  
  if (props.promedioGeneral !== undefined) {
    stats.push({
      icono: '📊',
      label: 'Promedio General',
      valor: props.promedioGeneral
    })
  }
  
  return stats
})
</script>