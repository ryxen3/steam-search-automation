const SteamSearchPage = require('../pages/SteamSearchPage');

// making test structure
describe('Steam search', () => {
  it('stores first two Dota 2 results and verifies them', () => {
    const page = new SteamSearchPage();

    // environment variables loaded from cypress.env.json
    cy.env(['searchTerm', 'fixturePath']).then(({
      searchTerm = 'Dota 2',
      fixturePath = 'cypress/fixtures/storedGames.json',
    }) => {

      // page open and search
      page.open();
      page.search(searchTerm);

      //check results and save file
      page.results().then(results => {
        expect(results[0].name).to.eq(searchTerm);

        const firstGame = results[0];
        const secondGame = results[1];
        cy.writeFile(fixturePath, [firstGame, secondGame]);

        // search again and verify the 1st game
        page.search(firstGame.name);
        page.results().then(found => {
          cy.assertGameMatches(firstGame, found);
        });

        // search again and verify the 2nd game
        page.search(secondGame.name);
        page.results().then(found => {
          cy.assertGameMatches(secondGame, found);
        });
      });
    });
  });
});