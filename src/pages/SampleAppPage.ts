import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SampleAppPage extends BasePage {
  protected readonly path = '/sampleapp';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly statusLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.statusLabel = page.locator('#loginstatus');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout(): Promise<void> {
    await this.loginButton.click();
  }
}
