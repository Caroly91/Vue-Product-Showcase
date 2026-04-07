import { mount } from '@vue/test-utils'
import ProductsView from '@/views/ProductsView.vue'
import { createStore } from 'vuex'
import { createRouter, createWebHistory } from 'vue-router'

describe('ProductsView.vue', () => {

  it('muestra mensaje de error', async () => {

    // STORE COMPLETO (con TODOS los getters necesarios)
    const store = createStore({
      modules: {
        products: {
          namespaced: true,
          state: {
            products: [],
            loading: false,
            error: 'Error al cargar productos'
          },
          getters: {
            allProducts: state => state.products,
            productsLoading: state => state.loading,
            productsError: state => state.error,
            filteredProducts: () => () => []
          },
          actions: {
            fetchProducts: jest.fn()
          }
        }
      }
    })

    // ROUTER BIEN DEFINIDO
    const router = createRouter({
      history: createWebHistory(),
      routes: [
        { path: '/', component: { template: '<div>Home</div>' } }
      ]
    })

    const wrapper = mount(ProductsView, {
      global: {
        plugins: [store, router],
        stubs: {
          'v-container': true,
          'v-row': true,
          'v-col': true,
          'v-text-field': true,
          'v-select': true
        }
      }
    })

    await router.isReady()

    expect(wrapper.text()).toContain('Error al cargar productos')
  })

})