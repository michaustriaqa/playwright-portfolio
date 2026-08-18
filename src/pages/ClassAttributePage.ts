import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ClassAttributePage extends BasePage {
  protected readonly path = '/classattr';

  /**
   * The only button whose `class` attribute is the exact string "btn-primary".
   * A CSS class selector like `.btn-primary` matches any element carrying that
   * token among others, which is exactly the trap this challenge sets up —
   * several buttons share that token but only one has it as the sole class.
   * The attribute-equals selector below requires an exact string match instead.
   */
  readonly primaryButton: Locator;
  readonly allButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.primaryButton = page.locator('button[class="btn-primary"]');
    this.allButtons = page.getByRole('button');
  }

  async clickPrimary(): Promise<void> {
    await this.primaryButton.click();
  }
}
