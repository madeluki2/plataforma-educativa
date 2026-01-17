<template>
  <div class="pagina-inicio">
    <header class="header-publico">
      <h1>Bienvenido a Capacitación de cursos en línea de Lenguajes de Programación</h1>
      <nav>
        <router-link to="/login">Iniciar sesión</router-link>
        <router-link to="/registro">Registrarse</router-link>
      </nav>
    </header>

    <main class="contenido-publico">
      <h2>Cursos Disponibles</h2>
      
      <div class="contenedor-cursos">
        <div 
          v-for="curso in cursosDisponibles" 
          :key="curso.id"
          class="curso"
        >
          <h3>{{ curso.nombre }}</h3>
          <p>Inicio: {{ curso.inicio }}</p>
          <p>Nivel: {{ curso.nivel }}</p>
          <router-link to="/login" class="inscribirse-btn">
            Inscribirse
          </router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const cursosDisponibles = ref([
  {
    id: 1,
    nombre: 'Curso de Python Avanzado',
    inicio: '30 de octubre',
    nivel: 'Principiante'
  },
  {
    id: 2,
    nombre: 'Curso C++ Intermedio',
    inicio: '1 de noviembre',
    nivel: 'Principiante'
  },
  {
    id: 3,
    nombre: 'Curso de JavaScript Básico',
    inicio: '3 de noviembre',
    nivel: 'Intermedio'
  },
  {
    id: 4,
    nombre: 'Curso de Java Professional',
    inicio: '20 de noviembre',
    nivel: 'Intermedio'
  },
  {
    id: 5,
    nombre: 'Curso de SQL para Bases de Datos',
    inicio: '3 de diciembre',
    nivel: 'Intermedio'
  }
])
</script>

<style scoped>
.pagina-inicio {
  min-height: 100vh;
  background-color: var(--color-secundario);
}

.header-publico {
  background-color: var(--color-primario);
  color: var(--color-blanco);
  padding: 20px;
  text-align: center;
  box-shadow: var(--sombra);
}

.header-publico h1 {
  color: white;
  font-size: 1.8em;
  margin-bottom: 15px;
}

.header-publico nav {
  margin-top: 15px;
  display: flex;
  gap: 20px;
  justify-content: center;
}

.header-publico nav a {
  color: var(--color-blanco);
  text-decoration: none;
  font-weight: bold;
  padding: 8px 16px;
  border-radius: 5px;
  transition: var(--transition);
  background: rgba(255, 255, 255, 0.1);
}

.header-publico nav a:hover {
  background: rgba(255, 255, 255, 0.2);
}

.contenido-publico {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.contenido-publico h2 {
  color: var(--color-primario);
  margin-bottom: 30px;
  text-align: center;
  font-size: 2em;
}

.contenedor-cursos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
  margin-top: 30px;
}

.curso {
  background-color: var(--color-blanco);
  padding: 20px;
  border-radius: 8px;
  box-shadow: var(--sombra);
  text-align: center;
  transition: var(--transition);
}

.curso:hover {
  transform: translateY(-5px);
  box-shadow: var(--sombra-hover);
}

.curso h3 {
  color: var(--color-primario);
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1.3em;
}

.curso p {
  margin: 10px 0;
  color: #666;
}

.inscribirse-btn {
  display: inline-block;
  margin-top: 15px;
  padding: 10px 20px;
  background-color: var(--color-primario);
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
  transition: var(--transition);
}

.inscribirse-btn:hover {
  background-color: #1565c0;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .header-publico h1 {
    font-size: 1.3em;
  }

  .contenedor-cursos {
    grid-template-columns: 1fr;
  }

  .contenido-publico {
    padding: 15px;
  }
}
</style>