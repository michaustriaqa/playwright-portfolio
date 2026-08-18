import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShadowDomPage extends BasePage {
  protected readonly path = '/shadowdom';

  readonly guidInput: Locator;
  readonly newButton: Locator;

  constructor(page: Page) {
    super(page);
    // Playwright locators pierce open shadow roots automatically, so no
    // special shadow-DOM API is needed to reach elements inside the host.
    this.guidInput = page.locator('input[type="text"]');
    this.newButton = page.getByRole('button', { name: /new/i });
  }

  async getGuidValue(): Promise<string> {
    return this.guidInput.inputValue();
  }

  async generateNewGuid(): Promise<void> {
    await this.newButton.click();
  }
}
