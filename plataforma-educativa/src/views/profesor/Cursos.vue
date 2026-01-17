<template>
  <MainLayout>
    <Header titulo="Cursos Asignados" />

    <div class="grid-cursos">
      <div 
        v-for="curso in cursosAsignados" 
        :key="curso.id"
        class="curso-card"
      >
        <div class="curso-logo">{{ curso.codigo }}</div>
        <div class="curso-info">
          <h4>{{ curso.nombre }}</h4>
          <div class="progreso">
            <div 
              class="progreso-barra" 
              :style="{ width: `${curso.progreso}%` }"
            ></div>
          </div>
          <div class="curso-detalles">
            {{ curso.progreso }}% completado • 
            {{ curso.tareas }} tareas • 
            {{ curso.tiempoInvertido }}
          </div>
        </div>
      </div>
    </div>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'

const cursosAsignados = ref([
  {
    id: 'js',
    codigo: 'JS',
    nombre: 'JavaScript Básico',
    progreso: 34,
    tareas: 7,
    tiempoInvertido: '27 min'
  },
  {
    id: 'py',
    codigo: 'Py',
    nombre: 'Python Avanzado',
    progreso: 8,
    tareas: 2,
    tiempoInvertido: '11 min'
  },
  {
    id: 'cpp',
    codigo: 'C++',
    nombre: 'C++ Intermedio',
    progreso: 0,
    tareas: 0,
    tiempoInvertido: '0 min'
  },
  {
    id: 'sql',
    codigo: 'SQL',
    nombre: 'SQL para BD',
    progreso: 0,
    tareas: 0,
    tiempoInvertido: '0 min'
  }
])
</script>