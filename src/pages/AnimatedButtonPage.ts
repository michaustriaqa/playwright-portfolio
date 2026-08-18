import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AnimatedButtonPage extends BasePage {
  protected readonly path = '/animatedbutton';

  readonly animatedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.animatedButton = page.getByRole('button', { name: 'Animated Button' });
  }

  async getBoundingBox() {
    return this.animatedButton.boundingBox();
  }

  /** Relies on Playwright's built-in "element is stable" actionability check. */
  async click(): Promise<void> {
    await this.animatedButton.click();
  }
}
