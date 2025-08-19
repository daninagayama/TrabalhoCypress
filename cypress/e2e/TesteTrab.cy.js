///  <reference types='cypress:' />     
// -----  importando os element definidos  ------
// import cypress from 'cypress'
import Login from '../support/Pages/01-Login'
import Cadastro from '../support/Pages/02-Cadastro'
import Comprar from '../support/Pages/03-Compras'
import {criarUsuario} from '../support/Factories/CadastroUsuarios.js'
// ----------------------------------------------
  
describe('Conectando no site de compras', function() {

    // Coloquei o trecho abaixo, pois conforme estudo, vi que impede que o Cypress falhe por erros JS do site
    // estava dando falha > Unexpected token ')', na função Realizar compra
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false
    })

    before(function(){
       // trazendo os dados da massa de dados (arquivo: credenciaisFixtures.json)
       // carregará uma só fez, pois estou no before()
       cy.fixture('credenciaisFixture').then((dados)=>{
          this.credenciaisExt = dados
       })        
    })

    beforeEach(function()  {
       // Executa antes de CADA teste (it ...)    
       cy.clearCookies()
       cy.clearLocalStorage()          
       Login.acessarUrl('/')                            // como defini no cypress.config.js, o baseUrl, coloco só a / para a chamada do site       
       cy.url().should('include', 'automationexercise') // para validar a url que eu quero mesmo, localizando se o link é o automationexercise
       Login.clicarLinkCadastro()                       // logar na tela de login
    })

    const cadastrarUsuarioFaker = criarUsuario()

    it("Cadastro com sucesso",function()  {           
      // passando os dados do usuário/email             
      cy.get('input[data-qa="signup-name"]').type(cadastrarUsuarioFaker.campoSingupName)
      cy.get('input[data-qa="signup-email"]').type(cadastrarUsuarioFaker.campoSingupEmail)  
      Login.clicarSignup()   
      // preenchendo os dados para o cadastro novo          
      cy.get('input[data-qa="password"]').type(cadastrarUsuarioFaker.campoPassword)
      cy.get('input[data-qa="first_name"]').type(cadastrarUsuarioFaker.campoFirstname)
      cy.get('input[data-qa="last_name"]').type(cadastrarUsuarioFaker.campoLastname)
      cy.get('input[data-qa="address"]').type(cadastrarUsuarioFaker.campoAddress)
      cy.get('select[data-qa="country"]').type(cadastrarUsuarioFaker.campoCountry)
      cy.get('#state').type(cadastrarUsuarioFaker.campoState)
      cy.get('#city').type(cadastrarUsuarioFaker.campoCity)
      cy.get('#zipcode').type(cadastrarUsuarioFaker.campoCodepostal)
      cy.get('#mobile_number').type(cadastrarUsuarioFaker.campoTel)    
      Cadastro.clicarCriarconta()
      Cadastro.clicarContinuar()      
    })  

    it("Realizar compra", function()  {
      // Login.preencherEmail(this.credenciaisExt.users.emailLogin)
      // Login.preencherSenha(this.credenciaisExt.passwords.passLogin_valido)
      // Login.clicarLogin()

      Login.preencherUserNameSingup('Daniele Nagayama')
      Login.preencherEmailSingup('daninagayama@gmail.com')
      Login.clicarSignup()

      // Fazer um cadastro
      Cadastro.preencherSenha('Teste123456')
      Cadastro.preencherFirstname('Daniele')
      Cadastro.preencherLastname('Nagayama')
      Cadastro.preencherAddress('Avenida Leão de Juda, 124')
      Cadastro.preencherCountry('Israel')
      Cadastro.preencherState('SP')
      Cadastro.preencherCity('Mogi das Cruzes')
      Cadastro.preencherCodepostal('01234000')
      Cadastro.preencherPhonenumber('1123645896')
      Cadastro.clicarCriarconta()
      Cadastro.clicarContinuar()

      // Realizando um compra
      Comprar.clicarProdutos()
      Comprar.clicarKids()
      Comprar.ClicarKidsdress()           
      Comprar.VerProduto()
      Comprar.AdicionarCarrinho()
      Comprar.VerCarrinho()
      Comprar.ClicarChecarPedido()
      Comprar.ClicarFazerPedido()
      // efetuar o pagamento
      Comprar.InformarNomeCartao(this.credenciaisExt.cartaocredito.nomeCart)
      Comprar.InformarNumeroCartao(this.credenciaisExt.cartaocredito.numCartao)
      Comprar.InfomarCvc(this.credenciaisExt.cartaocredito.cCvc)      
      Comprar.InformarMesVencCart(this.credenciaisExt.cartaocredito.dtvencMes)
      Comprar.InformarAnoVencCart(this.credenciaisExt.cartaocredito.dtvencAno)
      Comprar.RegistarPagto()     
      cy.get('h2[class="title text-center"]').should('have.text','Order Placed!')
      // ------------------------------------------
    })    
  
 it("Cadastro com email/usuário já existente",function()  {      
      // passando os dados do usuário/email             
      Login.preencherUserNameSingup('Daniele Nagayama')
      Login.preencherEmailSingup('daninagayama@gmail.com')
      Login.clicarSignup()
    })

  it("Realizar Login com sucesso", function()  {

      Login.preencherUserNameSingup('Daniele Nagayama')
      Login.preencherEmailSingup('daninagayama@gmail.com')
      Login.clicarSignup()

      // Fazer um cadastro
      Cadastro.preencherSenha('Teste123456')
      Cadastro.preencherFirstname('Daniele')
      Cadastro.preencherLastname('Nagayama')
      Cadastro.preencherAddress('Avenida Leão de Juda, 124')
      Cadastro.preencherCountry('Israel')
      Cadastro.preencherState('SP')
      Cadastro.preencherCity('Mogi das Cruzes')
      Cadastro.preencherCodepostal('01234000')
      Cadastro.preencherPhonenumber('1123645896')
      Cadastro.clicarCriarconta()
      Cadastro.clicarContinuar()
      Cadastro.clicarSair()


      Login.preencherEmail(this.credenciaisExt.users.emailLogin)
      Login.preencherSenha(this.credenciaisExt.passwords.passLogin_valido)  
      Login.clicarLogin()      
    })

    it("Realizar Login com falha", function() {
      Login.preencherEmail(this.credenciaisExt.emailInvalido)
      Login.preencherSenha(this.credenciaisExt.passwords.passLogin_invalido)
      Login.clicarLogin()
    })
})
