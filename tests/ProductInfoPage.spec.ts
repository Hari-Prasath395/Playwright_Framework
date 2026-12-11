import { test, expect } from "../src/fixtures/pageFixtures";

test.beforeEach(async ({ loginPage }) => {
  // Navigate to the Login page
  await loginPage.goToLoginPage();
  await loginPage.LoginToApplication(
    process.env.USER_NAME!,
    process.env.PASSWORD!,
  );
});

test("Verify product images count", async ({
  homePage,
  searchResultsPage,
  productInfoPage,
}) => {
  await homePage.doSearch("Macbook");
  await searchResultsPage.selectAndClickProduct("MacBook Air");

  let imagesCount = await productInfoPage.getProductImagesCount();

  expect(imagesCount).toBeGreaterThan(0);
});

test("Verify product complete information details", async ({
  homePage,
  searchResultsPage,
  productInfoPage,
}) => {
  await homePage.doSearch("Macbook");
  await searchResultsPage.selectAndClickProduct("MacBook Air");
  let productInfo = await productInfoPage.getProductCompleteInfo();
  console.log(productInfo);

  expect.soft(productInfo.get("Brand")).toBe("Apple");
  expect.soft(productInfo.get("Product Code")).toBe("Product 17");
  expect.soft(productInfo.get("Reward Points")).toBe("700");
  expect.soft(productInfo.get("Availability")).toBe("In Stock");
  expect.soft(productInfo.get("Product Price")).toBe("$1,202.00");
});

test("Check if Logo is available on the Product Info page", async ({
  productInfoPage,
}) => {
  let logoVisible = await productInfoPage.isLogoVisible();
  expect(logoVisible).toBeTruthy();
});

test("Check total footer count on the Product Info page", async ({
  productInfoPage,
}) => {
  let footersCount = await productInfoPage.getPageFootersCount();
  expect(footersCount).toBe(15);
});
