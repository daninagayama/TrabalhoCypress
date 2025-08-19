// apontando os elementos cadastrados no arquivo elements.js
const el = require('./elements').ELEMENTS
// ---------------------------------------------------------

class Compras {

    clicarProdutos(){
        cy.get(el.linkProdutos).click()
    }

    clicarKids() {        
       cy.contains('a', 'Kids').should('be.visible').click()     
    }

    ClicarKidsdress(){        
        cy.get(el.linkKids).click()
    }

    VerProduto(){
        cy.get(el.verProduto).click()
    }

    AdicionarCarrinho(){
        cy.get(el.btnAddCar).click()
    }
    
    VerCarrinho(){        
        cy.get(el.buttonAdd).contains('View Cart').click()  // visualizar o carrinho 
    }

    // abaixo tá funcionando, mas vou clicar em ver produto primeiro
    ClicarChecarPedido(){
        cy.get(el.btnChecarPedido).click()        
    }

    ClicarFazerPedido(){
        cy.get(el.btnPedido).click()
    }    

    InformarNomeCartao(nomeUscartao){
        cy.get(el.nomeCartao).type(nomeUscartao)
    }

    InformarNumeroCartao(numCart){
        cy.get(el.numberCartao).type(numCart)
    }

    InfomarCvc(numCvc){
        cy.get(el.codCvc).type(numCvc)
    }

    InformarMesVencCart(mes){
        cy.get(el.vencMes).type(mes)        
    }
    InformarAnoVencCart(ano){
        cy.get(el.vencAno).type(ano)
    }

    RegistarPagto(cartaopg){
        cy.get(el.buttonConfpagar).click()
    }
}    

export default new Compras()