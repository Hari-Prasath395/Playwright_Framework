# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: HomePage.spec.ts >> Home Page Headers Test @sanity
- Location: tests/HomePage.spec.ts:22:1

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/en-gb?route=account/login", waiting until "load"

```

# Test source

```ts
  1  | import { Page, Locator } from "@playwright/test";
  2  | import { BasePage } from "./Basepage";
  3  | 
  4  | export class LoginPage extends BasePage {
  5  |   private readonly emailID: Locator;
  6  |   private readonly password: Locator;
  7  |   private readonly loginBtn: Locator;
  8  |   private readonly forgetPassword: Locator;
  9  |   private readonly loginErrorMessage: Locator;
  10 | 
  11 |   constructor(page: Page) {
  12 |     super(page);
  13 |     this.emailID = page.locator("#input-email");
  14 |     this.password = page.locator("#input-password");
  15 |     this.loginBtn = page.locator("//button[text()='Login']");
  16 |     this.forgetPassword = page.locator('(//a[text()="Forgotten Password"])[1]');
  17 |     this.loginErrorMessage = page.locator(
  18 |       ".alert.alert-danger.alert-dismissible",
  19 |     );
  20 |   }
  21 | 
  22 |   //Public Action methods
  23 | 
  24 |   async goToLoginPage() {
> 25 |     await this.page.goto("/en-gb?route=account/login");
     |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  26 |   }
  27 | 
  28 |   async getLoginPageTitle(): Promise<String> {
  29 |     return await this.page.title();
  30 |   }
  31 | 
  32 |   async isForgotPwdLinkAvailable(): Promise<Boolean> {
  33 |     return await this.forgetPassword.isVisible();
  34 |   }
  35 | 
  36 |   async LoginToApplication(username: string, password: string) {
  37 |     await this.emailID.fill(username);
  38 |     await this.password.fill(password);
  39 |     await this.loginBtn.click();
  40 |     await this.page.waitForTimeout(2000);
  41 |   }
  42 | 
  43 |   async loginPageErrorMessage(): Promise<string> {
  44 |     return await this.loginErrorMessage.innerText();
  45 |   }
  46 | }
  47 | 
```