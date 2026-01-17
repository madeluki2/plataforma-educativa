<template>
  <div class="card">
    <h4>🔍 Filtros de Búsqueda</h4>
    
    <div class="filtros-tareas">
      <div class="filtro-item">
        <label>Curso:</label>
        <select v-model="filtros.curso" @change="emitirFiltros">
          <option value="">Todos los cursos</option>
          <option 
            v-for="curso in cursos" 
            :key="curso.value" 
            :value="curso.value"
          >
            {{ curso.label }}
          </option>
        </select>
      </div>
      
      <div class="filtro-item">
        <label>Estado:</label>
        <select v-model="filtros.estado" @change="emitirFiltros">
          <option value="">Todos los estados</option>
          <option value="pendiente">Pendiente</option>
          <option value="entregado">Entregado</option>
          <option value="revisado">Revisado</option>
        </select>
      </div>
      
      <div class="filtro-item">
        <label>Fecha:</label>
        <input type="date" v-model="filtros.fecha" @change="emitirFiltros">
      </div>
      
      <Button tipo="primario" @click="aplicarFiltros">
        Aplicar Filtros
      </Button>
      
      <Button tipo="cancelar" @click="limpiarFiltros">
        Limpiar
      </Button>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import Button from '@/components/common/Button.vue'

const emit = defineEmits(['filtrar', 'limpiar'])

const filtros = reactive({
  curso: '',
  estado: '',
  fecha: ''
})

const cursos = [
  { value: 'javascript', label: 'JavaScript Básico' },
  { value: 'python', label: 'Python Avanzado' },
  { value: 'java', label: 'Java Professional' },
  { value: 'cpp', label: 'C++ Intermedio' },
  { value: 'sql', label: 'SQL para BD' }
]

function emitirFiltros() {
  emit('filtrar', { ...filtros })
}

function aplicarFiltros() {
  emit('filtrar', { ...filtros })
}

function limpiarFiltros() {
  filtros.curso = ''
  filtros.estado = ''
  filtros.fecha = ''
  emit('limpiar')
}
</script>

<style scoped>
.filtros-tareas {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  align-items: flex-end;
}

.filtro-item {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 150px;
}

.filtro-item label {
  font-weight: 600;
  font-size: 0.9em;
  margin-bottom: 0;
}

.filtro-item select,
.filtro-item input {
  padding: 8px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

@media (max-width: 768px) {
  .filtros-tareas {
    flex-direction: column;
    align-items: stretch;
  }
  
  .filtro-item {
    width: 100%;
  }
}
</style>