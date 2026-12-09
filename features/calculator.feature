Feature: Basic calculator

  Background:
    Given I open the calculator page

  Scenario Outline: Calculate <first> <operation> <second>
    When I calculate "<first>" "<operation>" "<second>"
    Then the answer is "<result>"

    Examples:
      | first | operation   | second | result |
      | 2     | Add         | 3      | 5      |
      | 9     | Subtract    | 4      | 5      |
      | 4     | Multiply    | 5      | 20     |
      | 8     | Divide      | 2      | 4      |
      | ab    | Concatenate | cd     | abcd   |

  Scenario: Integers only gives a whole number
    When I tick the Integers only checkbox
    And I calculate "7" "Divide" "2"
    Then the answer has no decimal part

  Scenario: Clear removes the answer
    When I calculate "1" "Add" "1"
    And I press the Clear button
    Then the answer is ""

  Scenario: Open the About window
    When I open the About window
    Then the About window is displayed