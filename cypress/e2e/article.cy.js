import HomePage from '../pages/HomePage';
import EditorPage from '../pages/EditorPage';
import ArticlePage from '../pages/ArticlePage';

describe('Article tests', () => {
  beforeEach(() => {
    cy.login();
  });

  it('User can create a new article', () => {
    cy.fixture('article').then((article) => {
      const title = `${article.title} ${Date.now()}`;

      HomePage.openNewArticle();

      EditorPage.createArticle(
        title,
        article.description,
        article.body,
        article.tag
      );

      ArticlePage.verifyArticleTitle(title);
      ArticlePage.verifyArticleActionsVisible();

      ArticlePage.deleteArticle();
    });
  });
});