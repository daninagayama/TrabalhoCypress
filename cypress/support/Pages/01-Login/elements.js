// elementos da tela de LOGIN
export const ELEMENTS ={
    url: 'https://www.automationexercise.com/',
    linkCadastro: 'a[href="/login"]',  // INICIANDO O LOGIN/CADASTRO
    // Dados para cadastro NOVO
    campoSingupName:  'input[data-qa="signup-name"]', 
    campoSingupEmail: 'input[data-qa="signup-email"]',    
    botaoSignup: '[data-qa="signup-button"]',    
    // -------------------------------------------------
    // Dados para o LOGIN existente
    campoEmail: 'input[data-qa="login-email"]',
    campoSenha: 'input[data-qa="login-password"]',
    buttonLogin: 'button[data-qa="login-button"]'
    // -------------------------------------------------    
}