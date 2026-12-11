import { test as baseTest } from "@playwright/test";
import { APIHelper } from "../api/apiHelper";
import process from "node:process";

type ApiFixtures = {
  apiHelper: APIHelper;
};

export const test = baseTest.extend<ApiFixtures>({
  apiHelper: async ({ request }, use) => {
    const apiHelper = new APIHelper(request, process.env.API_BASE_URL!);

    await use(apiHelper);
  },
});

export { expect } from "@playwright/test";
