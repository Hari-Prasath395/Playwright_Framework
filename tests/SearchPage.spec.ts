import { test, expect } from "../src/fixtures/pageFixtures";

test.beforeEach(async ({ loginPage }) => {
  // Navigate to the Login page
  await loginPage.goToLoginPage();
  await loginPage.LoginToApplication(
    process.env.USER_NAME!,
    process.env.PASSWORD!,
  );
});

test("Verify Search Functionality Header test", async ({
  homePage,
  searchResultsPage,
}) => {
  await homePage.doSearch("macbook");
  let searchHeader = await searchResultsPage.getSearchResultsPageHeader();
  expect(searchHeader).toContain("Search - macbook");
});

test("Verify Search Functionality results count", async ({
  homePage,
  searchResultsPage,
}) => {
  await homePage.doSearch("macbook");
  let searchResultsCount = await searchResultsPage.getSearchResultsCount();
  expect(searchResultsCount).toBeGreaterThan(0);
});

test("Verify clicking on product lands me to Product info page", async ({
  homePage,
  searchResultsPage,
  page,
}) => {
  await homePage.doSearch("macbook");
  await searchResultsPage.selectAndClickProduct("MacBook Air");
  expect(page).toHaveTitle("MacBook Air");
});
