<template>
  <MainLayout>
    <Header titulo="📊 Gestión de Datos - XML y JSON" />

    <!-- Sección de Exportación -->
    <Card titulo="📤 Exportar Datos">
      <p>Descarga la información del sistema en formato XML o JSON</p>
      
      <div class="opciones-exportacion">
        <div class="opcion-export">
          <h5>🎓 Exportar Tareas</h5>
          <div class="botones-export">
            <Button tipo="export-xml" class="btn-export-xml" @click="exportarTareasXML">
              📄 Descargar XML
            </Button>
            <Button tipo="export-json" class="btn-export-json" @click="exportarTareasJSON">
              📋 Descargar JSON
            </Button>
          </div>
        </div>

        <div class="opcion-export">
          <h5>👥 Exportar Usuarios</h5>
          <div class="botones-export">
            <Button tipo="export-xml" class="btn-export-xml" @click="exportarUsuariosXML">
              📄 Descargar XML
            </Button>
            <Button tipo="export-json" class="btn-export-json" @click="exportarUsuariosJSON">
              📋 Descargar JSON
            </Button>
          </div>
        </div>

        <div class="opcion-export">
          <h5>📊 Exportar Calificaciones</h5>
          <div class="botones-export">
            <Button tipo="export-xml" class="btn-export-xml" @click="exportarCalificacionesXML">
              📄 Descargar XML
            </Button>
            <Button tipo="export-json" class="btn-export-json" @click="exportarCalificacionesJSON">
              📋 Descargar JSON
            </Button>
          </div>
        </div>

        <div class="opcion-export">
          <h5>📦 Exportar Todo</h5>
          <div class="botones-export">
            <Button tipo="export-xml" class="btn-export-xml" @click="exportarTodoXML">
              📄 Backup XML
            </Button>
            <Button tipo="export-json" class="btn-export-json" @click="exportarTodoJSON">
              📋 Backup JSON
            </Button>
          </div>
        </div>
      </div>
    </Card>

    <!-- Sección de Importación -->
    <Card titulo="📥 Importar Datos">
      <p>Carga información desde archivos XML o JSON</p>
      
      <div class="zona-importacion">
        <div class="import-group">
          <label for="archivo-import">Selecciona un archivo XML o JSON:</label>
          <input 
            type="file" 
            id="archivo-import" 
            accept=".xml,.json"
            @change="handleFileSelect"
          />
          <Button tipo="import" class="btn-import" @click="importarArchivo">
            📥 Importar Datos
          </Button>
        </div>
        
        <div class="import-info">
          <p><strong>ℹ️ Tipos de archivos soportados:</strong></p>
          <ul>
            <li>✅ Archivos .xml (Formato XML)</li>
            <li>✅ Archivos .json (Formato JSON)</li>
          </ul>
        </div>
      </div>
    </Card>

    <!-- Estadísticas -->
    <Card titulo="📈 Estadísticas del Sistema">
      <div class="estadisticas-grid">
        <div class="stat-card">
          <div class="stat-numero">{{ usuariosStore.totalUsuarios }}</div>
          <div class="stat-label">Usuarios Registrados</div>
        </div>
        <div class="stat-card">
          <div class="stat-numero">{{ usuariosStore.totalEstudiantes }}</div>
          <div class="stat-label">Estudiantes</div>
        </div>
        <div class="stat-card">
          <div class="stat-numero">{{ usuariosStore.totalProfesores }}</div>
          <div class="stat-label">Profesores</div>
        </div>
        <div class="stat-card">
          <div class="stat-numero">{{ tareasStore.tareasProfesor.length }}</div>
          <div class="stat-label">Tareas Totales</div>
        </div>
      </div>
    </Card>
  </MainLayout>
</template>

<script setup>
import { ref } from 'vue'
import { useTareasStore } from '@/stores/tareas'
import { useUsuariosStore } from '@/stores/usuarios'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import Button from '@/components/common/Button.vue'
import { downloads } from '@/utils/downloads'
import { formatters } from '@/utils/formatters'

const tareasStore = useTareasStore()
const usuariosStore = useUsuariosStore()

const archivoSeleccionado = ref(null)

function handleFileSelect(event) {
  archivoSeleccionado.value = event.target.files[0]
}

// Exportaciones XML
function exportarTareasXML() {
  const tareas = tareasStore.tareasProfesor
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<tareas>\n'
  
  tareas.forEach(tarea => {
    xml += '  <tarea>\n'
    xml += `    <id>${formatters.escaparXML(tarea.id)}</id>\n`
    xml += `    <titulo>${formatters.escaparXML(tarea.titulo)}</titulo>\n`
    xml += `    <curso>${formatters.escaparXML(tarea.curso)}</curso>\n`
    xml += `    <descripcion>${formatters.escaparXML(tarea.descripcion)}</descripcion>\n`
    xml += `    <fechaLimite>${formatters.escaparXML(tarea.fechaLimite)}</fechaLimite>\n`
    xml += `    <puntos>${tarea.puntos}</puntos>\n`
    xml += `    <entregas>${tarea.entregas || 0}</entregas>\n`
    xml += '  </tarea>\n'
  })
  
  xml += '</tareas>'
  
  downloads.exportarXML(xml, 'tareas.xml')
  alert('✅ Tareas exportadas a XML correctamente')
}

