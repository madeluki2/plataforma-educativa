import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUsuariosStore = defineStore('usuarios', () => {
  // State
  const usuarios = ref([])

  // Getters
  const totalUsuarios = computed(() => usuarios.value.length)
  
  const estudiantes = computed(() => 
    usuarios.value.filter(u => u.rol === 'estudiante')
  )
  
  const profesores = computed(() => 
    usuarios.value.filter(u => u.rol === 'profesor')
  )

  const totalEstudiantes = computed(() => estudiantes.value.length)
  const totalProfesores = computed(() => profesores.value.length)

  // Actions
  function cargarUsuarios() {
    const guardados = localStorage.getItem('usuarios')
    if (guardados) {
      usuarios.value = JSON.parse(guardados)
    } else {
      // Usuarios de ejemplo iniciales
      usuarios.value = []
      guardarUsuarios()
    }
  }

  function guardarUsuarios() {
    localStorage.setItem('usuarios', JSON.stringify(usuarios.value))
  }

  function obtenerUsuarios() {
    return usuarios.value
  }

  function obtenerUsuarioPorEmail(correo) {
    return usuarios.value.find(u => u.correo === correo)
  }

  function obtenerUsuarioPorUsername(usuario) {
    return usuarios.value.find(u => u.usuario === usuario)
  }

  function agregarUsuario(nuevoUsuario) {
    usuarios.value.push(nuevoUsuario)
    guardarUsuarios()
  }

  function actualizarUsuario(correo, datos) {
    const index = usuarios.value.findIndex(u => u.correo === correo)
    if (index !== -1) {
      usuarios.value[index] = {
        ...usuarios.value[index],
        ...datos
      }
      guardarUsuarios()
      return true
    }
    return false
  }

  function eliminarUsuario(correo) {
    const index = usuarios.value.findIndex(u => u.correo === correo)
    if (index !== -1) {
      usuarios.value.splice(index, 1)
      guardarUsuarios()
      return true
    }
    return false
  }

  // Exportar usuarios (para gestión de datos)
  function exportarUsuariosJSON() {
    const usuariosSinClave = usuarios.value.map(u => ({
      nombre: u.nombre,
      correo: u.correo,
      usuario: u.usuario,
      rol: u.rol,
      fechaRegistro: u.fechaRegistro
    }))
    return JSON.stringify(usuariosSinClave, null, 2)
  }

  function exportarUsuariosXML() {
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    xml += '<usuarios>\n'
    
    usuarios.value.forEach(usuario => {
      xml += '  <usuario>\n'
      xml += `    <nombre>${escaparXML(usuario.nombre)}</nombre>\n`
      xml += `    <correo>${escaparXML(usuario.correo)}</correo>\n`
      xml += `    <usuario>${escaparXML(usuario.usuario)}</usuario>\n`
      xml += `    <rol>${escaparXML(usuario.rol)}</rol>\n`
      xml += `    <fechaRegistro>${escaparXML(usuario.fechaRegistro)}</fechaRegistro>\n`
      xml += '  </usuario>\n'
    })
    
    xml += '</usuarios>'
    return xml
  }

  // Función auxiliar para escapar caracteres especiales XML
  function escaparXML(texto) {
    if (!texto) return ''
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
  }

  // Inicializar
  cargarUsuarios()

  return {
    // State
    usuarios,
    // Getters
    totalUsuarios,
    estudiantes,
    profesores,
    totalEstudiantes,
    totalProfesores,
    // Actions
    cargarUsuarios,
    obtenerUsuarios,
    obtenerUsuarioPorEmail,
    obtenerUsuarioPorUsername,
    agregarUsuario,
    actualizarUsuario,
    eliminarUsuario,
    exportarUsuariosJSON,
    exportarUsuariosXML
  }
})