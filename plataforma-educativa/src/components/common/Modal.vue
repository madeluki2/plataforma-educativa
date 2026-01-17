<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal" @click.self="cerrar">
        <div class="modal-contenido" :class="{ 'modal-grande': grande }">
          <span class="cerrar" @click="cerrar">&times;</span>
          
          <h3 v-if="titulo">{{ titulo }}</h3>
          
          <slot></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  titulo: {
    type: String,
    default: ''
  },
  grande: {
    type: Boolean,
    default: false
  },
  cerrarAlClickFuera: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:modelValue', 'cerrar'])

function cerrar() {
  if (props.cerrarAlClickFuera) {
    emit('update:modelValue', false)
    emit('cerrar')
  }
}

// Prevenir scroll del body cuando modal está abierto
watch(() => props.modelValue, (nuevoValor) => {
  if (nuevoValor) {
    document.body.classList.add('modal-open')
  } else {
    document.body.classList.remove('modal-open')
  }
})
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-contenido,
.modal-leave-active .modal-contenido {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-contenido,
.modal-leave-to .modal-contenido {
  transform: translateY(50px);
}

:global(body.modal-open) {
  overflow: hidden;
}
</style>