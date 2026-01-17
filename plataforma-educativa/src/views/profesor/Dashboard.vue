<template>
  <MainLayout>
    <Header titulo="Panel del Profesor" />

    <Card titulo="Mis Cursos Asignados">
      <ul>
        <li>JavaScript Básico – Grupo A</li>
        <li>Python Avanzado – Grupo B</li>
      </ul>
    </Card>

    <Card titulo="Tareas por Revisar">
      <ul>
        <li>Proyecto final de JavaScript – 12 entregas pendientes</li>
        <li>Ejercicio de clases en Python – 8 entregas pendientes</li>
      </ul>
      <div style="margin-top: 15px;">
        <Button tipo="primario" @click="irARevisarTareas">
          🔍 Ir a Revisar Tareas
        </Button>
      </div>
    </Card>

    <Card titulo="Calificaciones por Asignar">
      <ul>
        <li>JavaScript Básico: 5 tareas sin nota</li>
        <li>Python Avanzado: 3 tareas sin nota</li>
      </ul>
    </Card>

    <Card titulo="Mi Perfil">
      <p><strong>Nombre:</strong> {{ authStore.userName }}</p>
      <p><strong>Correo:</strong> {{ authStore.userEmail }}</p>
      <p><strong>Rol:</strong> {{ authStore.userRole }}</p>
    </Card>
  </MainLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'

const router = useRouter()
const authStore = useAuthStore()

function irARevisarTareas() {
  router.push('/profesor/tareas/revisar')
}
</script>