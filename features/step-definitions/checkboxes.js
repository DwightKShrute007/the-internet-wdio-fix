import { When, Then } from "@wdio/cucumber-framework";
import { expect } from "@wdio/globals";
import checkboxesPage from "../pageobjects/checkboxes.page.js";

When(/^I select checkbox (\d)$/, async function (num) {
  this.checkbox = await checkboxesPage.elements.checkbox(num);
  if (!(await this.checkbox.isSelected())) {
    await this.checkbox.click();
  }
});

Then(/^The checkbox should be checked$/, async function () {
  await expect(this.checkbox).toBeSelected();
});
