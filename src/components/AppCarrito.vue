<template>
    <!-- Botón de carrito que redirige a la página /carrito -->
    <!-- Se usa <router-link> para navegar a la ruta /carrito al hacer clic -->
    <router-link to="/carrito" style="text-decoration: none;">
        <v-btn icon>
            <!-- v-badge muestra un pequeño contador sobre el ícono -->
            <!-- :content="totalItems" enlaza con el total de productos en el carrito -->
            <v-badge :content="totalItems" color="red" overlap>
                <!-- Icono de carrito de compras -->
                <v-icon>mdi-cart</v-icon>
            </v-badge>
        </v-btn>
    </router-link>
</template>

<script setup>
import { computed } from 'vue'        // Importa ref y computed de Vue para calcular valores reactivos
import { useStore } from 'vuex'       // Importa useStore para acceder al estado global de Vuex
import { VBtn, VBadge, VIcon } from 'vuetify/components'  // Importa componentes de Vuetify

const store = useStore()              // Inicializa el acceso al store Vuex
// totalItems es un valor computado que obtiene la cantidad de productos en el carrito desde Vuex
const totalItems = computed(() => store.getters.totalItems)
</script>