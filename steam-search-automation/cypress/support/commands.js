// match the saved game by its Steam key and verify all fields are identical
Cypress.Commands.add('assertGameMatches', (expected, results) => {
  const actual = results.find(game => game.key === expected.key);
  expect(actual, `${expected.name} should match`).to.deep.equal(expected);
});