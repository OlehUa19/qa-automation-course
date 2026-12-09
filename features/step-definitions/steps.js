const { Given, When, Then } = require('@wdio/cucumber-framework');
const CalculatorPage = require('../../po/pages/calculator.page');
const GamePage = require('../../po/pages/game.page');
const InstructionsPage = require('../../po/pages/instructions.page');

const calculator = new CalculatorPage();
const gamePage = new GamePage();
const instructionsPage = new InstructionsPage();

// ==========================================

Given('I open the calculator page', async () => {
    await calculator.open();
});

When('I calculate {string} {string} {string}', async (first, operation, second) => {
    await calculator.calculate(first, second, operation); // Зверни увагу на порядок аргументів!
});

When('I tick the Integers only checkbox', async () => {
    await calculator.integersOnly.click();
});

When('I press the Clear button', async () => {
    await calculator.clear();
});

When('I open the About window', async () => {
    await calculator.aboutLink.click();
});

Then('the answer is {string}', async (expected) => {
    await expect(calculator.answer).toHaveValue(expected);
});

Then('the answer has no decimal part', async () => {
    const result = await calculator.answer.getValue();
    expect(result).not.toContain('.');
});

Then('the About window is displayed', async () => {
    await expect(calculator.aboutModal.root).toBeDisplayed();
});

// ==========================================

Given('I open the game page', async () => {
    await gamePage.open();
});

When('I click the instructions link', async () => {
    await gamePage.instructionsLink.click();
});

Then('the dropdown should contain an option with value {string}', async (value) => {
    const option = await $(`select option[value="${value}"]`);
    await expect(option).toBeExisting();
});

Then('I should be on the instructions page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('random-game-instructions.html'));
});

// ==========================================

Given('I open the instructions page', async () => {
    await instructionsPage.open();
});

Then('the instructions heading should be visible', async () => {
    await expect(instructionsPage.mainHeading).toBeDisplayed();
});

When('I click the play game link', async () => {
    await instructionsPage.playLink.click();
});

Then('I should be on the game page', async () => {
    await expect(browser).toHaveUrl(expect.stringContaining('random-number.html'));
});

// ==========================================

Then('the page title should contain {string}', async (titleText) => {
    await expect(browser).toHaveTitle(expect.stringContaining(titleText));
});