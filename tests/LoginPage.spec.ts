import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage } from "src/pages/HomePage";

// Declare LoginPage object
let lp: LoginPage;
let homePage: HomePage;

// beforeEach executes before every test case
test.beforeEach(async ({ page }) => {
  lp = new LoginPage(page);

  // Navigate to the Login page
  await lp.goToLoginPage();
  homePage = new HomePage(page);
});

// Test Case 1: Verify Login Page Title
test("Verify Login Page Title", async () => {
  let title = await lp.getLoginPageTitle();

  // Verify the expected page title
  expect(title).toBe("Account Login");
});

// Test Case 2: Verify Forgot Password Link
test("Verify Forgot Password Link is Available", async () => {
  let isAvailable = await lp.isForgotPwdLinkAvailable();

  // Verify that the Forgot Password link exists
  expect(isAvailable).toBeTruthy();
});

// Test Case 3: Verify User Login
test("Verify User Login", async () => {
  let title = await lp.LoginToApplication(
    "hariiprasathh395@gmail.com",
    "H@ri7395",
  );

  //Assert

  let flag: boolean = await homePage.isLogoutLinkAvailable();
  expect(flag).toBeTruthy();
});
