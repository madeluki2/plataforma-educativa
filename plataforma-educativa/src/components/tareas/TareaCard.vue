<template>
  <div class="card tarea-card">
    <h4>
      {{ tarea.titulo }}
      <Badge v-if="tarea.curso" tipo="curso">{{ tarea.curso }}</Badge>
    </h4>
    
    <p class="fecha-limite">
      📅 Fecha límite: {{ formatearFecha(tarea.fechaLimite) }}
    </p>
    
    <p class="descripcion-tarea">{{ tarea.descripcion }}</p>
    
    <div v-if="tarea.requisitos && tarea.requisitos.length" class="requisitos">
      <h5>📋 Requisitos:</h5>
      <ul>
        <li v-for="(req, index) in tarea.requisitos" :key="index">{{ req }}</li>
      </ul>
    </div>
    
    <p v-if="tarea.puntos">
      <strong>🏆 Puntaje máximo:</strong> {{ tarea.puntos }} puntos
    </p>
    
    <div class="acciones-tarea">
      <slot name="acciones"></slot>
    </div>
  </div>
</template>

<script setup>
import Badge from '@/components/common/Badge.vue'
import { formatters } from '@/utils/formatters'

defineProps({
  tarea: {
    type: Object,
    required: true
  }
})

const { formatearFecha } = formatters
</script>