import { selectors } from '../selectors/selectors';

class HomePage {
  open() {
    cy.visit('/');
  }

  verifyHomePage() {
    cy.contains('a', 'conduit').should('be.visible');
  }

  openSignIn() {
    cy.get(selectors.navigation.signInLink).click();
  }

  openSignUp() {
    cy.get(selectors.navigation.signUpLink).click();
  }

  openNewArticle() {
    cy.get(selectors.navigation.newArticleLink).click();
  }

  openSettings() {
    cy.get(selectors.navigation.settingsLink).click();
  }

  openFirstArticle() {
    cy.get(selectors.home.articlePreview).first().click();
  }

  verifyGlobalFeedVisible() {
    cy.contains('Global Feed').should('be.visible');
  }
}

export default new HomePage();