// @ts-check
import { test, expect } from '@playwright/test';



test('has title', async ({ page }) => {
  await page.goto('/');

  await page.locator("//a[normalize-space()='Sign in']").click();
  await page.locator("#email").fill("ganeshbkande@gmail.com");
  await page.locator("#passwd").fill("Ganesh@123@");
  await page.locator('#SubmitLogin').click();
  await expect(page).toHaveTitle("My account - Automation Practice");
  const user=await page.locator("//span[normalize-space()='Ganesh kande']").textContent();
  await expect(page.locator("//span[normalize-space()='Ganesh kande']")).toBeVisible();
  console.log(user);
  
});


