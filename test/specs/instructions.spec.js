const PAGE = 'https://testsheepnz.github.io/random-game-instructions.html';

describe('Number Game instructions page', () => {
    beforeEach(async () => {
        await browser.url(PAGE);
    });

    it('has the instructions title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('Instructions'));
    });

    it('shows the main heading', async () => {
        await expect($('h1=Instructions for The Number Game')).toBeDisplayed();
    });

    it('opens the game from the Play The Game link', async () => {
       
        const playLink = $('.intro-text a[href$="random-number.html"]');

        await expect(playLink).toBeClickable();
        await playLink.click();
        await expect(browser).toHaveUrl(expect.stringContaining('random-number.html'));
    });
});