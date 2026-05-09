import { selectors } from '../selectors/selectors';

class ArticlePage {
  verifyArticleTitle(title) {
    cy.get(selectors.article.articleTitle).should('contain.text', title);
  }

  deleteArticle() {
    cy.contains('button', 'Delete Article').first().click();
  }

  addComment(comment) {
    cy.get(selectors.article.commentTextarea)
      .clear()
      .type(comment);

    cy.contains('button', 'Post Comment').click();
  }

  verifyComment(comment) {
    cy.get(selectors.article.commentCard).should('contain.text', comment);
  }

  verifyArticleActionsVisible() {
    cy.contains('Edit Article').should('be.visible');
    cy.contains('Delete Article').should('be.visible');
  }
}

export default new ArticlePage();