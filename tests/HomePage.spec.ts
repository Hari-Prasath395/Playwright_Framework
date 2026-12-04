import { test, expect } from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage";
import { HomePage } from "../src/pages/HomePage";

let lp: LoginPage;
let homePage: HomePage;

test.beforeEach(async ({ page }) => {
  lp = new LoginPage(page);

  // Navigate to the Login page
  await lp.goToLoginPage();
  await lp.LoginToApplication("hariiprasathh395@gmail.com", "H@ri7395");
  homePage = new HomePage(page);
});

test("Home page title test", async () => {
  let homePageTitle = await homePage.getHomePageTitle();
  expect(homePageTitle).toBe("My Account");
});

test("Home Page Logout link test", async () => {
  let isLogoutLinkAvailable = await homePage.isLogoutLinkAvailable();
  expect(isLogoutLinkAvailable).toBeTruthy();
});

test("Home Page Headers Test", async () => {
  let headers = await homePage.getHomePageheaders();
  expect.soft(headers).toHaveLength(3);
});
