export const selectors = {
  navigation: {
    homeLink: 'a[href="/"]',
    signInLink: 'a[href="/login"]',
    signUpLink: 'a[href="/register"]',
    newArticleLink: 'a[href="/editor"]',
    settingsLink: 'a[href="/settings"]'
  },

  login: {
    emailInput: 'input[formcontrolname="email"]',
    passwordInput: 'input[formcontrolname="password"]',
    signInButton: 'button[type="submit"]'
  },

  register: {
    usernameInput: 'input[formcontrolname="username"]',
    emailInput: 'input[formcontrolname="email"]',
    passwordInput: 'input[formcontrolname="password"]',
    signUpButton: 'button[type="submit"]'
  },

  editor: {
    titleInput: 'input[formcontrolname="title"]',
    descriptionInput: 'input[formcontrolname="description"]',
    bodyInput: 'textarea[formcontrolname="body"]',
    tagsInput: 'input[placeholder="Enter tags"]',
    publishButton: 'button[type="button"]'
  },

  article: {
    articleTitle: 'h1',
    deleteArticleButton: '.btn-outline-danger',
    editArticleButton: '.btn-outline-secondary',
    commentTextarea: 'textarea[placeholder="Write a comment..."]',
    postCommentButton: 'button.btn-primary',
    commentCard: '.card'
  },

  settings: {
    usernameInput: 'input[formcontrolname="username"]',
    bioInput: 'textarea[formcontrolname="bio"]',
    updateButton: 'button[type="submit"]',
    logoutButton: '.btn-outline-danger'
  },

  home: {
    globalFeedTab: '.feed-toggle',
    articlePreview: '.article-preview',
    articleTitle: '.article-preview h1'
  }
};