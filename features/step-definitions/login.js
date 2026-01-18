import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";

import LoginPage from "../pageobjects/login.page.js";
import SecurePage from "../pageobjects/secure.page.js";

When(/^I login with (\w+) and (.+)$/, async (username, password) => {
  await LoginPage.login(username, password);
});

Then(/^I should see a flash message saying (.*)$/, async (message) => {
  const flash = SecurePage.flashAlert;
  if (message.toLowerCase().includes("secure area")) {
    await expect(browser).toHaveUrlContaining("/secure");
    await flash.waitForDisplayed({ timeout: 5000 });
    await expect(flash).toHaveTextContaining(message);
  } else {
    await expect(browser).toHaveUrlContaining("/login");
    await flash.waitForDisplayed({ timeout: 5000 });
    await expect(flash).toHaveTextContaining(message);
  }
});
