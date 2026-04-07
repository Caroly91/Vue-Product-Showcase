<template>
  <!-- Barra de navegación principal usando Vuetify -->
  <v-app-bar color="indigo" dark elevation="2">

    <!-- Título de la aplicación -->
    <v-app-bar-title class="font-weight-bold">
      🛒 Product Showcase
    </v-app-bar-title>

    <!-- Espaciador flexible para separar título y botones -->
    <v-spacer></v-spacer>

    <!-- Botones de navegación principales -->
    <v-btn text to="/">Inicio</v-btn> <!-- Redirige a la página principal -->
    <v-btn text to="/products">Productos</v-btn> <!-- Redirige a listado de productos -->

    <!-- Botón de favoritos con contador -->
    <v-btn icon to="/favoritos">
      <v-badge :content="totalFavoritos" color="red" overlap>
        <v-icon :color="totalFavoritos ? 'red' : 'grey'">
          <!-- Icono cambia si hay o no productos favoritos -->
          {{ totalFavoritos ? 'mdi-heart' : 'mdi-heart-outline' }}
        </v-icon>
      </v-badge>
    </v-btn>

    <!-- Botón para alternar tema claro/oscuro -->
    <v-btn icon @click="toggleTheme">
      <v-icon>
        {{ isDark ? 'mdi-weather-night' : 'mdi-white-balance-sunny' }}
      </v-icon>
    </v-btn>

    <!-- Botón de carrito importado como componente -->
    <AppCarrito />

  </v-app-bar>
</template>

<script setup>
import AppCarrito from './AppCarrito.vue'
import { useTheme } from 'vuetify'  // Para alternar temas
import { computed } from 'vue'
import { useStore } from 'vuex'      // Para acceder al estado global

const store = useStore()

// Computed que devuelve la cantidad de favoritos en el store
const totalFavoritos = computed(() => store.state.favoritos.length)

// THEME
const theme = useTheme()  // Hook de Vuetify para manejar el tema

// Computed que devuelve true si el tema actual es oscuro
const isDark = computed(() => theme.global.name.value === 'dark')

// Función para alternar tema y guardar selección en localStorage
const toggleTheme = () => {
  const newTheme = isDark.value ? 'light' : 'dark'
  theme.change(newTheme)              // Cambia tema en Vuetify
  localStorage.setItem('theme', newTheme) // Guarda la selección del usuario
}
</script>