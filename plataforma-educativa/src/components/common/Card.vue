<template>
  <div class="card" :class="cardClasses">
    <h4 v-if="titulo">{{ titulo }}</h4>
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  titulo: {
    type: String,
    default: ''
  },
  tipo: {
    type: String,
    default: 'normal', // 'normal', 'tarea', 'curso', 'estadistica'
    validator: (value) => ['normal', 'tarea', 'curso', 'estadistica'].includes(value)
  }
})

const cardClasses = computed(() => {
  return {
    'tarea-card': props.tipo === 'tarea',
    'curso-card': props.tipo === 'curso',
    'estadistica-card': props.tipo === 'estadistica'
  }
})
</script>