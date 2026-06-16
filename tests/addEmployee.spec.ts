// tests/addEmployee.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';
import { generateEmployee } from '../utils/testData';

test('Add Employee', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const pimPage = new PIMPage(page);

  const employee = generateEmployee();

  await loginPage.navigate();

  await loginPage.login(
    'Admin',
    'admin123'
  );

  await pimPage.navigateToPIM();

  await pimPage.clickAddEmployee();

  await pimPage.addEmployee(
    employee.firstName,
    employee.lastName
  );

  await page.pause();

  await expect(page.locator('h6'))
    .toContainText('Personal Details');
});