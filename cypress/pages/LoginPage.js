import { selectors } from '../selectors/selectors';

class LoginPage {
  open() {
    cy.visit('/login');
  }

  login(email, password) {
    cy.get(selectors.login.emailInput).clear().type(email);
    cy.get(selectors.login.passwordInput).clear().type(password);
    cy.get(selectors.login.signInButton).click();
  }

  verifyLoginPage() {
    cy.contains('h1', 'Sign in').should('be.visible');
  }
}

export default new LoginPage();