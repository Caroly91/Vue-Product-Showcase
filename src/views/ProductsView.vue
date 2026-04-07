<template>
    <div>
        <!-- Título principal de la página -->
        <h1 class="text-h4 mb-4">Catálogo de Productos</h1>

        <!-- FILTROS: búsqueda por texto y selección de categoría -->
        <v-row class="mb-4" align="center">
            <!-- BUSCADOR DE PRODUCTOS -->
            <v-col cols="12" md="8">
                <v-text-field v-model="busqueda" label="Buscar producto" prepend-inner-icon="mdi-magnify"
                    variant="outlined" clearable />
            </v-col>

            <!-- SELECT DE CATEGORÍA -->
            <v-col cols="12" md="4">
                <v-select v-model="categoria" :items="categorias" label="Filtrar por categoría" variant="outlined"
                    clearable />
            </v-col>
        </v-row>

        <!-- Mensaje de carga mientras se obtienen los productos -->
        <p v-if="loading">Cargando productos...</p>

        <!-- Mensaje de error si ocurre algún problema al cargar productos -->
        <p v-else-if="error">{{ error }}</p>

        <!-- Mensaje si no hay productos que coincidan con los filtros -->
        <p v-else-if="productosFiltrados.length === 0">
            No hay productos disponibles
        </p>

        <!-- Lista de productos filtrados -->
        <v-container v-else>
            <v-row>
                <!-- Itera sobre los productos filtrados y los muestra en tarjetas -->
                <v-col v-for="product in productosFiltrados" :key="product.id" cols="12" sm="6" md="4">
                    <!-- Componente ProductCard recibe la info del producto y emite evento para ir al detalle -->
                    <ProductCard :product="product" @ver-detalle="irADetalle" />
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script setup>
import ProductCard from '@/components/ProductCard.vue'
import { ref, computed, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

// Instancia del router para navegar entre rutas
const router = useRouter()

// Función para ir a la vista de detalle de un producto
const irADetalle = (id) => {
    router.push(`/products/${id}`)
}

// Instancia de Vuex para acceder al estado global
const store = useStore()

// VARIABLES DE FILTRO
const busqueda = ref('')    // Texto ingresado en el buscador
const categoria = ref('')   // Categoría seleccionada en el filtro

// ESTADO DESDE VUEX
const products = computed(() => store.getters['products/allProducts'])      // Todos los productos
const loading = computed(() => store.getters['products/productsLoading'])   // Estado de carga
const error = computed(() => store.getters['products/productsError'])       // Posible error

// LLAMAR A LA API al montar el componente
onMounted(() => {
    store.dispatch('products/fetchProducts')
})

/* CATEGORÍAS DINÁMICAS */
const categorias = computed(() => {
    const lista = products.value || []
    const cats = lista.map(p => p.category)       // Extrae solo las categorías de los productos
    return [...new Set(cats)]                     // Devuelve un array con categorías únicas
})

/* FILTRO DE PRODUCTOS */
const productosFiltrados = computed(() =>
    store.getters['products/filteredProducts'](   // Llama al getter que filtra productos
        busqueda.value,                           // Filtro por texto
        categoria.value                            // Filtro por categoría
    )
)
</script>

<style scoped>
.grid {
    display: grid;
    /* Define un grid */
    grid-template-columns: repeat(3, 1fr);
    /* 3 columnas de igual tamaño */
    gap: 16px;
    /* Espacio entre columnas */
}
</style>