/**
 * Utilidades para descargas de archivos
 */

export const downloads = {
  /**
   * Descargar archivo
   * @param {string} contenido - Contenido del archivo
   * @param {string} nombreArchivo - Nombre del archivo
   * @param {string} tipoMIME - Tipo MIME del archivo
   */
  descargarArchivo(contenido, nombreArchivo, tipoMIME) {
    const blob = new Blob([contenido], { type: tipoMIME })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = nombreArchivo
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  },

  /**
   * Exportar a JSON
   * @param {any} datos - Datos a exportar
   * @param {string} nombreArchivo - Nombre del archivo
   */
  exportarJSON(datos, nombreArchivo = 'datos.json') {
    const json = JSON.stringify(datos, null, 2)
    this.descargarArchivo(json, nombreArchivo, 'application/json')
  },

  /**
   * Exportar a XML
   * @param {string} xml - Contenido XML
   * @param {string} nombreArchivo - Nombre del archivo
   */
  exportarXML(xml, nombreArchivo = 'datos.xml') {
    this.descargarArchivo(xml, nombreArchivo, 'application/xml')
  },

  /**
   * Leer archivo como texto
   * @param {File} archivo
   * @returns {Promise<string>}
   */
  leerArchivoTexto(archivo) {
    return new Promise((resolve, reject) => {
      const lector = new FileReader()
      lector.onload = (e) => resolve(e.target.result)
      lector.onerror = (e) => reject(e)
      lector.readAsText(archivo)
    })
  },

  /**
   * Copiar texto al portapapeles
   * @param {string} texto
   * @returns {Promise<boolean>}
   */
  async copiarAlPortapapeles(texto) {
    try {
      await navigator.clipboard.writeText(texto)
      return true
    } catch (error) {
      console.error('Error al copiar:', error)
      return false
    }
  }
}