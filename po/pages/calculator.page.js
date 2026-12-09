const BasePage = require('./base.page');
const Modal = require('../components/modal.component');

class CalculatorPage extends BasePage {
    constructor() {
        super('/BasicCalculator.html');

        this.aboutModal = new Modal('#aboutModal');
        this.termsModal = new Modal('#termsModal');
    }

    get firstNumber() { return $('#number1Field'); }
    get secondNumber() { return $('#number2Field'); }
    get operation() { return $('#selectOperationDropdown'); }
    get calculateButton() { return $('#calculateButton'); }
    get answer() { return $('#numberAnswerField'); }
    get integersOnly() { return $('#integerSelect'); }
    get clearButton() { return $('[data-testid="clearButton"]'); }

    get aboutLink() { return $('=About'); }
    get termsLink() { return $('*=Terms'); }

    async calculate(a, b, operation) {
        await this.firstNumber.setValue(a);
        await this.secondNumber.setValue(b);
        await this.operation.selectByVisibleText(operation);
        await this.calculateButton.click();
    }
    async clear() {
        await this.clearButton.waitForEnabled(); // Чекаємо, поки кнопка стане активною
        await this.clearButton.click();
    }
}

module.exports = CalculatorPage;