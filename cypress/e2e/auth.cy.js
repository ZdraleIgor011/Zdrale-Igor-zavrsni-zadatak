import LoginPage from '../pages/LoginPage';
import HomePage from '../pages/HomePage';

describe('Authentication tests', () => {
  it('User can login successfully', () => {
    cy.fixture('user').then((user) => {
      LoginPage.open();
      LoginPage.login(user.email, user.password);
      HomePage.verifyHomePage();
    });
  });

  it('Login page is opened from home page', () => {
    HomePage.open();
    HomePage.openSignIn();
    LoginPage.verifyLoginPage();
  });
});