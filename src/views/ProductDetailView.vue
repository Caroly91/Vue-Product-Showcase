<template>
    <v-container>

        <!-- BOTÓN VOLVER: lleva al usuario de regreso a la vista de productos -->
        <v-btn variant="text" @click="volver" class="mb-4">
            ← Volver a productos
        </v-btn>

        <!-- INDICADOR DE CARGA: muestra mientras se obtiene el producto desde la API -->
        <p v-if="loading">Cargando...</p>

        <!-- MENSAJE DE ERROR: si falla la petición de la API -->
        <p v-else-if="error">{{ error }}</p>

        <!-- TARJETA DE PRODUCTO: se muestra si se cargó correctamente -->
        <v-card v-else-if="product">
            <v-img :src="product.thumbnail" height="300px" contain />
            <v-card-title>{{ product.title }}</v-card-title>
            <v-card-subtitle>{{ product.category }}</v-card-subtitle>

            <v-card-text>
                <p>{{ product.description }}</p>
                <h2>${{ product.price }}</h2>
            </v-card-text>

            <!-- BOTONES DE ACCIÓN -->
            <v-card-actions>
                <!-- Agregar producto al carrito -->
                <v-btn color="primary" @click="agregarAlCarrito">
                    Agregar al carrito
                </v-btn>

                <!-- Comprar ahora: agrega al carrito y redirige al carrito -->
                <v-btn color="green" @click="comprar">
                    Comprar ahora
                </v-btn>
            </v-card-actions>
        </v-card>

        <!-- MENSAJE SI NO SE ENCONTRÓ PRODUCTO -->
        <p v-else>Producto no encontrado</p>

    </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useRoute, useRouter } from 'vue-router'
import { useStore } from 'vuex'

const route = useRoute()       // Obtener parámetros de la ruta
const router = useRouter()     // Navegación programática
const store = useStore()       // Acceso a Vuex

// ESTADO LOCAL
const product = ref(null)      // Producto cargado
const loading = ref(true)      // Indicador de carga
const error = ref(null)        // Mensaje de error

const id = route.params.id     // ID del producto desde la URL

// CARGAR PRODUCTO DESDE API AL MONTE
onMounted(async () => {
    try {
        const response = await axios.get(`https://dummyjson.com/products/${id}`)
        product.value = response.data
    } catch (err) {
        console.error(err)
        error.value = 'Error al cargar producto'
    } finally {
        loading.value = false
    }
})

// FUNCIONES
const volver = () => {
    router.push('/products')  // Redirige a la lista de productos
}

// Agregar al carrito en Vuex
const agregarAlCarrito = () => {
    const productoCarrito = {
        id: product.value.id,
        nombre: product.value.title,
        precio: product.value.price ?? 0,
        imagen: product.value.thumbnail,
        cantidad: 1
    }
    store.commit('agregarProducto', productoCarrito)
}

// Comprar ahora: agrega y navega al carrito
const comprar = () => {
    agregarAlCarrito()
    router.push('/carrito')
}
</script>