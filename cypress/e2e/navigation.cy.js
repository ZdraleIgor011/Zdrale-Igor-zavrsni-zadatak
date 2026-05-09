import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';

describe('Navigation tests', () => {
  it('User can navigate to Sign In page', () => {
    HomePage.open();
    HomePage.openSignIn();
    LoginPage.verifyLoginPage();
  });

  it('User can navigate to Sign Up page', () => {
    HomePage.open();
    HomePage.openSignUp();
    RegisterPage.verifyRegisterPage();
  });

  it('Global Feed is visible on home page', () => {
    HomePage.open();
    HomePage.verifyGlobalFeedVisible();
  });
});