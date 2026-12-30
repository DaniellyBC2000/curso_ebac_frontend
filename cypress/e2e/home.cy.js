/// <reference types ="cypress" />

describe('', () => {
    beforeEach(() => {
        cy.visit("https://ebac-agenda-contatos-tan.vercel.app/")
    })

    it('Precisa inserir um contato na agenda', () => {
        cy.get('[type="text"]').type('Danielly Castro')
        cy.get('[type="email"]').type('danielly@teste.br')
        cy.get('[type="tel"]').type('11111111111')
        cy.get('.adicionar').click()
        cy.wait(2000)
    })

    it('Precisa alterar um contato na agenda', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .edit').click()
        cy.get('[type="text"]').clear().type('Usuario Alterado')
        cy.get('[type="email"]').clear().type('alterado@teste.br')
        cy.get('[type="tel"]').clear().type('22222222222')
        cy.get('.alterar').click()
        cy.wait(2000)
    })

    it('Precisa remover um contato na agenda', () => {
        cy.get(':nth-child(2) > .sc-gueYoa > .delete').click()
    })
})