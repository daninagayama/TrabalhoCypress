// importando os dados da biblioteca que eu exportei do faker
import { faker } from '@faker-js/faker';

export function criarUsuario() {
  return {
        
    // Dados do login inicial
    campoSingupName: faker.person.fullName(),
    campoSingupEmail: faker.internet.email(),
    // demais campos
    campoPassword:  faker.internet.password(),
    campoFirstname: faker.person.firstName(),
    campoLastname: faker.person.lastName(),
    campoAddress: faker.location.streetAddress(),
    campoCountry: faker.location.country(),
    campoState: faker.location.state(),
    campoCity: faker.location.city(),
    campoCodepostal: faker.location.zipCode(),
    campoTel: faker.phone.number()    
  };
}