<template>
  <MainLayout>
    <Header titulo="Mis Cursos" />

    <div class="grid-cursos">
      <!-- Cursos inscritos -->
      <div 
        v-for="curso in cursosStore.misCursos" 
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

      <!-- Curso recomendado Java Professional -->
      <div 
        v-if="!cursosStore.estaInscrito('java-professional')"
        class="curso-card curso-recomendado"
      >
        <div class="curso-logo">Jv</div>
        <div class="curso-info">
          <h4>Java Professional</h4>
          <div class="progreso">
            <div class="progreso-barra" style="width: 0%"></div>
          </div>
          <div class="curso-detalles">
            0% completado • 0 tareas • 0 min
          </div>
          <div class="curso-extra-info">
            <p><strong>Nivel:</strong> Principiante</p>
            <p><strong>Duración estimada:</strong> 35 min</p>
          </div>
          <div class="estado-inscripcion">
            <button 
              v-if="!inscrito"
              class="inscribirse-btn" 
              @click="mostrarModalInscripcion = true"
            >
              Inscribirse
            </button>
            <span v-else class="texto-inscrito">Inscrito ✓</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de confirmación de inscripción -->
    <Modal 
      v-model="mostrarModalInscripcion" 
      titulo=""
      grande
    >
      <div class="confirmacion-inscripcion">
        <div class="icono-confirmacion">✅</div>
        <h3>¡Inscripción Exitosa!</h3>
        <p>Te has inscrito correctamente en el curso:</p>
        <p class="curso-nombre"><strong>Java Professional</strong></p>
        <div class="detalles-curso">
          <p><strong>Nivel:</strong> Principiante</p>
          <p><strong>Duración:</strong> 35 minutos</p>
          <p><strong>Acceso:</strong> Inmediato</p>
        </div>
        <Button 
          tipo="primario" 
          class="boton-primario"
          @click="irAlCurso"
        >
          Ir al Curso
        </Button>

        &nbsp;

        <Button 
          tipo="cancelar" 
          class="boton-secundario"
          @click="seguirExplorando"
        >
          Seguir Explorando
        </Button>
      </div>
    </Modal>
  </MainLayout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useCursosStore } from '@/stores/cursos'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Modal from '@/components/common/Modal.vue'
import Button from '@/components/common/Button.vue'

const cursosStore = useCursosStore()

const mostrarModalInscripcion = ref(false)
const inscrito = ref(false)

function irAlCurso() {
  inscrito.value = true
  cursosStore.inscribirCurso('java-professional')
  mostrarModalInscripcion.value = false
  alert('Redirigiendo al curso Java Professional...')
}

function seguirExplorando() {
  inscrito.value = true
  cursosStore.inscribirCurso('java-professional')
  mostrarModalInscripcion.value = false
}
</script>