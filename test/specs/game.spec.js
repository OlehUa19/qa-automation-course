const GamePage = require('../../po/pages/game.page');
const gamePage = new GamePage();

describe('Number Game page', () => {
  beforeEach(async () => {
    await gamePage.open();
  });

  it('has the right title', async () => {
    await expect(browser).toHaveTitle(expect.stringContaining('The Number Game'));
  });

  it('offers Demo and 13 builds to choose from', async () => {
    const options = await gamePage.buildDropdownOptions;
    const buildOptions = [];

    for (const option of options) {
      const value = await option.getAttribute('value');
      if (value !== '-1') {
        buildOptions.push(option);
      }
    }
    expect(buildOptions).toHaveLength(14);

    await expect(gamePage.demoOption).toHaveText('Demo');
  });

  it('goes back to the instructions page', async () => {
    await gamePage.instructionsLink.click();
    await expect(browser).toHaveUrl(expect.stringContaining('random-game-instructions.html'));
  });
});