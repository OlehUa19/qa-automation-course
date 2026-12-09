const CalculatorPage = require('../../po/pages/calculator.page');
const calculator = new CalculatorPage();

describe('Basic calculator page', () => {
  beforeEach(async () => {
    await calculator.open();
  });

  it('adds two numbers', async () => {
    await calculator.calculate('2', '3', 'Add');
    await expect(calculator.answer).toHaveValue('5');
  });

  it('multiplies two numbers', async () => {
    // Якщо хочеш використати XPath, як було в оригіналі, це можна зробити в Page Object, 
    // але логіка залишається однаковою:
    await calculator.calculate('4', '5', 'Multiply');
    await expect(calculator.answer).toHaveValue('20');
  });

  it('concatenates two strings', async () => {
    await calculator.calculate('ab', 'cd', 'Concatenate');
    await expect(calculator.answer).toHaveValue('abcd');
  });

  it('gives an integer result with "Integers only"', async () => {
    await calculator.integersOnly.click();
    await calculator.calculate('7', '2', 'Divide');
    const result = await calculator.answer.getValue();
    expect(result).not.toContain('.');
  });

  it('clears the answer field', async () => {
    await calculator.calculate('1', '1', 'Add');
    await expect(calculator.answer).toHaveValue('2');
    await expect(calculator.clearButton).toBeEnabled();
    await calculator.clearButton.click();
    await expect(calculator.answer).toHaveValue('');
  });

  it('opens the About window', async () => {
    await calculator.aboutLink.click();
    await expect(calculator.aboutModal.root).toBeDisplayed();
  });

  it('opens the Terms of Use window', async () => {
    await calculator.termsLink.click();
    await expect(calculator.termsModal.root).toBeDisplayed();
  });
});