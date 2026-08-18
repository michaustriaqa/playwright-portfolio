import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ClientSideDelayPage extends BasePage {
  protected readonly path = '/clientdelay';

  readonly triggerButton: Locator;
  readonly resultLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerButton = page.getByRole('button', {
      name: 'Button Triggering Client Side Processing',
    });
    this.resultLabel = page.locator('.bg-success');
  }

  async triggerProcessing(): Promise<void> {
    await this.triggerButton.click();
  }
}
