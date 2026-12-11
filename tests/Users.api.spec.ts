import { test, expect } from "@playwright/test";

let Auth_Token = {
  Authorization:
    "Bearer gorest_H4SNrSekmFIrYzWS09bNsp8ecpEwMrAMUQ9wQxAzRlG0CQKGU",
};

test("Fetch All the users from the GoRest", async ({ request }) => {
  let response = await request.get("https://gorest.co.in/public/v2/users", {
    headers: Auth_Token,
  });

  console.log("********************");
  let rseBody = await response.json();
  console.log(rseBody);

  console.log(`Status code is : ${response.status()}`);
  console.log(`Status code is : ${response.statusText()}`);
});

test("Fetch single user from the GoRest", async ({ request }) => {
  let response = await request.get(
    "https://gorest.co.in/public/v2/users/8731971",
    {
      headers: Auth_Token,
    },
  );

  console.log("********************");
  let rseBody = await response.json();
  console.log(rseBody);

  console.log(`Status code is : ${response.status()}`);
  console.log(`Status code is : ${response.statusText()}`);
});

test("Create a new user for the GoRest API", async ({ request }) => {
  let userData = {
    name: "Hari API Automation",
    email: `HiTech${Date.now()}@gmail.com`,
    gender: "male",
    status: "active",
  };

  let response = await request.post("https://gorest.co.in/public/v2/users", {
    headers: Auth_Token,
    data: userData,
  });

  console.log("********************");
  let rseBody = await response.json();
  console.log(rseBody);

  console.log(`Status code is : ${response.status()}`);
  console.log(`Status code is : ${response.statusText()}`);
});

test("Update the user for the GoRest API", async ({ request }) => {
  let userData = {
    name: "Hari API Automation",
    email: `HiTech${Date.now()}@gmail.com`,
    gender: "male",
    status: "INactive",
  };

  let response = await request.put(
    "https://gorest.co.in/public/v2/users/8731971",
    {
      headers: Auth_Token,
      data: userData,
    },
  );

  console.log("********************");
  let rseBody = await response.json();
  console.log(rseBody);

  console.log(`Status code is : ${response.status()}`);
  console.log(`Status code is : ${response.statusText()}`);
});

test("Delete the created user for the GoRest API", async ({ request }) => {
  let response = await request.delete(
    "https://gorest.co.in/public/v2/users/8731971",
    {
      headers: Auth_Token,
    },
  );

  console.log(`Status code is : ${response.status()}`);
  console.log(`Status code is : ${response.statusText()}`);
});
