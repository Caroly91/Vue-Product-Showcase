<template>
  <!-- Contenedor principal que ocupa toda la altura de la pantalla y centra su contenido -->
  <v-container class="fill-height d-flex align-center justify-center">
    <v-row justify="center" align="center" class="text-center">

      <v-col cols="12" md="8">
        <!-- Tarjeta principal con sombra y bordes redondeados -->
        <v-card elevation="4" class="pa-8 rounded-xl">

          <!-- TÍTULO DE BIENVENIDA -->
          <h1 class="text-h3 font-weight-bold mb-4">
            Bienvenidos al Product Showcase 🛒
          </h1>

          <!-- DESCRIPCIÓN / SUBTÍTULO -->
          <p class="text-subtitle-1 mb-6">
            Explora nuestro catálogo de productos tecnológicos
          </p>

          <!-- BOTÓN QUE NAVEGA A LA LISTA DE PRODUCTOS -->
          <v-btn color="primary" size="large" to="/products">
            Ver productos
          </v-btn>

        </v-card>
      </v-col>

    </v-row>
  </v-container>
</template>