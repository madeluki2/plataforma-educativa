<template>
  <MainLayout>
    <Header titulo="Realizar Tarea: Proyecto final de JavaScript" />
    
    <Card titulo="📋 Descripción de la Tarea">
      <p><strong>Fecha límite:</strong> 30 de octubre</p>
      <p><strong>Curso:</strong> JavaScript Básico</p>
      <p><strong>Instrucciones:</strong> Desarrolla una aplicación interactiva usando JavaScript puro.</p>
      
      <div class="requisitos">
        <h5>📝 Requisitos:</h5>
        <ul>
          <li>✅ Manipulación del DOM</li>
          <li>✅ Eventos y listeners</li>
          <li>✅ Almacenamiento local</li>
          <li>✅ Funciones y lógica de programación</li>
          <li>✅ Interfaz responsive</li>
        </ul>
      </div>
    </Card>

    <Card titulo="📤 Entregar Tarea">
      <form @submit.prevent="entregarTarea">
        <InputField
          id="archivo-js"
          v-model="archivo"
          label="Subir archivos (.js, .html, .zip)"
          tipo="file"
          accept=".js,.html,.css,.zip,.rar"
          required
          ayuda="Puedes subir múltiples archivos"
        />
        
        <InputField
          id="enlace-proyecto"
          v-model="formData.enlaceProyecto"
          label="Enlace al proyecto (opcional)"
          tipo="url"
          placeholder="https://tu-proyecto.com"
        />
        
        <InputField
          id="descripcion-solucion"
          v-model="formData.descripcion"
          label="Explicación de tu solución"
          tipo="textarea"
          :rows="4"
          placeholder="Describe cómo implementaste la funcionalidad..."
          required
        />
        
        <div class="acciones-entrega">
          <Button tipo="entregar" :loading="cargando">
            🚀 Entregar Tarea
          </Button>
          <Button tipo="guardar" @click="guardarBorrador">
            💾 Guardar Borrador
          </Button>
          <Button tipo="cancelar" @click="cancelar">
            ❌ Cancelar
          </Button>
        </div>
      </form>
    </Card>
  </MainLayout>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTareasStore } from '@/stores/tareas'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import Header from '@/components/layout/Header.vue'
import Card from '@/components/common/Card.vue'
import InputField from '@/components/common/InputField.vue'
import Button from '@/components/common/Button.vue'
import { storage } from '@/utils/storage'

const router = useRouter()
const tareasStore = useTareasStore()
const authStore = useAuthStore()

const cargando = ref(false)
const archivo = ref(null)

const formData = reactive({
  enlaceProyecto: '',
  descripcion: ''
})

onMounted(() => {
  // Cargar borrador si existe
  const borrador = storage.obtener('borradorJS')
  if (borrador) {
    formData.descripcion = borrador.descripcion || ''
    formData.enlaceProyecto = borrador.enlaceProyecto || ''
  }
})

async function entregarTarea() {
  if (!archivo.value) {
    alert('Por favor, selecciona al menos un archivo para entregar.')
    return
  }

  if (!formData.descripcion.trim()) {
    alert('Por favor, describe tu solución.')
    return
  }

  cargando.value = true

  try {
    // Simular entrega
    await new Promise(resolve => setTimeout(resolve, 1000))

    tareasStore.entregarTarea('tarea-js', {
      estudiante: authStore.userName,
      curso: 'JavaScript Básico',
      tarea: 'Proyecto final de JavaScript',
      archivo: 'proyecto-js.zip',
      descripcion: formData.descripcion
    })

    // Limpiar borrador
    storage.eliminar('borradorJS')

    alert('¡Tarea de JavaScript entregada correctamente! 🎉\nEl profesor la revisará pronto.')
    router.push('/estudiante/tareas')
  } catch (error) {
    console.error('Error al entregar tarea:', error)
    alert('Error al entregar la tarea. Intenta nuevamente.')
  } finally {
    cargando.value = false
  }
}

function guardarBorrador() {
  storage.guardar('borradorJS', {
    descripcion: formData.descripcion,
    enlaceProyecto: formData.enlaceProyecto,
    fechaGuardado: new Date().toISOString()
  })
  alert('📝 Borrador de JavaScript guardado. Puedes continuar más tarde.')
}

function cancelar() {
  if (confirm('¿Estás seguro de que quieres cancelar? Los cambios no guardados se perderán.')) {
    router.push('/estudiante/tareas')
  }
}
</script>