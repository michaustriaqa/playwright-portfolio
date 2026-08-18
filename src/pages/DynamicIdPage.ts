import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DynamicIdPage extends BasePage {
  protected readonly path = '/dynamicid';

  readonly button: Locator;

  constructor(page: Page) {
    super(page);
    this.button = page.getByRole('button', { name: 'Button with Dynamic ID' });
  }

  async getButtonId(): Promise<string | null> {
    return this.button.getAttribute('id');
  }

  async click(): Promise<void> {
    await this.button.click();
  }
}
