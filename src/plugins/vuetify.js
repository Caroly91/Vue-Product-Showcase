// Importa los estilos base de Vuetify
import 'vuetify/styles'

// Función para crear la instancia de Vuetify
import { createVuetify } from 'vuetify'

// Importa todos los componentes y directivas de Vuetify
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Función para obtener el tema guardado en localStorage
// Si no existe o hay un error, retorna 'light' por defecto
const getSavedTheme = () => {
  try {
    return localStorage.getItem('theme') || 'light'
  } catch (e) {
    return 'light'
  }
}

// Crea y exporta la instancia de Vuetify
export default createVuetify({
  components, // Todos los componentes de Vuetify disponibles
  directives, // Todas las directivas de Vuetify disponibles

  theme: {
    // Define el tema por defecto basado en el guardado en localStorage
    defaultTheme: getSavedTheme(), // Esto permite mantener el tema claro/oscuro al recargar la página
  }
})