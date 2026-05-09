import { selectors } from '../selectors/selectors';

class RegisterPage {
  open() {
    cy.visit('/register');
  }

  register(username, email, password) {
    cy.get(selectors.register.usernameInput).clear().type(username);
    cy.get(selectors.register.emailInput).clear().type(email);
    cy.get(selectors.register.passwordInput).clear().type(password);
    cy.get(selectors.register.signUpButton).click();
  }

  verifyRegisterPage() {
    cy.contains('h1', 'Sign up').should('be.visible');
  }
}

export default new RegisterPage();