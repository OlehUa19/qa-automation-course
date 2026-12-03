const PAGE = 'https://testsheepnz.github.io/random-number.html';

describe('Number Game page', () => {
  beforeEach(async () => {
    await browser.url(PAGE);
  });

  it('has the right title', async () => {
    await expect(browser).toHaveTitle(expect.stringContaining('The Number Game'));
  });

  it('offers Demo and 13 builds to choose from', async () => {
    const options = await $$('select option');
    const buildOptions = [];

    for (const option of options) {
      const value = await option.getAttribute('value');
      if (value !== '-1') {
        buildOptions.push(option);
      }
    }
    expect(buildOptions).toHaveLength(14);

    await expect($('select option[value="0"]')).toHaveText('Demo');
  });

  it('goes back to the instructions page', async () => {
    await $('a[href$="random-game-instructions.html"]').click();
    await expect(browser).toHaveUrl(expect.stringContaining('random-game-instructions.html'));
  });
});