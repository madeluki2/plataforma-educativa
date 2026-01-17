<template>
  <span :class="badgeClasses">
    <slot></slot>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  tipo: {
    type: String,
    default: 'default', // 'curso', 'estado', 'entregas', 'nivel', 'puntaje'
    validator: (value) => [
      'default', 'curso', 'estado', 'entregas', 'nivel', 'puntaje', 'fecha-limite'
    ].includes(value)
  },
  estado: {
    type: String,
    default: '', // 'pendiente', 'entregado', 'revisado', 'activo', 'inactivo'
  },
  nivel: {
    type: String,
    default: '', // 'basico', 'intermedio', 'avanzado'
  },
  urgente: {
    type: Boolean,
    default: false
  }
})

const badgeClasses = computed(() => {
  const classes = ['badge']
  
  if (props.tipo === 'curso') {
    classes.push('badge-curso')
  } else if (props.tipo === 'entregas') {
    classes.push('badge-entregas')
  } else if (props.tipo === 'estado' && props.estado) {
    classes.push('estado-tarea', `estado-${props.estado}`)
  } else if (props.tipo === 'nivel' && props.nivel) {
    classes.push('badge-nivel', props.nivel)
  } else if (props.tipo === 'puntaje') {
    classes.push('badge-puntaje')
  } else if (props.tipo === 'fecha-limite') {
    classes.push('badge-fecha-limite')
    if (props.urgente) classes.push('urgente')
  }
  
  return classes
})
</script>