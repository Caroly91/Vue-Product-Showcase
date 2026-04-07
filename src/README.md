# Vue Product Showcase

Aplicación SPA (Single Page Application) desarrollada con Vue 3 que permite visualizar un catálogo de productos tecnológicos, filtrarlos y ver su detalle de forma dinámica.


## Tecnologías utilizadas

- Vue 3
- Vue Router
- Vuex
- Axios
- Vuetify
- Jest (pruebas unitarias)
- Cypress (pruebas end-to-end)


## Instalación

1. Clonar el repositorio:

git clone https://github.com/TU-USUARIO/product-showcase.git

2. Ingresar al proyecto:

cd product-showcase

3. Instalar dependencias:

npm install

4. Ejecutar la aplicación:

npm run serve

La aplicación estará disponible en:
http://localhost:8080



## Pruebas

### Pruebas unitarias (Jest)

Ejecutar:

npm run test:unit

Se validan:
- Renderizado del componente ProductCard
- Manejo de errores en la vista de productos

---

### Pruebas end-to-end (Cypress)

Ejecutar:

npm run test:e2e

Se valida:
- Navegación a catálogo de productos
- Búsqueda de productos mediante input


## Estructura del proyecto

src/
 ├── components/
 │    └── AppCarrito.vue
 │    └── AppFooter.vue
 │    └── AppHeader.vue
 │    └── ProductCard.vue
 ├── views/
 │    ├── HomeView.vue
 │    ├── FavoritosView.vue
 │    └── CarritoView.vue
 │    ├── ProductsView.vue
 │    └── ProductDetailView.vue
 ├── store/
 │    └── modules/products.js
 │    └── index.js
 ├── router/
 │    └── index.js
 ├── App.vue
 ├── main.js
 ├── plugins/
 │    └── vuetify.js


## Funcionalidades principales

- Visualización de catálogo de productos
- Filtro por búsqueda
- Filtro por categoría
- Vista de detalle de producto
- Agregar productos al carrito
- Navegación SPA con Vue Router
- Gestión de estado con Vuex


##  Decisiones técnicas

- Se utilizó Vuex para centralizar el estado y facilitar la escalabilidad.
- Vuetify fue seleccionado para lograr una interfaz moderna, consistente y responsive.
- Axios permite consumir la API de forma eficiente.
- Se implementaron pruebas automatizadas para asegurar calidad del código.



##  Consideraciones

- La prueba end-to-end presenta un detalle menor de configuración, sin embargo, la funcionalidad principal se encuentra operativa y validada manualmente.
- El proyecto está preparado para futuras mejoras y escalabilidad.


##  Evidencias

Se incluyen capturas y/o grabación del funcionamiento del sistema:
- Navegación entre vistas
- Filtrado de productos
- Ejecución de pruebas


## Autora

Carol Moreno Plaza  
Frontend Trainee

---

##  Proyecto de portafolio

Este proyecto demuestra:

- Desarrollo de aplicaciones SPA con Vue
- Uso de arquitectura modular por componentes
- Gestión de estado global con Vuex
- Consumo de APIs REST
- Implementación de pruebas unitarias y e2e
- Uso de librerías UI profesionales