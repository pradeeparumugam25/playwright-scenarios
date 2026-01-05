@smoke
Feature: Validate the functionalites of login page

@smoke
Scenario: validate the success login

Given navigate to login url
When enter user credentials
Then check the login success message
