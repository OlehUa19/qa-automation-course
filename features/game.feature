Feature: The Number Game

  Background:
    Given I open the game page

  Scenario: Check the page title
    Then the page title should contain "The Number Game"

  Scenario Outline: Check the build dropdown options
    Then the dropdown should contain an option with value "<value>"

    Examples:
      | value |
      | 0     |
      | 1     |

  Scenario: Go back to instructions
    When I click the instructions link
    Then I should be on the instructions page