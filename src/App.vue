<template>
  <!-- Componente raíz de la app con Vuetify -->
  <v-app class="d-flex flex-column min-vh-100">

    <!-- Header: barra superior con navegación, carrito, favoritos y tema -->
    <AppHeader />

    <!-- Contenedor principal del contenido -->
    <v-main class="flex-grow-1 d-flex flex-column">

      <!-- Renderiza la vista activa según la ruta -->
      <router-view class="flex-grow-1" />

      <!-- Footer: pie de página siempre visible al final -->
      <AppFooter />

    </v-main>

  </v-app>
</template>

<script setup>
// Importa el Header y Footer que se usan globalmente en la app
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
</script>

<style>
/* Asegura que la app ocupe toda la altura de la ventana y sea un layout flexible */
.v-application {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
</style>