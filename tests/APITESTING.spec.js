const { test, expect,request} = require("@playwright/test");
const loginpayload = {
  userEmail: "vamsee50@gmail.com",
  userPassword: "Vamseekrishna@123",
};

test.beforeAll(async () => {        

  const apiContext = await request.newContext();
  const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
    data: loginpayload
  });
  
  expect(loginResponse.ok()).toBeTruthy();
  const loginResponseBody = await loginResponse.json();
  apiContext.token = loginResponseBody.token; // Store the token in the context for later use
});

 