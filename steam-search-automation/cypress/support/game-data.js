// extract game details from a single search result row
function extractGame(row) {
  const text = sel => (row.querySelector(sel)?.textContent || '').trim();

  // review rating lives inside the tooltip HTML attribute
  const tooltip = row.querySelector('.search_reviewscore [data-tooltip-html]')
    ?.getAttribute('data-tooltip-html') || '';

  return {
    key: row.getAttribute('data-ds-itemkey'),
    name: text('.title'),
    platforms: [['win', 'Windows'], ['mac', 'macOS'], ['linux', 'Linux']]
      .filter(([cls]) => row.querySelector(`.search_platforms .${cls}`))
      .map(([, name]) => name),
    releaseDate: text('.search_released'),

    // keep rating label
    reviewSummary: tooltip.split('<br>')[0].trim(),

    // use final price
    price: text('.discount_final_price'),
  };
}

module.exports = { extractGame };