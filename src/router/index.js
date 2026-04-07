// Importa funciones necesarias de Vue Router
import { createRouter, createWebHistory } from 'vue-router'

// Importa las vistas principales de la aplicación
import HomeView from '../views/HomeView.vue'
import ProductsView from '@/views/ProductsView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'
import CarritoView from '@/views/CarritoView.vue'
import FavoritosView from '@/views/FavoritosView.vue'

// Definición de rutas
const routes = [
  {
    path: '/',           // Ruta principal (inicio)
    component: HomeView  // Renderiza el componente HomeView
  },
  {
    path: '/products',   // Ruta del catálogo de productos
    component: ProductsView
  },
  {
    path: '/products/:id', // Ruta dinámica para ver detalle de un producto
    component: ProductDetailView
  },
  {
    path: '/carrito',    // Ruta para la vista del carrito de compras
    name: 'Carrito',
    component: CarritoView
    // Alternativa: carga perezosa (lazy loading) para optimizar performance
    // component: () => import('@/views/CarritoView.vue')
  },
  {
    path: '/favoritos',  // Ruta para la vista de productos favoritos
    name: 'Favoritos',
    component: FavoritosView
  }
]

// Crear instancia del router con historial web (HTML5 History API)
const router = createRouter({
  history: createWebHistory(), // Permite URLs limpias sin #
  routes                       // Lista de rutas definidas arriba
})

// Exporta el router para usarlo en main.js
export default router