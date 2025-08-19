const el = require('./elements2').ELEMENTS

class Cadastro {
    // campos nome e senha, virão preenchidos, pelo teste de Login
    preencherSenha(senha){        
        cy.get(el.campoPassword).type(senha)          
    }

    preencherFirstname(primeironome){
        cy.get(el.campoFirstname).type(primeironome)
    }
    
    preencherLastname(sobrenome){
        cy.get(el.campoLastname).type(sobrenome)
    }

    preencherAddress(endereco){
        cy.get(el.campoAddress).type(endereco)
    }

    preencherCountry(pais){
        cy.get(el.campoCountry).select(pais)
    }

    preencherState(estado){
        cy.get(el.campoState).type(estado)
    }

    preencherCity(cidade){
        cy.get(el.campoCity).type(cidade)
    }

    preencherCodepostal(cep){
        cy.get(el.campoCodepostal).type(cep)
    }
    
    preencherPhonenumber(telefone){
        cy.get(el.campoTel).type(telefone)
    }

    clicarCriarconta(){
        cy.get(el.buttonAdd).click()        
    }

    clicarContinuar(){
        cy.get(el.buttonCont).click()
    }

    clicarSair(){
        cy.get(el.buttonLogout).click()
    }
}

export default new Cadastro()