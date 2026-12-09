const BasePage = require('./base.page');

class GamePage extends BasePage {
  constructor() {
    super('/random-number.html');
  }

  get buildDropdownOptions() { return $$('select option'); }
  get demoOption() { return $('select option[value="0"]'); }
  get instructionsLink() { return $('a[href$="random-game-instructions.html"]'); }
}

module.exports = GamePage;