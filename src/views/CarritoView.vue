<template>
    <v-container>
        <!-- Título de la página -->
        <h1 class="text-h4 mb-4">Mi Carrito</h1>

        <!-- Mensaje si el carrito está vacío -->
        <v-alert v-if="carrito.length === 0" type="info">
            Tu carrito está vacío
        </v-alert>

        <!-- Lista de productos en el carrito -->
        <v-row v-else>
            <v-col v-for="item in carrito" :key="item.id" cols="12" sm="6" md="4">
                <v-card>
                    <!-- Imagen del producto -->
                    <v-img :src="item.imagen" height="200" cover></v-img>

                    <!-- Nombre del producto -->
                    <v-card-title>
                        {{ item.nombre }}
                    </v-card-title>

                    <!-- Precio unitario -->
                    <v-card-subtitle>
                        Precio unitario: ${{ item.precio }}
                    </v-card-subtitle>

                    <v-card-text>
                        <div class="d-flex align-center justify-space-between">
                            <!-- Controles para aumentar/disminuir cantidad -->
                            <div class="d-flex align-center">
                                <v-btn icon @click="restar(item.id)">
                                    <v-icon>mdi-minus</v-icon>
                                </v-btn>

                                <span class="mx-2">{{ item.cantidad }}</span>

                                <v-btn icon @click="sumar(item.id)">
                                    <v-icon>mdi-plus</v-icon>
                                </v-btn>
                            </div>

                            <!-- Subtotal del producto -->
                            <strong>
                                ${{ item.precio * item.cantidad }}
                            </strong>
                        </div>
                    </v-card-text>

                    <!-- Botón eliminar producto -->
                    <v-card-actions>
                        <v-btn color="red" variant="text" @click="eliminar(item.id)">
                            Eliminar
                        </v-btn>
                    </v-card-actions>

                </v-card>
            </v-col>
        </v-row>

        <!-- Sección de total y acciones generales -->
        <v-divider class="my-4"></v-divider>

        <div v-if="carrito.length > 0" class="d-flex justify-end align-center">
            <!-- Total general del carrito -->
            <h3 class="mr-4">Total: ${{ totalPrecio }}</h3>

            <!-- Botones de acciones -->
            <v-btn color="red" variant="text" @click="vaciar">
                Vaciar carrito
            </v-btn>

            <v-btn color="primary" @click="$router.push('/products')">
                Seguir comprando
            </v-btn>

            <v-btn color="green" class="ml-2">
                Comprar
            </v-btn>
        </div>
    </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

// Estado del carrito desde Vuex
const carrito = computed(() => store.state.carrito)

// Getter para calcular el total del carrito
const totalPrecio = computed(() =>
    store.getters.totalPrecio.toFixed(2)
)

// Mutaciones para eliminar o vaciar productos del carrito
const eliminar = (id) => store.commit('eliminarProducto', id)
const vaciar = () => store.commit('vaciarCarrito')

// Funciones para aumentar o disminuir cantidad de un producto
const sumar = (id) => {
    const item = carrito.value.find(p => p.id === id)
    if (item) {
        // Reutiliza la mutación 'agregarProducto' para incrementar la cantidad
        store.commit('agregarProducto', item)
    }
}

const restar = (id) => {
    const item = carrito.value.find(p => p.id === id)
    if (item && item.cantidad > 1) {
        // Disminuye la cantidad directamente
        item.cantidad--
    } else {
        // Si solo queda 1, eliminar del carrito
        eliminar(id)
    }
}
</script>