import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AjaxDataPage extends BasePage {
  protected readonly path = '/ajax';

  readonly triggerButton: Locator;
  readonly loadedContent: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerButton = page.getByRole('button', { name: 'Button Triggering AJAX Request' });
    this.loadedContent = page.locator('.bg-success');
  }

  async triggerRequest(): Promise<void> {
    await this.triggerButton.click();
  }
}
