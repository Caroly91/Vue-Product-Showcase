// Importa createStore de Vuex para crear el store global
import { createStore } from 'vuex'

// Importa el módulo de productos
import products from './modules/products'

// Crear y exportar el store principal
export default createStore({
  // Estado global
  state: {
    // Inicializa el carrito y favoritos desde localStorage si existen, sino vacíos
    carrito: JSON.parse(localStorage.getItem('carrito')) || [],
    favoritos: JSON.parse(localStorage.getItem('favoritos')) || []
  },

  // Getters: funciones que permiten acceder a información derivada del estado
  getters: {
    // Número total de ítems en el carrito
    totalItems: state => state.carrito.length,

    // Total del precio del carrito multiplicando cantidad por precio de cada producto
    totalPrecio: state =>
      state.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0),

    // Retorna la lista de productos favoritos
    favoritos: state => state.favoritos
  },

  // Mutations: funciones que modifican directamente el estado
  mutations: {
    // Agrega un producto al carrito
    agregarProducto(state, producto) {
      // Verifica si el producto ya existe en el carrito
      const existe = state.carrito.find(p => p.id === producto.id)
      if (existe) {
        // Si existe, aumenta la cantidad
        existe.cantidad += 1
      } else {
        // Si no existe, agrega el producto con cantidad 1
        state.carrito.push({ ...producto, cantidad: 1 })
      }
      // Actualiza el localStorage
      localStorage.setItem('carrito', JSON.stringify(state.carrito))
    },

    // Elimina un producto del carrito por id
    eliminarProducto(state, id) {
      state.carrito = state.carrito.filter(p => p.id !== id)
      localStorage.setItem('carrito', JSON.stringify(state.carrito))
    },

    // Vacía todo el carrito
    vaciarCarrito(state) {
      state.carrito = []
      localStorage.setItem('carrito', JSON.stringify(state.carrito))
    },

    // Agregar o quitar un producto de favoritos
    toggleFavorito(state, producto) {
      // Verifica si el producto ya está en favoritos
      const existe = state.favoritos.find(p => p.id === producto.id)

      if (existe) {
        // Si existe, lo elimina
        state.favoritos = state.favoritos.filter(p => p.id !== producto.id)
      } else {
        // Si no existe, lo agrega
        state.favoritos.push(producto)
      }

      // Actualiza localStorage
      localStorage.setItem('favoritos', JSON.stringify(state.favoritos))
    }
  },

  // Actions: para operaciones asíncronas (aún no se usan aquí)
  actions: {},

  // Módulos: separa la lógica de productos en otro módulo
  modules: {
    products
  }
})