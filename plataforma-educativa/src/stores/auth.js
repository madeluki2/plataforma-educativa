import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const isAuthenticated = ref(false)

  // Getters
  const currentUser = computed(() => user.value)
  const userRole = computed(() => user.value?.rol || null)
  const userName = computed(() => user.value?.nombre || '')
  const userEmail = computed(() => user.value?.correo || '')

  // Actions
  function login(credentials) {
    const { usuario, clave, rol } = credentials

    // Obtener usuarios registrados
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]')
    
    // Buscar usuario
    const usuarioEncontrado = usuarios.find(u => 
      (u.usuario === usuario || u.correo === usuario) && 
      u.clave === clave &&
      u.rol === rol
    )

    if (usuarioEncontrado) {
      // Guardar sesión
      user.value = {
        nombre: usuarioEncontrado.nombre,
        correo: usuarioEncontrado.correo,
        usuario: usuarioEncontrado.usuario,
        rol: usuarioEncontrado.rol
      }
      isAuthenticated.value = true

      // Persistir en localStorage
      localStorage.setItem('usuarioLogueado', 'true')
      localStorage.setItem('nombre', usuarioEncontrado.nombre)
      localStorage.setItem('correo', usuarioEncontrado.correo)
      localStorage.setItem('rol', usuarioEncontrado.rol)

      return { success: true, user: user.value }
    }

    return { success: false, error: 'Credenciales inválidas' }
  }

  function register(userData) {
    const { nombre, correo, usuario, clave, rol } = userData

    // Obtener usuarios existentes
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]')

    // Verificar si ya existe
    const existe = usuarios.find(u => u.usuario === usuario || u.correo === correo)
    if (existe) {
      return { success: false, error: 'El usuario o correo ya está registrado' }
    }

    // Crear nuevo usuario
    const nuevoUsuario = {
      nombre,
      correo,
      usuario,
      clave,
      rol,
      fechaRegistro: new Date().toISOString()
    }

    usuarios.push(nuevoUsuario)
    localStorage.setItem('usuarios', JSON.stringify(usuarios))

    // Iniciar sesión automáticamente
    user.value = {
      nombre,
      correo,
      usuario,
      rol
    }
    isAuthenticated.value = true

    // Persistir sesión
    localStorage.setItem('usuarioLogueado', 'true')
    localStorage.setItem('nombre', nombre)
    localStorage.setItem('correo', correo)
    localStorage.setItem('rol', rol)

    return { success: true, user: user.value }
  }

  function logout() {
    user.value = null
    isAuthenticated.value = false

    // Limpiar localStorage
    localStorage.removeItem('usuarioLogueado')
    localStorage.removeItem('nombre')
    localStorage.removeItem('correo')
    localStorage.removeItem('rol')
  }

  function checkAuth() {
    const usuarioLogueado = localStorage.getItem('usuarioLogueado')
    
    if (usuarioLogueado === 'true') {
      user.value = {
        nombre: localStorage.getItem('nombre'),
        correo: localStorage.getItem('correo'),
        rol: localStorage.getItem('rol')
      }
      isAuthenticated.value = true
      return true
    }
    
    return false
  }

  // Inicializar al cargar
  checkAuth()

  return {
    // State
    user,
    isAuthenticated,
    // Getters
    currentUser,
    userRole,
    userName,
    userEmail,
    // Actions
    login,
    register,
    logout,
    checkAuth
  }
})