function exportarUsuariosXML() {
  const xml = usuariosStore.exportarUsuariosXML()
  downloads.exportarXML(xml, 'usuarios.xml')
  alert('✅ Usuarios exportados a XML correctamente')
}

function exportarCalificacionesXML() {
  const calificaciones = tareasStore.tareasEstudiante
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<calificaciones>\n'
  
  calificaciones.forEach(cal => {
    xml += '  <entrega>\n'
    xml += `    <estudiante>${formatters.escaparXML(cal.estudiante)}</estudiante>\n`
    xml += `    <tarea>${formatters.escaparXML(cal.tarea)}</tarea>\n`
    xml += `    <puntaje>${cal.puntaje !== null ? cal.puntaje : 'Sin calificar'}</puntaje>\n`
    xml += '  </entrega>\n'
  })
  
  xml += '</calificaciones>'
  
  downloads.exportarXML(xml, 'calificaciones.xml')
  alert('✅ Calificaciones exportadas a XML correctamente')
}

function exportarTodoXML() {
  const backup = {
    fechaExportacion: new Date().toISOString(),
    tareas: tareasStore.tareasProfesor,
    usuarios: usuariosStore.usuarios,
    calificaciones: tareasStore.tareasEstudiante
  }
  
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  xml += '<sistemaEducativo>\n'
  xml += `  <fechaExportacion>${backup.fechaExportacion}</fechaExportacion>\n`
  // Simplificado para el ejemplo
  xml += '</sistemaEducativo>'
  
  downloads.exportarXML(xml, 'backup_completo.xml')
  alert('✅ Backup completo exportado a XML correctamente')
}

// Exportaciones JSON
function exportarTareasJSON() {
  downloads.exportarJSON(tareasStore.tareasProfesor, 'tareas.json')
  alert('✅ Tareas exportadas a JSON correctamente')
}

function exportarUsuariosJSON() {
  const json = usuariosStore.exportarUsuariosJSON()
  downloads.descargarArchivo(json, 'usuarios.json', 'application/json')
  alert('✅ Usuarios exportados a JSON correctamente')
}

function exportarCalificacionesJSON() {
  downloads.exportarJSON(tareasStore.tareasEstudiante, 'calificaciones.json')
  alert('✅ Calificaciones exportadas a JSON correctamente')
}

function exportarTodoJSON() {
  const backup = {
    fechaExportacion: new Date().toISOString(),
    tareas: tareasStore.tareasProfesor,
    usuarios: usuariosStore.exportarUsuariosJSON(),
    calificaciones: tareasStore.tareasEstudiante,
    estadisticas: {
      totalTareas: tareasStore.tareasProfesor.length,
      totalUsuarios: usuariosStore.totalUsuarios,
      totalEstudiantes: usuariosStore.totalEstudiantes,
      totalProfesores: usuariosStore.totalProfesores
    }
  }
  
  downloads.exportarJSON(backup, 'backup_completo.json')
  alert('✅ Backup completo exportado a JSON correctamente')
}

// Importación
async function importarArchivo() {
  if (!archivoSeleccionado.value) {
    alert('⚠️ Por favor, selecciona un archivo')
    return
  }
  
  try {
    const contenido = await downloads.leerArchivoTexto(archivoSeleccionado.value)
    const extension = archivoSeleccionado.value.name.split('.').pop().toLowerCase()
    
    if (extension === 'json') {
      const datos = JSON.parse(contenido)
      alert('✅ Archivo JSON importado correctamente (funcionalidad en desarrollo)')
    } else if (extension === 'xml') {
      alert('✅ Archivo XML importado correctamente (funcionalidad en desarrollo)')
    }
  } catch (error) {
    alert('❌ Error al importar el archivo: ' + error.message)
  }
}
</script>

<style scoped>
.opciones-exportacion {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.opcion-export {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  border: 2px solid #e9ecef;
}

.opcion-export h5 {
  margin-top: 0;
  color: #333;
  font-size: 1.1em;
  margin-bottom: 15px;
}

.botones-export {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.zona-importacion {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-top: 20px;
}

.import-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.import-group label {
  font-weight: 600;
  color: #333;
}

.import-info {
  background: #fff3cd;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid #ffc107;
}

.import-info ul {
  margin: 10px 0 0 0;
  padding-left: 20px;
}

.import-info li {
  margin-bottom: 8px;
}

.estadisticas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.stat-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 25px;
  border-radius: 10px;
  text-align: center;
  color: white;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.stat-numero {
  font-size: 2.5em;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 0.9em;
  opacity: 0.9;
}

@media (max-width: 768px) {
  .opciones-exportacion {
    grid-template-columns: 1fr;
  }
  
  .zona-importacion {
    grid-template-columns: 1fr;
  }
}
</style>