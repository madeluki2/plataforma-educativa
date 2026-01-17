<template>
  <MainLayout>
    <Header titulo="Realizar Tarea: Ejercicio de clases en Python" />
    
    <Card titulo="📋 Descripción de la Tarea">
      <p><strong>Fecha límite:</strong> 2 de noviembre</p>
      <p><strong>Curso:</strong> Python Avanzado</p>
      <p><strong>Instrucciones:</strong> Crea un sistema de gestión de vehículos usando Programación Orientada a Objetos en Python.</p>
      
      <div class="requisitos">
        <h5>📝 Requisitos Técnicos:</h5>
        <ul>
          <li>✅ Clase base <code>Vehiculo</code> con atributos comunes</li>
          <li>✅ Clases derivadas <code>Automovil</code> y <code>Motocicleta</code></li>
          <li>✅ Herencia y polimorfismo</li>
          <li>✅ Métodos específicos para cada tipo de vehículo</li>
          <li>✅ Validación de datos en propiedades</li>
          <li>✅ Método <code>__str__</code> para representación</li>
        </ul>
      </div>

      <div class="ejemplo-codigo">
        <h5>💡 Ejemplo de Estructura:</h5>
        <pre><code>class Vehiculo:
    def __init__(self, marca, modelo, año):
        self.marca = marca
        self.modelo = modelo
        self.año = año
    
    def mostrar_info(self):
        return f"{self.marca} {self.modelo} ({self.año})"

class Automovil(Vehiculo):
    def __init__(self, marca, modelo, año, puertas):
        super().__init__(marca, modelo, año)
        self.puertas = puertas</code></pre>
      </div>
    </Card>

    <Card titulo="🧪 Casos de Prueba">
      <p>Tu programa debe poder manejar estos escenarios:</p>
      <ul>
        <li>Crear automóvil: Toyota Corolla 2023, 4 puertas</li>
        <li>Crear motocicleta: Honda CBR 2024, cilindrada 600cc</li>
        <li>Mostrar información de cada vehículo</li>
        <li>Calcular costo de mantenimiento según tipo</li>
      </ul>
    </Card>

    <Card titulo="📤 Entregar Tarea">
      <form @submit.prevent="entregarTarea">
        <InputField
          id="archivo-python"
          v-model="archivo"
          label="Subir archivo de código (.py)"
          tipo="file"
          accept=".py,.txt,.zip"
          required
        />
        
        <InputField
          id="enlace-repositorio"
          v-model="formData.enlaceRepositorio"
          label="Enlace a repositorio (GitHub/GitLab)"
          tipo="url"
          placeholder="https://github.com/tuusuario/proyecto-python"
        />
        
        <InputField
          id="descripcion-implementacion"
          v-model="formData.descripcion"
          label="Explicación de tu implementación"
          tipo="textarea"
          :rows="5"
          placeholder="Describe cómo implementaste las clases, herencia y los métodos principales..."
          required
        />
        
        <InputField
          id="dificultades"
          v-model="formData.dificultades"
          label="¿Qué dificultades encontraste?"
          tipo="textarea"
          :rows="3"
          placeholder="Describe cualquier desafío que hayas enfrentado..."
        />
        
        <div class="acciones-entrega">
          <Button tipo="entregar" :loading="cargando">
            🚀 Entregar Tarea Python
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
  enlaceRepositorio: '',
  descripcion: '',
  dificultades: ''
})

onMounted(() => {
  // Cargar borrador si existe
  const borrador = storage.obtener('borradorPython')
  if (borrador) {
    formData.descripcion = borrador.descripcion || ''
    formData.enlaceRepositorio = borrador.enlaceRepositorio || ''
    formData.dificultades = borrador.dificultades || ''
  }
})

async function entregarTarea() {
  if (!archivo.value) {
    alert('Por favor, selecciona un archivo .py para entregar.')
    return
  }

  if (!formData.descripcion.trim()) {
    alert('Por favor, describe tu implementación.')
    return
  }

  cargando.value = true

  try {
    // Simular entrega
    await new Promise(resolve => setTimeout(resolve, 1000))

    tareasStore.entregarTarea('tarea-python', {
      estudiante: authStore.userName,
      curso: 'Python Avanzado',
      tarea: 'Ejercicio de clases en Python',
      archivo: 'vehiculos.py',
      descripcion: formData.descripcion
    })

    // Limpiar borrador
    storage.eliminar('borradorPython')

    alert('¡Tarea de Python entregada correctamente! 🎉\nEl profesor la revisará pronto.')
    router.push('/estudiante/tareas')
  } catch (error) {
    console.error('Error al entregar tarea:', error)
    alert('Error al entregar la tarea. Intenta nuevamente.')
  } finally {
    cargando.value = false
  }
}

function guardarBorrador() {
  storage.guardar('borradorPython', {
    descripcion: formData.descripcion,
    enlaceRepositorio: formData.enlaceRepositorio,
    dificultades: formData.dificultades,
    fechaGuardado: new Date().toISOString()
  })
  alert('📝 Borrador de Python guardado. Puedes continuar más tarde.')
}

function cancelar() {
  if (confirm('¿Estás seguro de que quieres cancelar? Los cambios no guardados se perderán.')) {
    router.push('/estudiante/tareas')
  }
}
</script>

<style scoped>
code {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
  color: #d63384;
}
</style>