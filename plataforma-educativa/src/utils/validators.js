/**
 * Utilidades de validación
 */

export const validators = {
  /**
   * Validar email
   * @param {string} email
   * @returns {boolean}
   */
  validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  },

  /**
   * Validar contraseña (mínimo 10 caracteres)
   * @param {string} password
   * @returns {object} { valida: boolean, mensaje: string }
   */
  validarPassword(password) {
    if (!password) {
      return { valida: false, mensaje: 'La contraseña es obligatoria' }
    }
    
    if (password.length < 10) {
      return { valida: false, mensaje: 'La contraseña debe tener al menos 10 caracteres' }
    }

    return { valida: true, mensaje: 'Contraseña válida' }
  },

  /**
   * Calcular seguridad de contraseña
   * @param {string} password
   * @returns {object} { puntuacion: number, nivel: string, color: string }
   */
  calcularSeguridadPassword(password) {
    let puntuacion = 0
    let nivel = ''
    let color = ''

    // Longitud mínima (obligatoria)
    if (password.length >= 10) puntuacion += 25

    // Mayúsculas y minúsculas (opcional)
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) puntuacion += 25

    // Números (opcional)
    if (/\d/.test(password)) puntuacion += 25

    // Símbolos (opcional)
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) puntuacion += 25

    // Determinar nivel
    if (puntuacion >= 90) {
      nivel = 'Muy segura ✓'
      color = '#4CAF50'
    } else if (puntuacion >= 70) {
      nivel = 'Segura ✓'
      color = '#8BC34A'
    } else if (puntuacion >= 50) {
      nivel = 'Moderada'
      color = '#FFC107'
    } else if (puntuacion >= 25) {
      nivel = 'Débil'
      color = '#FF9800'
    } else {
      nivel = 'Muy débil (mínimo 10 caracteres)'
      color = '#F44336'
    }

    return { puntuacion, nivel, color }
  },

  /**
   * Validar nombre (solo letras y espacios)
   * @param {string} nombre
   * @returns {object} { valido: boolean, mensaje: string }
   */
  validarNombre(nombre) {
    if (!nombre) {
      return { valido: false, mensaje: 'El nombre es obligatorio' }
    }

    const regex = /^[A-Za-zÁáÉéÍíÓóÚúÑñ\s]+$/
    if (!regex.test(nombre)) {
      return { valido: false, mensaje: 'El nombre solo puede contener letras y espacios' }
    }

    if (nombre.length > 80) {
      return { valido: false, mensaje: 'El nombre no puede exceder 80 caracteres' }
    }

    return { valido: true, mensaje: 'Nombre válido' }
  },

  /**
   * Validar puntaje (0-100)
   * @param {number} puntaje
   * @returns {boolean}
   */
  validarPuntaje(puntaje) {
    const num = parseInt(puntaje)
    return !isNaN(num) && num >= 0 && num <= 100
  },

  /**
   * Validar fecha límite (debe ser futura)
   * @param {string} fecha - Formato YYYY-MM-DD
   * @returns {boolean}
   */
  validarFechaLimite(fecha) {
    if (!fecha) return false
    const fechaLimite = new Date(fecha)
    const hoy = new Date()
    hoy.setHours(0, 0, 0, 0)
    return fechaLimite >= hoy
  },

  /**
   * Validar extensión de archivo
   * @param {string} nombreArchivo
   * @param {Array} extensionesPermitidas
   * @returns {boolean}
   */
  validarExtensionArchivo(nombreArchivo, extensionesPermitidas = []) {
    const extension = nombreArchivo.split('.').pop().toLowerCase()
    return extensionesPermitidas.includes(extension)
  }
}