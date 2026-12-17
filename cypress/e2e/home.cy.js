describe('ReadMore Bookstore', () => {
  it('displays main title', () => {
    cy.visit('/');
    cy.contains('Онлайн-книгарня «ReadMore»').should('be.visible');
  });
});
