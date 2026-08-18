import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ClickPage extends BasePage {
  protected readonly path = '/click';

  readonly badButton: Locator;

  constructor(page: Page) {
    super(page);
    this.badButton = page.getByRole('button', { name: 'Button That Ends Test' });
  }

  async click(): Promise<void> {
    await this.badButton.click();
  }
}
