import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HiddenLayersPage extends BasePage {
  protected readonly path = '/hiddenlayers';

  readonly greenButton: Locator;

  constructor(page: Page) {
    super(page);
    this.greenButton = page.locator('#greenButton');
  }

  async clickGreenButton(): Promise<void> {
    await this.greenButton.click();
  }
}
