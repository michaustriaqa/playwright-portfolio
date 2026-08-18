import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class MouseOverPage extends BasePage {
  protected readonly path = '/mouseover';

  readonly firstLink: Locator;
  readonly clickCount: Locator;

  constructor(page: Page) {
    super(page);
    this.firstLink = page.locator('.mouseover-cell a').first();
    this.clickCount = page.locator('#clickCount');
  }

  /** Hovers before clicking to defeat the overlay that intercepts a blind click. */
  async hoverAndClickFirstLink(times = 1): Promise<void> {
    for (let i = 0; i < times; i++) {
      await this.firstLink.hover();
      await this.firstLink.click();
    }
  }

  async getClickCount(): Promise<number> {
    return Number((await this.clickCount.innerText()).trim());
  }
}
