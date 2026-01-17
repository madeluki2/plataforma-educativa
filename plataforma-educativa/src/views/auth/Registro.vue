<template>
  <div class="registro-box">
    <h2>Crea tu cuenta</h2>
    
    <form @submit.prevent="handleRegistro">
      <InputField
        id="nombre"
        v-model="formData.nombre"
        label="Nombre completo"
        placeholder="Solo letras, máximo 80 caracteres"
        maxlength="80"
        required
        :error="errores.nombre"
        @input="validarNombreEnTiempoReal"
      />

      <InputField
        id="correo"
        v-model="formData.correo"
        label="Correo electrónico"
        tipo="email"
        placeholder="ejemplo@gmail.com"
        required
        :error="errores.correo"
      />

      <InputField
        id="usuario-registro"
        v-model="formData.usuario"
        label="Nombre de usuario"
        placeholder="Elige un nombre de usuario"
        required
        :error="errores.usuario"
      />

      <InputField
        id="clave-registro"
        v-model="formData.clave"
        label="Contraseña"
        tipo="password"
        placeholder="Mínimo 10 caracteres"
        required
        :error="errores.clave"
      />
      
      <!-- Indicador de seguridad de contraseña -->
      <div v-if="formData.clave" class="seguridad-contraseña">
        <div class="nivel-seguridad">
          <div 
            class="barra-seguridad" 
            :style="{ 
              width: `${seguridadPassword.puntuacion}%`,
              backgroundColor: seguridadPassword.color
            }"
          ></div>
        </div>
        <span 
          :style="{ color: seguridadPassword.color }"
        >
          Seguridad: {{ seguridadPassword.nivel }}
        </span>
      </div>

      <InputField
        id="confirmar-clave"
        v-model="formData.confirmarClave"
        label="Confirmar contraseña"
        tipo="password"
        placeholder="Repite tu contraseña"
        required
        :error="errores.confirmarClave"
      />

      <InputField
        id="rol-registro"
        v-model="formData.rol"
        label="Rol"
        tipo="select"
        placeholder="Selecciona tu rol"
        :options="rolesOpciones"
        required
        :error="errores.rol"
      />

      <Button 
        tipo="primario" 
        :loading="cargando"
        class="boton-registro"
      >
        Registrarme
      </Button>
    </form>

    <div class="mensaje">
      ¿Ya tienes cuenta? 
      <router-link to="/login">Inicia sesión aquí</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import InputField from '@/components/common/InputField.vue'
import Button from '@/components/common/Button.vue'
import { validators } from '@/utils/validators'

const router = useRouter()
const authStore = useAuthStore()

const cargando = ref(false)
const errores = reactive({})

const formData = reactive({
  nombre: '',
  correo: '',
  usuario: '',
  clave: '',
  confirmarClave: '',
  rol: ''
})

const rolesOpciones = [
  { value: 'estudiante', label: 'Estudiante' },
  { value: 'profesor', label: 'Profesor' }
]

const seguridadPassword = computed(() => {
  if (!formData.clave) {
    return { puntuacion: 0, nivel: 'Muy débil', color: '#F44336' }
  }
  return validators.calcularSeguridadPassword(formData.clave)
})

function validarNombreEnTiempoReal(event) {
  const valor = event.target.value
  const regex = /^[A-Za-zÁáÉéÍíÓóÚúÑñ\s]*$/
  if (!regex.test(valor)) {
    formData.nombre = valor.slice(0, -1)
  }
}

function validarFormulario() {
  Object.keys(errores).forEach(key => delete errores[key])
  let valido = true

  // Validar nombre
  const resultadoNombre = validators.validarNombre(formData.nombre)
  if (!resultadoNombre.valido) {
    errores.nombre = resultadoNombre.mensaje
    valido = false
  }

  // Validar email
  if (!formData.correo) {
    errores.correo = 'El correo electrónico es obligatorio'
    valido = false
  } else if (!validators.validarEmail(formData.correo)) {
    errores.correo = 'Formato de correo inválido'
    valido = false
  }

  // Validar usuario
  if (!formData.usuario.trim()) {
    errores.usuario = 'El nombre de usuario es obligatorio'
    valido = false
  }

  // Validar contraseña
  const resultadoPassword = validators.validarPassword(formData.clave)
  if (!resultadoPassword.valida) {
    errores.clave = resultadoPassword.mensaje
    valido = false
  }

  // Validar confirmación de contraseña
  if (!formData.confirmarClave) {
    errores.confirmarClave = 'Debes confirmar tu contraseña'
    valido = false
  } else if (formData.clave !== formData.confirmarClave) {
    errores.confirmarClave = 'Las contraseñas no coinciden'
    valido = false
  }

  // Validar rol
  if (!formData.rol) {
    errores.rol = 'Debes seleccionar un rol'
    valido = false
  }

  return valido
}

async function handleRegistro() {
  if (!validarFormulario()) return

  cargando.value = true

  try {
    const resultado = authStore.register({
      nombre: formData.nombre,
      correo: formData.correo,
      usuario: formData.usuario,
      clave: formData.clave,
      rol: formData.rol
    })

    if (resultado.success) {
      alert('¡Registro exitoso! Serás redirigido a tu panel.')
      
      // Redirigir según el rol
      const ruta = formData.rol === 'estudiante' 
        ? '/estudiante/dashboard' 
        : '/profesor/dashboard'
      
      router.push(ruta)
    } else {
      alert(resultado.error || 'Error al registrar usuario.')
    }
  } catch (error) {
    console.error('Error en registro:', error)
    alert('Error al registrar usuario. Intenta nuevamente.')
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.boton-registro {
  width: 100%;
  margin-top: 10px;
}
</style>