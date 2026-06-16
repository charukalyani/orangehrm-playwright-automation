// pages/PIMPage.ts

import { Page, expect } from '@playwright/test';

export class PIMPage {
  constructor(private page: Page) {}

  // Locators
  pimMenu = () => this.page.getByRole('link', { name: 'PIM' });

  addEmployeeBtn = () =>
    this.page.getByRole('link', { name: 'Add Employee' });

  firstName = () =>
    this.page.locator('input[name="firstName"]');

  lastName = () =>
    this.page.locator('input[name="lastName"]');

  saveBtn = () =>
    this.page.getByRole('button', { name: 'Save' });

  employeeId = () =>
    this.page.locator('form input').nth(4);

  async navigateToPIM() {
    await this.pimMenu().click();
  }

  async clickAddEmployee() {
    await this.addEmployeeBtn().click();
  }

  async addEmployee(firstName: string, lastName: string) {
    await this.firstName().fill(firstName);
    await this.lastName().fill(lastName);
    await this.saveBtn().click();
  }
}