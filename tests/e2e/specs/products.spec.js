describe('Filtrado de productos', () => {

    it('el usuario busca y filtra productos', () => {

        // 1. Visitar la app
        cy.visit('/')

        // 2. Ir al catálogo
        cy.contains('Ver productos').click()

        // 3. Verificar que carga el catálogo
        cy.contains('Catálogo de Productos')

        // 4. Escribir en buscador
        cy.get('input').type('iphone')

        // 5. Verificar que aparecen resultados
        cy.contains('iphone', { matchCase: false })

    })

})