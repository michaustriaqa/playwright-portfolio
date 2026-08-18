import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class VisibilityPage extends BasePage {
  protected readonly path = '/visibility';

  readonly hideButton: Locator;
  readonly removedButton: Locator;
  readonly zeroWidthButton: Locator;
  readonly overlappedButton: Locator;
  readonly transparentButton: Locator;
  readonly invisibleButton: Locator;
  readonly notDisplayedButton: Locator;
  readonly offscreenButton: Locator;

  constructor(page: Page) {
    super(page);
    this.hideButton = page.locator('#hideButton');
    this.removedButton = page.locator('#removedButton');
    this.zeroWidthButton = page.locator('#zeroWidthButton');
    this.overlappedButton = page.locator('#overlappedButton');
    this.transparentButton = page.locator('#transparentButton');
    this.invisibleButton = page.locator('#invisibleButton');
    this.notDisplayedButton = page.locator('#notDisplayedButton');
    this.offscreenButton = page.locator('#offscreenButton');
  }

  async hideAll(): Promise<void> {
    await this.hideButton.click();
  }
}
