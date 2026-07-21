import {test,expect}from '@playwright/test'
import {getUserData} from '../data/user.data.js'
import { LoginPage } from '../Pages/LoginPage.js'
test('Login to Application',async({page})=>{
  
  const loginPage =new LoginPage(page);
  const user=getUserData();
  await loginPage.navigate();
  await loginPage.clickOnSignIn();
  await loginPage.login(user.emailAddress, user.password);
  await loginPage.verifyLogin();
  
  
})