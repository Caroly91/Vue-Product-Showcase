<template>
    <!-- Tarjeta de producto usando Vuetify -->
    <v-card class="product-card ma-4" elevation="3">

        <!-- Contenedor de imagen del producto -->
        <div class="image-container">
            <!-- Imagen del producto con altura fija y cover para ajustarse -->
            <v-img :src="product.thumbnail" height="200px" cover></v-img>

            <!-- Botón de favorito encima de la imagen -->
            <v-btn icon class="fav-btn" @click="toggleFav">
                <v-icon :color="esFavorito ? 'red' : 'white'">
                    <!-- Cambia icono según si el producto está en favoritos -->
                    {{ esFavorito ? 'mdi-heart' : 'mdi-heart-outline' }}
                </v-icon>
            </v-btn>
        </div>

        <!-- Título y categoría del producto -->
        <v-card-title>{{ product.title }}</v-card-title>
        <v-card-subtitle>{{ product.category }}</v-card-subtitle>

        <!-- Descripción y precio -->
        <v-card-text>
            <p>{{ product.description }}</p>
            <strong>${{ product.price ?? '0' }}</strong>
        </v-card-text>

        <!-- Acciones disponibles para el usuario -->
        <v-card-actions>
            <!-- Botón para ver detalle del producto; emite evento al padre -->
            <v-btn color="primary" @click="$emit('ver-detalle', product.id)">
                Ver detalle
            </v-btn>

            <!-- Botón para agregar el producto al carrito -->
            <v-btn color="success" @click="agregarAlCarrito">
                Agregar al carrito
            </v-btn>
        </v-card-actions>
    </v-card>
</template>

<script>
import { useStore } from 'vuex'
import { computed } from 'vue'

export default {
    props: {
        // Recibe un objeto product desde el componente padre
        product: { type: Object, required: true }
    },

    setup(props) {
        const store = useStore() // Acceso al store global Vuex

        // Función para agregar producto al carrito
        const agregarAlCarrito = () => {
            const productoCarrito = {
                id: props.product.id,
                nombre: props.product.title,
                precio: props.product.price ?? 0,
                imagen: props.product.thumbnail,
                cantidad: 1
            }
            store.commit('agregarProducto', productoCarrito) // Mutation de Vuex
        }

        // Función para agregar/quitar producto de favoritos
        const toggleFav = () => {
            const productoFav = {
                id: props.product.id,
                nombre: props.product.title,
                precio: props.product.price ?? 0,
                imagen: props.product.thumbnail
            }

            store.commit('toggleFavorito', productoFav) // Mutation de Vuex
        }

        // Computed para saber si el producto ya está en favoritos
        const esFavorito = computed(() => {
            return store.state.favoritos.some(p => p.id === props.product.id)
        })

        return {
            agregarAlCarrito,
            toggleFav,
            esFavorito
        }
    }
}
</script>

<style scoped>
/* Estilos de la tarjeta */
.product-card {
    border: 1px solid #ccc;
    padding: 10px;
    margin: 10px;
    border-radius: 8px;
}

/* Estilo general para botones */
button {
    margin-top: 10px;
    cursor: pointer;
}

/* Contenedor de imagen para permitir overlay de botón */
.image-container {
    position: relative;
}

/* Botón de favorito posicionado sobre la imagen */
.fav-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 50%;
}
</style>