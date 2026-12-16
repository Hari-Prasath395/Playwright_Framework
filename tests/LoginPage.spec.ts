import { json } from "stream/consumers";
import { test, expect } from "../src/fixtures/pageFixtures";
import { csvHelper } from "../src/utils/csvutils";
import { ExcelHelper } from "../src/utils/excelUtils";
import { JsonHelper } from "../src/utils/jsonUtils";
import path from "path";

// beforeEach executes before every test case
test.beforeEach(async ({ loginPage }) => {
  // Navigate to the Login page
  await loginPage.goToLoginPage();
});

// Test Case 1: Verify Login Page Title
test("Verify Login Page Title", async ({ loginPage }) => {
  const title = await loginPage.getLoginPageTitle();

  expect(title).toBe("Account Login");
});

// Test Case 2: Verify Forgot Password Link
test("Verify Forgot Password Link is Available", async ({ loginPage }) => {
  const isAvailable = await loginPage.isForgotPwdLinkAvailable();

  expect(isAvailable).toBeTruthy();
});

// Test Case 3: Verify User Login
test("Verify User Login @sanity", async ({ loginPage, homePage }) => {
  await loginPage.LoginToApplication(
    process.env.USER_NAME!,
    process.env.PASSWORD!,
  );

  const isLogoutAvailable = await homePage.isLogoutLinkAvailable();

  expect(isLogoutAvailable).toBeTruthy();
});

// ==========================================
// Negative Login Tests Using CSV
// ==========================================

const csvTestData = csvHelper.readCsv(
  path.join("src", "testData", "loginData.csv"),
);

for (const data of csvTestData) {
  test(`Negative Login - CSV - ${data.username}`, async ({ loginPage }) => {
    await loginPage.LoginToApplication(data.username, data.password);

    const errorMessage = await loginPage.loginPageErrorMessage();

    expect(errorMessage?.trim()).toBe(
      "Warning: No match for E-Mail Address and/or Password.",
    );
  });
}

// ==========================================
// Negative Login Tests Using Excel
// ==========================================

const excelTestData = ExcelHelper.readExcel(
  path.join("src", "testData", "LoginData.xlsx"),
);

for (const data of excelTestData) {
  test(`Negative Login - Excel - ${data.username}`, async ({ loginPage }) => {
    await loginPage.LoginToApplication(data.username, data.password);

    const errorMessage = await loginPage.loginPageErrorMessage();

    expect(errorMessage?.trim()).toBe(
      "Warning: No match for E-Mail Address and/or Password.",
    );
  });
}

// ==========================================
// Negative Login Tests Using Excel
// ==========================================

const jsonTestData = JsonHelper.readJson(
  path.join("src", "testData", "loginData.json"),
);

for (const data of jsonTestData) {
  test(`Negative Login - JSON - ${data.username}`, async ({ loginPage }) => {
    await loginPage.LoginToApplication(data.username, data.password);

    const errorMessage = await loginPage.loginPageErrorMessage();

    expect(errorMessage?.trim()).toBe(
      "Warning: No match for E-Mail Address and/or Password.",
    );
  });
}
