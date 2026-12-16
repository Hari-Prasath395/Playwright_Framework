import { test, expect } from "../src/fixtures/pageFixtures";

test.beforeEach(async ({ loginPage }) => {
  // Navigate to the Login page
  await loginPage.goToLoginPage();
  await loginPage.LoginToApplication(
    process.env.USER_NAME!,
    process.env.PASSWORD!,
  );
});

test("Home page title test", async ({ homePage }) => {
  let homePageTitle = await homePage.getHomePageTitle();
  expect(homePageTitle).toBe("My Account");
});

test("Home Page Logout link test", async ({ homePage }) => {
  let isLogoutLinkAvailable = await homePage.isLogoutLinkAvailable();
  expect(isLogoutLinkAvailable).toBeTruthy();
});

test("Home Page Headers Test @sanity", async ({ homePage }) => {
  let headers = await homePage.getHomePageheaders();
  expect.soft(headers).toHaveLength(3);
});
