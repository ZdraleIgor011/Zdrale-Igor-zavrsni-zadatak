import LoginPage from '../pages/LoginPage';

Cypress.Commands.add('login', () => {
  cy.fixture('user').then((user) => {
    LoginPage.open();
    LoginPage.login(user.email, user.password);
  });
});

Cypress.Commands.add('generateArticleTitle', () => {
  return `Cypress Article ${Date.now()}`;
});