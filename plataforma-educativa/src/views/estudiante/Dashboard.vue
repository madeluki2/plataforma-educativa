<template>
  <MainLayout>
    <Header titulo="Panel del Estudiante" />

    <Card titulo="Mis Cursos">
      <ul>
        <li>JavaScript Básico – Lunes y Miércoles 10:00–11:30</li>
        <li>Python Avanzado – Martes y Jueves 14:00–15:30</li>
      </ul>
    </Card>

    <Card titulo="Tareas Pendientes">
      <ul>
        <li>Proyecto final de JavaScript – Entrega: 30 de octubre</li>
        <li>Ejercicio de clases en Python – Entrega: 2 de noviembre</li>
      </ul>
    </Card>

    <Card titulo="Calificaciones">
      <ul>
        <li>JavaScript Básico: 9.2</li>
        <li>Python Avanzado: 8.5</li>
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
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'

const authStore = useAuthStore()
</script>