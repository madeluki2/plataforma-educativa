import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

// Importar vistas
// Auth
import Login from '@/views/auth/Login.vue'
import Registro from '@/views/auth/Registro.vue'

// Estudiante
import DashboardEstudiante from '@/views/estudiante/Dashboard.vue'
import CursosEstudiante from '@/views/estudiante/Cursos.vue'
import TareasEstudiante from '@/views/estudiante/Tareas.vue'
import RealizarTareaJS from '@/views/estudiante/RealizarTareaJS.vue'
import RealizarTareaPython from '@/views/estudiante/RealizarTareaPython.vue'
import CalificacionesEstudiante from '@/views/estudiante/Calificaciones.vue'
import PerfilEstudiante from '@/views/estudiante/Perfil.vue'

// Profesor
import DashboardProfesor from '@/views/profesor/Dashboard.vue'
import CursosProfesor from '@/views/profesor/Cursos.vue'
import TareasProfesor from '@/views/profesor/Tareas.vue'
import EditarTareas from '@/views/profesor/EditarTareas.vue'
import RevisarTareas from '@/views/profesor/RevisarTareas.vue'
import GestionDatos from '@/views/profesor/GestionDatos.vue'
import CalificacionesProfesor from '@/views/profesor/Calificaciones.vue'
import PerfilProfesor from '@/views/profesor/Perfil.vue'

// Público
import Index from '@/views/public/Index.vue'

const routes = [
  // Rutas públicas
  {
    path: '/',
    name: 'Index',
    component: Index,
    meta: { requiresAuth: false, title: 'Inicio' }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false, title: 'Iniciar Sesión' }
  },
  {
    path: '/registro',
    name: 'Registro',
    component: Registro,
    meta: { requiresAuth: false, title: 'Registrarse' }
  },

  // Rutas de estudiante
  {
    path: '/estudiante',
    meta: { requiresAuth: true, requiresRole: 'estudiante' },
    children: [
      {
        path: '',
        redirect: '/estudiante/dashboard'
      },
      {
        path: 'dashboard',
        name: 'DashboardEstudiante',
        component: DashboardEstudiante,
        meta: { title: 'Panel del Estudiante' }
      },
      {
        path: 'cursos',
        name: 'CursosEstudiante',
        component: CursosEstudiante,
        meta: { title: 'Mis Cursos' }
      },
      {
        path: 'tareas',
        name: 'TareasEstudiante',
        component: TareasEstudiante,
        meta: { title: 'Tareas' }
      },
      {
        path: 'tareas/realizar-js',
        name: 'RealizarTareaJS',
        component: RealizarTareaJS,
        meta: { title: 'Realizar Tarea - JavaScript' }
      },
      {
        path: 'tareas/realizar-python',
        name: 'RealizarTareaPython',
        component: RealizarTareaPython,
        meta: { title: 'Realizar Tarea - Python' }
      },
      {
        path: 'calificaciones',
        name: 'CalificacionesEstudiante',
        component: CalificacionesEstudiante,
        meta: { title: 'Calificaciones' }
      },
      {
        path: 'perfil',
        name: 'PerfilEstudiante',
        component: PerfilEstudiante,
        meta: { title: 'Mi Perfil' }
      }
    ]
  },

  // Rutas de profesor
  {
    path: '/profesor',
    meta: { requiresAuth: true, requiresRole: 'profesor' },
    children: [
      {
        path: '',
        redirect: '/profesor/dashboard'
      },
      {
        path: 'dashboard',
        name: 'DashboardProfesor',
        component: DashboardProfesor,
        meta: { title: 'Panel del Profesor' }
      },
      {
        path: 'cursos',
        name: 'CursosProfesor',
        component: CursosProfesor,
        meta: { title: 'Cursos Asignados' }
      },
      {
        path: 'tareas',
        name: 'TareasProfesor',
        component: TareasProfesor,
        meta: { title: 'Gestionar Tareas' }
      },
      {
        path: 'tareas/editar',
        name: 'EditarTareas',
        component: EditarTareas,
        meta: { title: 'Editar Tareas' }
      },
      {
        path: 'tareas/revisar',
        name: 'RevisarTareas',
        component: RevisarTareas,
        meta: { title: 'Revisar Tareas' }
      },
      {
        path: 'gestion-datos',
        name: 'GestionDatos',
        component: GestionDatos,
        meta: { title: 'Gestión de Datos' }
      },
      {
        path: 'calificaciones',
        name: 'CalificacionesProfesor',
        component: CalificacionesProfesor,
        meta: { title: 'Calificaciones' }
      },
      {
        path: 'perfil',
        name: 'PerfilProfesor',
        component: PerfilProfesor,
        meta: { title: 'Mi Perfil' }
      }
    ]
  },

  // Ruta 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard de navegación global
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Actualizar título de la página
  document.title = to.meta.title 
    ? `${to.meta.title} - Plataforma Educativa` 
    : 'Plataforma Educativa'

  // Verificar autenticación
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // No autenticado, redirigir a login
      next({ 
        name: 'Login',
        query: { redirect: to.fullPath }
      })
      return
    }

    // Verificar rol si es requerido
    if (to.meta.requiresRole && authStore.userRole !== to.meta.requiresRole) {
      // Rol incorrecto, redirigir al dashboard correspondiente
      const dashboardRoute = authStore.userRole === 'estudiante' 
        ? '/estudiante/dashboard' 
        : '/profesor/dashboard'
      next(dashboardRoute)
      return
    }
  } else {
    // Ruta pública - si ya está autenticado, redirigir a su dashboard
    if (authStore.isAuthenticated && (to.name === 'Login' || to.name === 'Registro')) {
      const dashboardRoute = authStore.userRole === 'estudiante' 
        ? '/estudiante/dashboard' 
        : '/profesor/dashboard'
      next(dashboardRoute)
      return
    }
  }

  next()
})

export default router