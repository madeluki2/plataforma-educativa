/**
 * Utilidades para manejo de localStorage
 */

export const storage = {
  /**
   * Guardar datos en localStorage
   * @param {string} key - Clave
   * @param {any} data - Datos a guardar (se serializan automáticamente)
   */
  guardar(key, data) {
    try {
      const serialized = JSON.stringify(data)
      localStorage.setItem(key, serialized)
      return true
    } catch (error) {
      console.error(`Error al guardar ${key}:`, error)
      return false
    }
  },

  /**
   * Obtener datos de localStorage
   * @param {string} key - Clave
   * @param {any} defaultValue - Valor por defecto si no existe
   * @returns {any} - Datos deserializados
   */
  obtener(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key)
      if (item === null) return defaultValue
      return JSON.parse(item)
    } catch (error) {
      console.error(`Error al obtener ${key}:`, error)
      return defaultValue
    }
  },

  /**
   * Eliminar un item de localStorage
   * @param {string} key - Clave
   */
  eliminar(key) {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error al eliminar ${key}:`, error)
      return false
    }
  },

  /**
   * Limpiar todo localStorage
   */
  limpiar() {
    try {
      localStorage.clear()
      return true
    } catch (error) {
      console.error('Error al limpiar localStorage:', error)
      return false
    }
  },

  /**
   * Verificar si existe una clave
   * @param {string} key - Clave
   * @returns {boolean}
   */
  existe(key) {
    return localStorage.getItem(key) !== null
  }
}