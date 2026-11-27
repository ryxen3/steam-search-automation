const { extractGame } = require('../support/game-data');

const ROWS = 'a.search_result_row';

class SteamSearchPage {
  open() {
    cy.visit('/');
  }

  search(term) {
    // find the visible search bar, clear any old text,type and submit
    cy.get('input[placeholder="Search the store"]')
      .filter(':visible')
      .first()
      .clear()
      .type(`${term}{enter}`);

    // wait for the search results page to load with the new term
    cy.get('#term').should('have.value', term);
    cy.get(ROWS).should('have.length.greaterThan', 0);
  }

  results() {
    // grab all result rows and convert each DOM element into a page object
    return cy.get(ROWS).then(rows => Array.from(rows).map(extractGame));
  }
}

module.exports = SteamSearchPage;