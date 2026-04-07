/* eslint-disable */
import axios from 'axios'

export default {
    // Permite que este módulo tenga su propio espacio en Vuex
    namespaced: true,

    // Estado local del módulo
    state: {
        products: [],    // Lista de productos obtenidos desde la API
        loading: false,  // Indicador de carga mientras se obtienen los productos
        error: null      // Mensaje de error si falla la petición
    },

    // Mutations: funciones que modifican directamente el estado
    mutations: {
        // Guarda los productos en el estado
        SET_PRODUCTS(state, products) { state.products = products },
        // Cambia el estado de carga
        SET_LOADING(state, value) { state.loading = value },
        // Guarda un mensaje de error
        SET_ERROR(state, error) { state.error = error }
    },

    // Actions: para operaciones asíncronas
    actions: {
        // Acción para obtener productos desde la API
        async fetchProducts({ commit }) {
            commit('SET_LOADING', true)  // Activa indicador de carga
            commit('SET_ERROR', null)    // Reinicia errores
            try {
                // Llama a dos endpoints de la API en paralelo: smartphones y laptops
                const [phones, laptops] = await Promise.all([
                    axios.get('https://dummyjson.com/products/category/smartphones'),
                    axios.get('https://dummyjson.com/products/category/laptops')
                ])

                // Combina los productos de ambos endpoints y asegura que cada producto tenga campos válidos
                const products = [...phones.data.products, ...laptops.data.products].map(p => ({
                    id: p.id,
                    title: p.title || 'Producto sin nombre',
                    category: p.category || 'Tecnología',
                    description: p.description || '',
                    price: p.price || 0,
                    thumbnail: p.images?.[0] || 'https://via.placeholder.com/300'
                }))

                // Guarda los productos en el estado
                commit('SET_PRODUCTS', products)
            } catch (err) {
                // Guarda mensaje de error si falla la petición
                commit('SET_ERROR', 'Error al cargar productos')
            } finally {
                // Desactiva indicador de carga
                commit('SET_LOADING', false)
            }
        }
    },

    // Getters: funciones que devuelven información derivada del estado
    getters: {
        allProducts: state => state.products,        // Devuelve todos los productos
        productsLoading: state => state.loading,    // Devuelve estado de carga
        productsError: state => state.error,        // Devuelve mensaje de error

        // GETTER ADICIONAL PARA FILTRADO DINÁMICO
        filteredProducts: (state) => (busqueda, categoria) => {
            let lista = state.products || []

            // FILTRO POR TEXTO
            if (busqueda && busqueda.trim()) {
                const texto = busqueda.toLowerCase()

                lista = lista.filter(p =>
                    (p.title || '').toLowerCase().includes(texto) ||
                    (p.description || '').toLowerCase().includes(texto)
                )
            }

            // FILTRO POR CATEGORÍA
            if (categoria) {
                lista = lista.filter(p => p.category === categoria)
            }

            // Devuelve la lista filtrada
            return lista
        }
    }
}