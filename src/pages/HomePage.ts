import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "../pages/Basepage";

export class HomePage extends BasePage {
  private readonly headers: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    super(page);
    this.headers = page.locator("h2");
    this.logoutLink = page.locator("(//a[text()='Logout'])[2]");
  }

  async getHomePageTitle(): Promise<String> {
    return await this.page.title();
  }

  async getHomePageheaders(): Promise<string[]> {
    let headersList = await this.headers.allInnerTexts();
    return headersList;
  }

  // async isLogoutLinkAvailable() {
  //   return await this.logoutLink.isVisible();
  // }

  async isLogoutLinkAvailable(): Promise<boolean> {
    try {
      await this.logoutLink.waitFor({ state: "visible", timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async doSearch(searchText: string) {
    console.log(`Searching for the product :${searchText}`);
    await this.searchBar.fill(searchText);
    await this.searchIcon.click();
  }
}
