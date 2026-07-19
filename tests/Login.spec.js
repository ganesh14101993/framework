import {test,expect}from '@playwright/test'

test('Login to Application',async({page})=>{
  
  
  await page.goto('/');
  await page.getByRole('link',{name:'Sign in'}).click();
  await page.locator("#email").fill(process.env.EMAIL);
  await page.locator("#passwd").fill(process.env.PASSWORD);
  await page.locator('#SubmitLogin').click();
  await expect(page).toHaveTitle("My account - Automation Practice");
  const user=await page.locator("//span[normalize-space()='Ganesh kande']").textContent();
  await expect(page.locator("//span[normalize-space()='Ganesh kande']")).toBeVisible();
  console.log(user);
  
})