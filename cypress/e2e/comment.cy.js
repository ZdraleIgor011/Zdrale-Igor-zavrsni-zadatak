import HomePage from '../pages/HomePage';
import EditorPage from '../pages/EditorPage';
import ArticlePage from '../pages/ArticlePage';

describe('Comment tests', () => {
  beforeEach(() => {
    cy.login();
  });

  it('User can add a comment to an article', () => {
    cy.fixture('article').then((article) => {
      const title = `${article.title} ${Date.now()}`;
      const comment = `Test comment ${Date.now()}`;

      HomePage.openNewArticle();

      EditorPage.createArticle(
        title,
        article.description,
        article.body,
        article.tag
      );

      ArticlePage.verifyArticleTitle(title);
      ArticlePage.addComment(comment);
      ArticlePage.verifyComment(comment);

      ArticlePage.deleteArticle();
    });
  });
});