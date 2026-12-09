const PAGE = 'https://testsheepnz.github.io/BasicCalculator.html';

async function calculate(a, b, operation) {
  await $('#number1Field').setValue(a);
  await $('#number2Field').setValue(b);
  await $('#selectOperationDropdown').selectByVisibleText(operation);
  await $('#calculateButton').click();
}

describe('Basic calculator page', () => {
  beforeEach(async () => {
    await browser.url(PAGE);
  });

  it('adds two numbers', async () => {
    await calculate('2', '3', 'Add');
    await expect($('#numberAnswerField')).toHaveValue('5');

  });

  it('multiplies two numbers', async () => {
    await $('//input[@id="number1Field"]').setValue('4');
    await $('//input[@id="number2Field"]').setValue('5');
    await $('//select[@id="selectOperationDropdown"]').selectByVisibleText('Multiply');
    await $('//input[@id="calculateButton"]').click();
    await expect($('//input[@id="numberAnswerField"]')).toHaveValue('20');
  });

  it('concatenates two strings', async () => {
    await calculate('ab', 'cd', 'Concatenate');
    await expect($('#numberAnswerField')).toHaveValue('abcd');
  });

  it('gives an integer result with "Integers only"', async () => {
    await $('#integerSelect').click();
    await calculate('7', '2', 'Divide');
    const result = await $('#numberAnswerField').getValue();
    expect(result).not.toContain('.');
  });

  it('clears the answer field', async () => {
    await calculate('1', '1', 'Add');
    await expect($('#numberAnswerField')).toHaveValue('2');
    await expect($('[data-testid="clearButton"]')).toBeEnabled();
    await $('[data-testid="clearButton"]').click();
    await expect($('#numberAnswerField')).toHaveValue('');
  });

  it('opens the About window', async () => {
    await $('=About').click();
    await expect($('#aboutModal')).toBeDisplayed();
  });

  it('opens the Terms of Use window', async () => {
    await $('*=Terms').click();
    await expect($('#termsModal')).toBeDisplayed();
  });
});