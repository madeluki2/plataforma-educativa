import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTareasStore = defineStore('tareas', () => {
  // State
  const tareasProfesor = ref([])
  const tareasEstudiante = ref([])
  const tareasEstado = ref({})

  // Tareas de ejemplo iniciales
  const tareasIniciales = [
    {
      id: 'tarea_prof_001',
      titulo: 'Proyecto Final - Calculadora Interactiva',
      curso: 'JavaScript Básico',
      descripcion: 'Crear una calculadora interactiva con JavaScript que realice operaciones básicas.',
      fechaLimite: '2025-02-10',
      puntos: 100,
      entregas: 15,
      instrucciones: `1. Implementar operaciones básicas (+, -, *, /)
2. Validar entrada del usuario
3. Manejar errores de división por cero
4. Interfaz responsive`,
      criterios: `- Funcionalidad: 40 puntos
- Código limpio: 30 puntos
- Interfaz de usuario: 20 puntos
- Documentación: 10 puntos`,
      estado: 'activa'
    },
    {
      id: 'tarea_prof_002',
      titulo: 'Sistema POO - Gestión de Vehículos',
      curso: 'Python Avanzado',
      descripcion: 'Implementar un sistema de gestión de vehículos usando Programación Orientada a Objetos.',
      fechaLimite: '2025-02-15',
      puntos: 100,
      entregas: 12,
      instrucciones: `Crear las clases:
- Vehiculo (clase base)
- Automovil (hereda de Vehículo)
- Motocicleta (hereda de Vehículo)

Implementar métodos específicos para cada tipo.`,
      criterios: `- Herencia correcta: 30 puntos
- Polimorfismo: 25 puntos
- Encapsulamiento: 20 puntos
- Métodos adicionales: 25 puntos`,
      estado: 'activa'
    }
  ]

  // Getters
  const tareasActivas = computed(() => 
    tareasProfesor.value.filter(t => t.estado === 'activa')
  )

  const tareasPendientes = computed(() =>
    tareasEstudiante.value.filter(t => t.estado === 'pendiente')
  )

  const tareasEntregadas = computed(() =>
    tareasEstudiante.value.filter(t => t.estado === 'entregado')
  )

  const tareasRevisadas = computed(() =>
    tareasEstudiante.value.filter(t => t.estado === 'revisado')
  )

  // Actions - Profesor
  function cargarTareasProfesor() {
    const guardadas = localStorage.getItem('tareasProfesor')
    if (guardadas) {
      tareasProfesor.value = JSON.parse(guardadas)
    } else {
      tareasProfesor.value = [...tareasIniciales]
      guardarTareasProfesor()
    }
  }

  function guardarTareasProfesor() {
    localStorage.setItem('tareasProfesor', JSON.stringify(tareasProfesor.value))
  }

  function crearTarea(tarea) {
    const nuevaTarea = {
      id: 'tarea_prof_' + Date.now(),
      ...tarea,
      entregas: 0,
      estado: 'activa',
      fechaCreacion: new Date().toISOString()
    }
    tareasProfesor.value.push(nuevaTarea)
    guardarTareasProfesor()
    return nuevaTarea
  }

  function editarTarea(id, datos) {
    const index = tareasProfesor.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tareasProfesor.value[index] = {
        ...tareasProfesor.value[index],
        ...datos
      }
      guardarTareasProfesor()
      return true
    }
    return false
  }

  function eliminarTarea(id) {
    const index = tareasProfesor.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tareasProfesor.value.splice(index, 1)
      guardarTareasProfesor()
      return true
    }
    return false
  }

  function duplicarTarea(id) {
    const tarea = tareasProfesor.value.find(t => t.id === id)
    if (tarea) {
      const nuevaTarea = {
        ...tarea,
        id: 'tarea_prof_' + Date.now(),
        titulo: tarea.titulo + ' (Copia)',
        entregas: 0
      }
      tareasProfesor.value.push(nuevaTarea)
      guardarTareasProfesor()
      return nuevaTarea
    }
    return null
  }

  // Actions - Estudiante
  function cargarTareasEstudiante() {
    const guardadas = localStorage.getItem('tareasEstudiantes')
    if (guardadas) {
      tareasEstudiante.value = JSON.parse(guardadas)
    }
  }

  function guardarTareasEstudiante() {
    localStorage.setItem('tareasEstudiantes', JSON.stringify(tareasEstudiante.value))
  }

  function entregarTarea(idTarea, datos) {
    const entrega = {
      id: 'entrega_' + Date.now(),
      tareaId: idTarea,
      estudiante: datos.estudiante,
      curso: datos.curso,
      tarea: datos.tarea,
      fechaEntrega: new Date().toISOString(),
      estado: 'entregado',
      puntaje: null,
      archivo: datos.archivo,
      descripcion: datos.descripcion,
      comentarioProfesor: '',
      fechaRevisado: null
    }
    
    tareasEstudiante.value.push(entrega)
    guardarTareasEstudiante()
    
    // Actualizar estado en tareasEstado
    const estados = JSON.parse(localStorage.getItem('tareasEstado') || '{}')
    estados[idTarea] = 'entregada'
    localStorage.setItem('tareasEstado', JSON.stringify(estados))
    
    return entrega
  }

  function calificarTarea(id, puntaje, comentario) {
    const index = tareasEstudiante.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tareasEstudiante.value[index].puntaje = puntaje
      tareasEstudiante.value[index].comentarioProfesor = comentario
      tareasEstudiante.value[index].estado = 'revisado'
      tareasEstudiante.value[index].fechaRevisado = new Date().toISOString()
      guardarTareasEstudiante()
      return true
    }
    return false
  }

  // Estado de tareas (para estudiantes)
  function cargarEstadoTareas() {
    const guardado = localStorage.getItem('tareasEstado')
    if (guardado) {
      tareasEstado.value = JSON.parse(guardado)
    }
  }

  function actualizarEstadoTarea(idTarea, estado) {
    tareasEstado.value[idTarea] = estado
    localStorage.setItem('tareasEstado', JSON.stringify(tareasEstado.value))
  }

  function obtenerEstadoTarea(idTarea) {
    return tareasEstado.value[idTarea] || null
  }

  // Inicializar
  cargarTareasProfesor()
  cargarTareasEstudiante()
  cargarEstadoTareas()

  return {
    // State
    tareasProfesor,
    tareasEstudiante,
    tareasEstado,
    // Getters
    tareasActivas,
    tareasPendientes,
    tareasEntregadas,
    tareasRevisadas,
    // Actions Profesor
    cargarTareasProfesor,
    crearTarea,
    editarTarea,
    eliminarTarea,
    duplicarTarea,
    // Actions Estudiante
    cargarTareasEstudiante,
    entregarTarea,
    calificarTarea,
    // Estado
    cargarEstadoTareas,
    actualizarEstadoTarea,
    obtenerEstadoTarea
  }
})