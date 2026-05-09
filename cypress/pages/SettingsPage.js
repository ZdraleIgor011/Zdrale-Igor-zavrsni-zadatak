import { selectors } from '../selectors/selectors';

class SettingsPage {
  updateBio(bioText) {
    cy.get(selectors.settings.bioInput).clear().type(bioText);
    cy.get(selectors.settings.updateButton).contains('Update Settings').click();
  }

  logout() {
    cy.get(selectors.settings.logoutButton).contains('Or click here to logout.').click();
  }

  verifySettingsPage() {
    cy.contains('h1', 'Your Settings').should('be.visible');
  }
}

export default new SettingsPage();