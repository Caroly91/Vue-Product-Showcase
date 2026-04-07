<template>
    <v-container>
        <!-- Título de la página -->
        <h1 class="text-h4 mb-4">❤️ Mis Favoritos</h1>

        <!-- Mensaje si no hay productos favoritos -->
        <v-alert v-if="favoritos.length === 0" type="info">
            No tienes productos favoritos aún
        </v-alert>

        <!-- Lista de productos favoritos -->
        <v-row v-else>
            <v-col v-for="item in favoritos" :key="item.id" cols="12" sm="6" md="4">
                <v-card class="pa-2">

                    <!-- Imagen del producto -->
                    <v-img :src="item.imagen" height="200px" cover></v-img>

                    <!-- Nombre y precio del producto -->
                    <v-card-title>{{ item.nombre }}</v-card-title>
                    <v-card-subtitle>
                        ${{ item.precio }}
                    </v-card-subtitle>

                    <!-- Botones de acción -->
                    <v-card-actions>
                        <!-- Ir a detalle del producto -->
                        <v-btn color="primary" @click="irADetalle(item.id)">
                            Ver detalle
                        </v-btn>

                        <!-- Quitar producto de favoritos -->
                        <v-btn color="red" variant="text" @click="quitar(item.id)">
                            Quitar
                        </v-btn>
                    </v-card-actions>

                </v-card>
            </v-col>
        </v-row>

        <!-- Botón para volver a la lista de productos -->
        <v-btn variant="text" @click="$router.push('/products')" class="mb-4">
            ← Volver a productos
        </v-btn>
    </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

const store = useStore()
const router = useRouter()

// Estado de favoritos desde Vuex
const favoritos = computed(() => store.state.favoritos)

// Función para ir a la vista de detalle del producto
const irADetalle = (id) => {
    router.push(`/products/${id}`)
}

// Función para quitar un producto de favoritos usando la mutación 'toggleFavorito'
const quitar = (id) => {
    const item = favoritos.value.find(p => p.id === id)
    if (item) {
        store.commit('toggleFavorito', item)
    }
}
</script>