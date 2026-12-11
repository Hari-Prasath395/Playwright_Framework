import { test, expect } from "../../src/fixtures/apiFixtures";

const Token = process.env.Auth_Token;
const AUTH_TOKEN = { Authorization: `Bearer ${Token}` };

let userId: number;

test.describe.serial("End to End API testing - Gorest API", () => {
  test("Get all the users from the Gorest API", async ({ apiHelper }) => {
    const response = await apiHelper.getRequest("/public/v2/users", AUTH_TOKEN);

    console.log(response.responseBody);
    expect(response.statusCode).toBe(200);
    expect(response.responseBody.length).toBeGreaterThan(0);
  });

  test("Create a new user from the Gorest API", async ({ apiHelper }) => {
    const userData = {
      name: "Hari API Automation",
      email: `HiTech${Date.now()}@gmail.com`,
      gender: "male",
      status: "active",
    };

    const response = await apiHelper.postRequest(
      "/public/v2/users",
      userData,
      AUTH_TOKEN,
    );

    console.log(response.responseBody);
    expect(response.statusCode).toBe(201);
    expect.soft(response.responseBody.name).toBe(userData.name);
    expect.soft(response.responseBody.gender).toBe(userData.gender);
    expect.soft(response.responseBody.status).toBe(userData.status);

    userId = response.responseBody.id;
    expect(userId).toBeDefined();
    console.log("The user id is : " + userId);
  });

  test("Update the user from the Gorest API", async ({ apiHelper }) => {
    const userData = {
      name: "Hari API Automation",
      email: `HiTech${Date.now()}@gmail.com`,
      gender: "male",
      status: "inactive",
    };

    const response = await apiHelper.updateRequest(
      `/public/v2/users/${userId}`,
      userData,
      AUTH_TOKEN,
    );

    console.log(response.responseBody);
    expect(response.statusCode).toBe(200);
    expect.soft(response.responseBody.name).toBe(userData.name);
    expect.soft(response.responseBody.gender).toBe(userData.gender);
    expect.soft(response.responseBody.status).toBe(userData.status);
  });

  test("Delete the already created user from the Gorest API", async ({
    apiHelper,
  }) => {
    const response = await apiHelper.deleteRequest(
      `/public/v2/users/${userId}`,
      AUTH_TOKEN,
    );

    expect(response.statusCode).toBe(204);
    expect(response.statusText).toBe("No Content");
  });

  test("Fetch already deleted user from the Gorest API", async ({
    apiHelper,
  }) => {
    const response = await apiHelper.getRequest(
      `/public/v2/users/${userId}`,
      AUTH_TOKEN,
    );

    console.log(response.responseBody);
    expect(response.statusCode).toBe(404);
  });
});
