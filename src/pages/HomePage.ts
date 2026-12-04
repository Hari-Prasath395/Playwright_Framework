import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./Basepage";

export class HomePage extends BasePage {
  private readonly headers: Locator;
  private readonly logoutLink: Locator;
  private readonly searchIcon: Locator;
  private readonly searchBar: Locator;

  constructor(page: Page) {
    super(page);
    this.headers = page.locator("h2");
    this.logoutLink = page.locator("(//a[text()='Logout'])[2]");
    this.searchIcon = page.locator(
      "//button[@type='submit' and @class='btn btn-light btn-lg']",
    );
    this.searchBar = page.getByPlaceholder("Search");
  }

  async getHomePageTitle(): Promise<String> {
    return await this.page.title();
  }

  async getHomePageheaders(): Promise<string[]> {
    let headersList = await this.headers.allInnerTexts();
    return headersList;
  }

  async isLogoutLinkAvailable() {
    return await this.logoutLink.isVisible();
  }
}
