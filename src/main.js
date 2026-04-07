// Importa la función principal para crear la app de Vue
import { createApp } from 'vue'

// Componente raíz de la aplicación
import App from './App.vue'

// Importa el router para manejar las rutas de la SPA
import router from './router'

// Importa el store de Vuex para manejo de estado global
import store from './store'

// Importa Vuetify (librería UI) configurada en plugins/vuetify.js
import vuetify from './plugins/vuetify' // IMPORTANTE

// Importa los íconos de Material Design para Vuetify
import '@mdi/font/css/materialdesignicons.css'

// Crear la aplicación de Vue y aplicar plugins
createApp(App)
  .use(router)     // Usa el router para navegación
  .use(store)      // Usa Vuex para estado global
  .use(vuetify)    // Aplica Vuetify con los componentes y tema configurado
  .mount('#app')   // Monta la app en el elemento HTML con id="app"