import { selectors } from '../selectors/selectors';

class EditorPage {
  fillArticle(title, description, body, tag) {
    cy.get(selectors.editor.titleInput).clear().type(title);
    cy.get(selectors.editor.descriptionInput).clear().type(description);
    cy.get(selectors.editor.bodyInput).clear().type(body);
    cy.get(selectors.editor.tagsInput).clear().type(tag);
  }

  publishArticle() {
    cy.contains('button', 'Publish Article').click();
  }

  createArticle(title, description, body, tag) {
    this.fillArticle(title, description, body, tag);
    this.publishArticle();
  }
}

export default new EditorPage();