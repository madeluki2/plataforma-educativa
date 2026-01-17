<template>
  <MainLayout>
    <Header titulo="Calificaciones" />

    <Card 
      v-for="curso in cursos" 
      :key="curso.id"
      class="curso-item"
      @click="toggleDetalle(curso.id)"
    >
      <h4>
        {{ curso.nombre }} 
        <span style="float:right; color: var(--color-primario);">
          {{ curso.promedio }}
        </span>
      </h4>
      
      <div 
        v-show="detalleVisible[curso.id]"
        class="calificaciones-detalle subcard"
      >
        <ul>
          <li 
            v-for="(cal, index) in curso.calificaciones" 
            :key="index"
          >
            <strong>{{ cal.periodo }} - {{ cal.tipo }}:</strong> {{ cal.nota }}
          </li>
        </ul>
      </div>
    </Card>
  </MainLayout>
</template>

<script setup>
import { ref, reactive } from 'vue'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'

const detalleVisible = reactive({})

const cursos = ref([
  {
    id: 'js',
    nombre: 'JavaScript Básico',
    promedio: '9.2',
    calificaciones: [
      { periodo: 'P1', tipo: 'Actuación', nota: '9.0' },
      { periodo: 'P1', tipo: 'Producción', nota: '9.3' },
      { periodo: 'P2', tipo: 'Evaluación Final', nota: '9.2' }
    ]
  },
  {
    id: 'py',
    nombre: 'Python Avanzado',
    promedio: '8.5',
    calificaciones: [
      { periodo: 'P1', tipo: 'Actuación', nota: '8.4' },
      { periodo: 'P1', tipo: 'Producción', nota: '8.6' },
      { periodo: 'P2', tipo: 'Evaluación Final', nota: '8.5' }
    ]
  }
])

function toggleDetalle(id) {
  detalleVisible[id] = !detalleVisible[id]
}
</script>

<style scoped>
.curso-item {
  cursor: pointer;
  transition: var(--transition);
}

.curso-item:hover {
  background: #f8f9fa;
}

.calificaciones-detalle {
  margin-top: 15px;
  padding: 15px;
  background: #f0f8ff;
  border-radius: 6px;
}

.calificaciones-detalle ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.calificaciones-detalle li {
  padding: 8px 0;
  border-bottom: 1px solid #e0e0e0;
}

.calificaciones-detalle li:last-child {
  border-bottom: none;
}
</style>