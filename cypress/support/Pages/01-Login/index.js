// apontando os elementos cadastrados no arquivo elements.js
const el = require('./elements').ELEMENTS
// ---------------------------------------------------------

class Login {

   acessarUrl(url) {            
      cy.visit(url)  // como defini no cypress.config.js, o baseUrl, não preciso chamar o elemento el.
   }
   // Dados para Novo usuário
   clicarLinkCadastro() {
      cy.get(el.linkCadastro).click()    
   }
   
  preencherUserNameSingup(SingupName) {  
      cy.get(el.campoSingupName).type(SingupName)                 
   }

   preencherEmailSingup(EmailSingup) {       
       cy.get(el.campoSingupEmail).type(EmailSingup)
   }
   clicarSignup() {
      cy.get(el.botaoSignup).click()      
   }
   // --------------------------------------------------
   // Dados para LOGIN existente
   preencherEmail(email1){
      cy.get(el.campoEmail).type(email1)
   }

   preencherSenha(senha1){
      cy.get(el.campoSenha).type(senha1)
   }
   clicarLogin(){
      cy.get(el.buttonLogin).click()
   }
   // ------------------------------------------

}

export default new Login()