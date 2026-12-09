const BasePage = require('./base.page');

class InstructionsPage extends BasePage {
  constructor() {
    super('/random-game-instructions.html');
  }

  get mainHeading() { return $('h1=Instructions for The Number Game'); }
  get playLink() { return $('.intro-text a[href$="random-number.html"]'); }
}

module.exports = InstructionsPage;