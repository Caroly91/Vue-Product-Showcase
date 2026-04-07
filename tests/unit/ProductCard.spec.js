import { mount } from '@vue/test-utils'
import ProductCard from '@/components/ProductCard.vue'
import { createStore } from 'vuex'

describe('ProductCard.vue', () => {

    it('recibe correctamente las props del producto', () => {

        const product = {
            id: 1,
            title: 'iPhone',
            category: 'smartphones',
            price: 999
        }

        const store = createStore({
            state: {},
            mutations: {
                agregarProducto: jest.fn(),
                toggleFavorito: jest.fn()
            }
        })

        const wrapper = mount(ProductCard, {
            props: { product },
            global: {
                plugins: [store],
                stubs: {
                    'v-card': true,
                    'v-img': true,
                    'v-card-title': true,
                    'v-card-subtitle': true,
                    'v-card-text': true,
                    'v-card-actions': true,
                    'v-btn': true,
                    'v-icon': true
                }
            }
        })

        //  VALIDAMOS LAS PROPS 
        expect(wrapper.props().product.title).toBe('iPhone')
        expect(wrapper.props().product.category).toBe('smartphones')
        expect(wrapper.props().product.price).toBe(999)
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

})