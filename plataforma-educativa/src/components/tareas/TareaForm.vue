<template>
  <form @submit.prevent="handleSubmit">
    <InputField
      id="titulo-tarea"
      v-model="formData.titulo"
      label="Título de la Tarea"
      placeholder="Ej: Proyecto Final de JavaScript"
      required
      :error="errores.titulo"
    />

    <InputField
      id="curso-tarea"
      v-model="formData.curso"
      label="Curso"
      tipo="select"
      placeholder="Seleccionar curso"
      :options="opcionesCursos"
      required
      :error="errores.curso"
    />

    <InputField
      id="fecha-limite"
      v-model="formData.fechaLimite"
      label="Fecha Límite"
      tipo="date"
      required
      :error="errores.fechaLimite"
    />

    <InputField
      id="descripcion-tarea"
      v-model="formData.descripcion"
      label="Descripción Detallada"
      tipo="textarea"
      placeholder="Describe los objetivos, requisitos y expectativas..."
      :rows="4"
      required
      :error="errores.descripcion"
    />

    <InputField
      id="requisitos-tarea"
      v-model="formData.requisitos"
      label="Requisitos Técnicos (uno por línea)"
      tipo="textarea"
      :rows="3"
      placeholder="✅ Crear una función principal&#10;✅ Implementar validación de datos"
      ayuda="Ingresa cada requisito en una línea nueva"
    />

    <InputField
      id="instrucciones-tarea"
      v-model="formData.instrucciones"
      label="Instrucciones Detalladas"
      tipo="textarea"
      :rows="4"
      placeholder="Pasos a seguir para completar la tarea..."
    />

    <InputField
      id="criterios-tarea"
      v-model="formData.criterios"
      label="Criterios de Evaluación"
      tipo="textarea"
      :rows="4"
      placeholder="- Funcionalidad: 40 puntos&#10;- Código limpio: 30 puntos"
    />

    <InputField
      id="puntaje-maximo"
      v-model.number="formData.puntos"
      label="Puntaje Máximo"
      tipo="number"
      :min="1"
      :max="100"
      required
      :error="errores.puntos"
    />

    <div class="acciones-formulario">
      <Button tipo="crear" :loading="cargando" @click="handleSubmit">
        {{ textoBoton }}
      </Button>
      <Button tipo="cancelar" @click="handleCancelar">
        Cancelar
      </Button>
    </div>
  </form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import InputField from '@/components/common/InputField.vue'
import Button from '@/components/common/Button.vue'
import { validators } from '@/utils/validators'

const props = defineProps({
  tarea: {
    type: Object,
    default: null
  },
  textoBoton: {
    type: String,
    default: '🚀 Crear Tarea'
  }
})

const emit = defineEmits(['submit', 'cancelar'])

const cargando = ref(false)
const errores = reactive({})

const formData = reactive({
  titulo: props.tarea?.titulo || '',
  curso: props.tarea?.curso || '',
  fechaLimite: props.tarea?.fechaLimite || '',
  descripcion: props.tarea?.descripcion || '',
  requisitos: props.tarea?.requisitos?.join('\n') || '',
  instrucciones: props.tarea?.instrucciones || '',
  criterios: props.tarea?.criterios || '',
  puntos: props.tarea?.puntos || 100
})

const opcionesCursos = [
  { value: 'JavaScript Básico', label: 'JavaScript Básico' },
  { value: 'Python Avanzado', label: 'Python Avanzado' },
  { value: 'Java Professional', label: 'Java Professional' },
  { value: 'C++ Intermedio', label: 'C++ Intermedio' },
  { value: 'SQL para BD', label: 'SQL para BD' }
]

function validarFormulario() {
  Object.keys(errores).forEach(key => delete errores[key])
  let valido = true

  if (!formData.titulo.trim()) {
    errores.titulo = 'El título es obligatorio'
    valido = false
  }

  if (!formData.curso) {
    errores.curso = 'Debes seleccionar un curso'
    valido = false
  }

  if (!formData.fechaLimite) {
    errores.fechaLimite = 'La fecha límite es obligatoria'
    valido = false
  } else if (!validators.validarFechaLimite(formData.fechaLimite)) {
    errores.fechaLimite = 'La fecha debe ser futura'
    valido = false
  }

  if (!formData.descripcion.trim()) {
    errores.descripcion = 'La descripción es obligatoria'
    valido = false
  }

  if (!validators.validarPuntaje(formData.puntos)) {
    errores.puntos = 'El puntaje debe estar entre 1 y 100'
    valido = false
  }

  return valido
}

async function handleSubmit() {
  if (!validarFormulario()) return

  cargando.value = true

  try {
    const datos = {
      ...formData,
      requisitos: formData.requisitos 
        ? formData.requisitos.split('\n').filter(r => r.trim())
        : []
    }

    emit('submit', datos)
  } finally {
    cargando.value = false
  }
}

function handleCancelar() {
  emit('cancelar')
}
</script>