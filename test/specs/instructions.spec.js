const InstructionsPage = require('../../po/pages/instructions.page');
const instructionsPage = new InstructionsPage();

describe('Number Game instructions page', () => {
    beforeEach(async () => {
        await instructionsPage.open();
    });

    it('has the instructions title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('Instructions'));
    });

    it('shows the main heading', async () => {
        await expect(instructionsPage.mainHeading).toBeDisplayed();
    });

    it('opens the game from the Play The Game link', async () => {
        await expect(instructionsPage.playLink).toBeClickable();
        await instructionsPage.playLink.click();
        await expect(browser).toHaveUrl(expect.stringContaining('random-number.html'));
    });
});