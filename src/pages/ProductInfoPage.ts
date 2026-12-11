import { Page, Locator } from "@playwright/test";
import { BasePage } from "./Basepage";

export class ProductInfoPage extends BasePage {
  private readonly productHeader: Locator;
  private readonly productImages: Locator;
  private readonly productMetaData: Locator;
  private readonly productPrice: Locator;
  private readonly map: Map<string, string>;

  constructor(page: Page) {
    super(page);
    this.productHeader = page.locator("h1");
    this.productImages = page.locator(
      "//div[@class='image magnific-popup']//img",
    );
    this.productMetaData = page.locator(
      "(//div[@class='col-sm']//ul[@class='list-unstyled'])[1]//li",
    );
    this.productPrice = page.locator("//ul[@class='list-unstyled']//li//h2");
    this.map = new Map<string, string>();
  }

  async getProductHeader(): Promise<string> {
    return await this.productHeader.innerText();
  }

  async getProductImagesCount(): Promise<number> {
    await this.productImages.first().waitFor({ state: "visible" });
    return await this.productImages.count();
  }

  async getProductMetaData() {
    await this.productMetaData.first().waitFor({ state: "visible" });
    let metaData = await this.productMetaData.allInnerTexts();
    for (let data of metaData) {
      let meta = data.split(":");
      let metaKey = meta[0];
      let metaValue = meta[1];
      this.map.set(metaKey.trim(), metaValue.trim());
    }
  }

  async getProductPricing() {
    let priceInfo = await this.productPrice.innerText();
    this.map.set("Product Price", priceInfo);
  }

  async getProductCompleteInfo(): Promise<Map<string, string>> {
    await this.getProductMetaData();
    await this.getProductPricing();
    return this.map;
  }
}
