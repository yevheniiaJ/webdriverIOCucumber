Feature: Login process

  Scenario Outline: As a user, I can log into the saucedemo website
    Given User is located on the main page of saucedemo website
    When User clicks "Login" button
    Then User should see a flash message saying <message>

    Examples:
      | message                        |
      | Epic sadface: Username is required |
