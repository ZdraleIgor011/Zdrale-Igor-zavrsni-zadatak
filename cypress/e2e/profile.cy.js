import HomePage from '../pages/HomePage';
import SettingsPage from '../pages/SettingsPage';

describe('Profile settings tests', () => {
  beforeEach(() => {
    cy.login();
  });

  it('User can update bio in settings', () => {
    const bioText = `Automation bio ${Date.now()}`;

    HomePage.openSettings();
    SettingsPage.verifySettingsPage();
    SettingsPage.updateBio(bioText);

    HomePage.verifyHomePage();
  });
});