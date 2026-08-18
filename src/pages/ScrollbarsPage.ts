import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ScrollbarsPage extends BasePage {
  protected readonly path = '/scrollbars';

  readonly hidingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.hidingButton = page.locator('#hidingButton');
  }

  async clickHidingButton(): Promise<void> {
    await this.hidingButton.scrollIntoViewIfNeeded();
    await this.hidingButton.click();
  }
}
