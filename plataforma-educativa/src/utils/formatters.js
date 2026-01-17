/**
 * Utilidades de formateo
 */

export const formatters = {
  /**
   * Formatear fecha en español
   * @param {string} fechaISO - Fecha en formato ISO
   * @returns {string} - Fecha formateada
   */
  formatearFecha(fechaISO) {
    if (!fechaISO) return '—'
    try {
      const fecha = new Date(fechaISO + 'T00:00:00')
      return fecha.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch {
      return fechaISO
    }
  },

  /**
   * Formatear fecha corta
   * @param {string} fechaISO
   * @returns {string}
   */
  formatearFechaCorta(fechaISO) {
    if (!fechaISO) return '—'
    try {
      const fecha = new Date(fechaISO + 'T00:00:00')
      return fecha.toLocaleDateString('es-ES')
    } catch {
      return fechaISO
    }
  },

  /**
   * Formatear fecha y hora
   * @param {string} fechaISO
   * @returns {string}
   */
  formatearFechaHora(fechaISO) {
    if (!fechaISO) return '—'
    try {
      const fecha = new Date(fechaISO)
      return fecha.toLocaleString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return fechaISO
    }
  },

  /**
   * Capitalizar primera letra
   * @param {string} texto
   * @returns {string}
   */
  capitalizar(texto) {
    if (!texto) return ''
    return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase()
  },

  /**
   * Escapar caracteres especiales XML
   * @param {string} texto
   * @returns {string}
   */
  escaparXML(texto) {
    if (!texto) return ''
    return String(texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
  },

  /**
   * Formatear puntaje
   * @param {number} puntaje
   * @param {number} puntajeMaximo
   * @returns {string}
   */
  formatearPuntaje(puntaje, puntajeMaximo = 100) {
    if (puntaje === null || puntaje === undefined) return '—'
    return `${puntaje}/${puntajeMaximo}`
  },

  /**
   * Obtener iniciales de nombre
   * @param {string} nombre
   * @returns {string}
   */
  obtenerIniciales(nombre) {
    if (!nombre) return '?'
    const palabras = nombre.trim().split(' ')
    if (palabras.length === 1) {
      return palabras[0].substring(0, 2).toUpperCase()
    }
    return (palabras[0][0] + palabras[palabras.length - 1][0]).toUpperCase()
  }
}