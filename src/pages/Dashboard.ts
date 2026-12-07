import { type Locator, type Page } from '@playwright/test';

export class Dashboard {
  readonly page: Page;
  readonly swagLabs: Locator;
  readonly sauceLabsBackpack: Locator;
  readonly inventoryItemSauceLabsBackpack: Locator;
  readonly addToCartSauceLabs: Locator;
  readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.swagLabs = page.getByText("Swag Labs");
    this.sauceLabsBackpack = page.getByText("Sauce Labs Backpack");
    this.inventoryItemSauceLabsBackpack = page.getByTestId("inventory-item-sauce-labs-backpack-img").or(page.getByRole("img", { name: "Sauce Labs Backpack" })).or(page.getByAltText("Sauce Labs Backpack"));
    this.addToCartSauceLabs = page.getByTestId("add-to-cart-sauce-labs-backpack").or(page.locator("#add-to-cart-sauce-labs-backpack")).or(page.locator("[name=\"add-to-cart-sauce-labs-backpack\"]"));
    this.shoppingCartLink = page.getByTestId("shopping-cart-link").or(page.getByRole("button", { name: "Cart, empty" }));
  }

  async goto() {
    await this.page.goto("https://www.saucedemo.com/inventory.html");
  }

  async Dashboard() {
    await this.swagLabs
  }
}
