Feature: Game Instructions

  Background:
    Given I open the instructions page

  Scenario: Check the page title
    Then the page title should contain "Instructions"

  Scenario: Check the main heading
    Then the instructions heading should be visible

  Scenario: Play the game from instructions
    When I click the play game link
    Then I should be on the game page