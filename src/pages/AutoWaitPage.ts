import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AutoWaitPage extends BasePage {
  protected readonly path = '/auto_wait';

  readonly triggerButton: Locator;
  readonly newButton: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerButton = page.getByRole('button', { name: 'Button Triggering AJAX Request' });
    this.newButton = page.locator('#newButton');
  }

  /** Playwright auto-waits for #newButton to be visible, stable and enabled before clicking. */
  async triggerAndClickNewButton(): Promise<void> {
    await this.triggerButton.click();
    await this.newButton.click();
  }
}
