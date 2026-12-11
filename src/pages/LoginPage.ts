import { Page, Locator } from "@playwright/test";
import { BasePage } from "./Basepage";

export class LoginPage extends BasePage {
  private readonly emailID: Locator;
  private readonly password: Locator;
  private readonly loginBtn: Locator;
  private readonly forgetPassword: Locator;
  private readonly loginErrorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.emailID = page.locator("#input-email");
    this.password = page.locator("#input-password");
    this.loginBtn = page.locator("//button[text()='Login']");
    this.forgetPassword = page.locator('(//a[text()="Forgotten Password"])[1]');
    this.loginErrorMessage = page.locator(
      ".alert.alert-danger.alert-dismissible",
    );
  }

  //Public Action methods

  async goToLoginPage() {
    await this.page.goto("/en-gb?route=account/login");
  }

  async getLoginPageTitle(): Promise<String> {
    return await this.page.title();
  }

  async isForgotPwdLinkAvailable(): Promise<Boolean> {
    return await this.forgetPassword.isVisible();
  }

  async LoginToApplication(username: string, password: string) {
    await this.emailID.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
    await this.page.waitForTimeout(2000);
  }

  async loginPageErrorMessage(): Promise<string> {
    return await this.loginErrorMessage.innerText();
  }
}
