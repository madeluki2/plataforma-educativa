<template>
  <div class="login-box">
    <h2>Iniciar sesión</h2>
    
    <form @submit.prevent="handleLogin">
      <InputField
        id="usuario"
        v-model="formData.usuario"
        label="Usuario o Correo electrónico"
        placeholder="usuario o ejemplo@gmail.com"
        required
        :error="errores.usuario"
      />

      <InputField
        id="clave"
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
          id="texto-seguridad"
          :style="{ color: seguridadPassword.color }"
        >
          Seguridad: {{ seguridadPassword.nivel }}
        </span>
      </div>

      <InputField
        id="rol"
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
        @click="handleLogin"
      >
        Entrar
      </Button>
    </form>

    <div class="mensaje">
      ¿No tienes cuenta? 
      <router-link to="/registro">Regístrate aquí</router-link>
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
  usuario: '',
  clave: '',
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

function validarFormulario() {
  Object.keys(errores).forEach(key => delete errores[key])
  let valido = true

  if (!formData.usuario.trim()) {
    errores.usuario = 'El usuario o correo es obligatorio'
    valido = false
  }

  const resultadoPassword = validators.validarPassword(formData.clave)
  if (!resultadoPassword.valida) {
    errores.clave = resultadoPassword.mensaje
    valido = false
  }

  if (!formData.rol) {
    errores.rol = 'Debes seleccionar un rol'
    valido = false
  }

  return valido
}

async function handleLogin() {
  if (!validarFormulario()) return

  cargando.value = true

  try {
    const resultado = authStore.login(formData)

    if (resultado.success) {
      // Redirigir según el rol
      const ruta = formData.rol === 'estudiante' 
        ? '/estudiante/dashboard' 
        : '/profesor/dashboard'
      
      router.push(ruta)
    } else {
      alert(resultado.error || 'Usuario no encontrado. Por favor regístrate.')
      router.push('/registro')
    }
  } catch (error) {
    console.error('Error en login:', error)
    alert('Error al iniciar sesión. Intenta nuevamente.')
  } finally {
    cargando.value = false
  }
}
</script>