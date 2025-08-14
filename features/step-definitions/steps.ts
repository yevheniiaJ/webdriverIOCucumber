import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

import LoginPage from '../pageobjects/login.page';
import SecurePage from '../pageobjects/secure.page';



Given('User is located on the main page of saucedemo website', async () => {
    await LoginPage.open()
});


When('User clicks "Login" button', async () => {
    await LoginPage.btnSubmit.click();
});

Then(/^User should see a flash message saying (.+)$/, async (message: string) => {
    await expect(SecurePage.flashAlert).toBeExisting();
    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message));
});

