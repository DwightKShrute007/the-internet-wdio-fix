import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";

import BasicAuthPage from "../pageobjects/basic_auth.page.js";

When(
  /^I use basic auth to login with (\w+) and (.+)$/,
  async (username, password) => {
    await BasicAuthPage.login(username, password);
  },
);

Then(/^I should see a paragraph saying (.+)$/, async (message) => {
  const paragraph = BasicAuthPage.message;
  if (message.toLowerCase().includes("congratulations")) {
    await paragraph.waitForDisplayed({ timeout: 5000 });
    await expect(paragraph).toHaveTextContaining(message);
  } else {
    await expect(paragraph).not.toBeExisting();
  }
});
