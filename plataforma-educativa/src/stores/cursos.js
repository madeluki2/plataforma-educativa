import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCursosStore = defineStore('cursos', () => {
  // State
  const cursos = ref([
    {
      id: 'js-basico',
      codigo: 'JS',
      nombre: 'JavaScript Básico',
      descripcion: 'Aprende los fundamentos de JavaScript desde cero.',
      nivel: 'Principiante',
      duracion: '35 min',
      progreso: 34,
      tareas: 7,
      tiempoInvertido: '27 min',
      inicioClases: '2024-11-03',
      horario: 'Lunes y Miércoles 10:00-11:30'
    },
    {
      id: 'python-avanzado',
      codigo: 'Py',
      nombre: 'Python Avanzado',
      descripcion: 'Domina conceptos avanzados de Python y POO.',
      nivel: 'Avanzado',
      duracion: '45 min',
      progreso: 8,
      tareas: 2,
      tiempoInvertido: '11 min',
      inicioClases: '2024-10-30',
      horario: 'Martes y Jueves 14:00-15:30'
    },
    {
      id: 'cpp-intermedio',
      codigo: 'C++',
      nombre: 'C++ Intermedio',
      descripcion: 'Desarrolla aplicaciones con alto rendimiento en C++.',
      nivel: 'Intermedio',
      duracion: '40 min',
      progreso: 0,
      tareas: 0,
      tiempoInvertido: '0 min',
      inicioClases: '2024-11-01',
      horario: 'Miércoles y Viernes 16:00-17:30'
    },
    {
      id: 'java-professional',
      codigo: 'Jv',
      nombre: 'Java Professional',
      descripcion: 'Construye sistemas robustos y escalables con Java.',
      nivel: 'Principiante',
      duracion: '35 min',
      progreso: 0,
      tareas: 0,
      tiempoInvertido: '0 min',
      inicioClases: '2024-11-20',
      horario: 'Lunes y Jueves 09:00-10:30'
    },
    {
      id: 'sql-bd',
      codigo: 'SQL',
      nombre: 'SQL para BD',
      descripcion: 'Domina consultas y gestión de bases de datos.',
      nivel: 'Intermedio',
      duracion: '30 min',
      progreso: 0,
      tareas: 0,
      tiempoInvertido: '0 min',
      inicioClases: '2024-12-03',
      horario: 'Martes y Viernes 11:00-12:30'
    }
  ])

  const cursosInscritos = ref([])

  // Getters
  const todosCursos = computed(() => cursos.value)
  
  const cursosDisponibles = computed(() => 
    cursos.value.filter(c => !cursosInscritos.value.includes(c.id))
  )

  const misCursos = computed(() => 
    cursos.value.filter(c => cursosInscritos.value.includes(c.id))
  )

  const cursosEnProgreso = computed(() =>
    misCursos.value.filter(c => c.progreso > 0 && c.progreso < 100)
  )

  const cursosCompletados = computed(() =>
    misCursos.value.filter(c => c.progreso === 100)
  )

  // Actions
  function cargarCursosInscritos() {
    const guardados = localStorage.getItem('cursosInscritos')
    if (guardados) {
      cursosInscritos.value = JSON.parse(guardados)
    } else {
      // Cursos inscritos por defecto
      cursosInscritos.value = ['js-basico', 'python-avanzado', 'cpp-intermedio', 'sql-bd']
      guardarCursosInscritos()
    }
  }

  function guardarCursosInscritos() {
    localStorage.setItem('cursosInscritos', JSON.stringify(cursosInscritos.value))
  }

  function inscribirCurso(idCurso) {
    if (!cursosInscritos.value.includes(idCurso)) {
      cursosInscritos.value.push(idCurso)
      guardarCursosInscritos()
      return true
    }
    return false
  }

  function desinscribirCurso(idCurso) {
    const index = cursosInscritos.value.indexOf(idCurso)
    if (index !== -1) {
      cursosInscritos.value.splice(index, 1)
      guardarCursosInscritos()
      return true
    }
    return false
  }

  function obtenerCurso(idCurso) {
    return cursos.value.find(c => c.id === idCurso)
  }

  function actualizarProgreso(idCurso, progreso) {
    const curso = cursos.value.find(c => c.id === idCurso)
    if (curso) {
      curso.progreso = progreso
      guardarCursos()
      return true
    }
    return false
  }

  function actualizarTareas(idCurso, numeroTareas) {
    const curso = cursos.value.find(c => c.id === idCurso)
    if (curso) {
      curso.tareas = numeroTareas
      guardarCursos()
      return true
    }
    return false
  }

  function actualizarTiempo(idCurso, tiempo) {
    const curso = cursos.value.find(c => c.id === idCurso)
    if (curso) {
      curso.tiempoInvertido = tiempo
      guardarCursos()
      return true
    }
    return false
  }

  function guardarCursos() {
    localStorage.setItem('cursos', JSON.stringify(cursos.value))
  }

  function cargarCursos() {
    const guardados = localStorage.getItem('cursos')
    if (guardados) {
      cursos.value = JSON.parse(guardados)
    }
  }

  function estaInscrito(idCurso) {
    return cursosInscritos.value.includes(idCurso)
  }

  // Inicializar
  cargarCursos()
  cargarCursosInscritos()

  return {
    // State
    cursos,
    cursosInscritos,
    // Getters
    todosCursos,
    cursosDisponibles,
    misCursos,
    cursosEnProgreso,
    cursosCompletados,
    // Actions
    cargarCursosInscritos,
    inscribirCurso,
    desinscribirCurso,
    obtenerCurso,
    actualizarProgreso,
    actualizarTareas,
    actualizarTiempo,
    estaInscrito
  }
})