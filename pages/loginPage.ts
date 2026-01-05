import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly userName: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#submit');
  }

  async enterCredentials(username:string, password: string) {
    await this.userName.fill(username);
    await this.password.fill(password);
  }
}