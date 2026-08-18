import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoadDelayPage extends BasePage {
  protected readonly path = '/loaddelay';

  readonly delayedButton: Locator;

  constructor(page: Page) {
    super(page);
    this.delayedButton = page.getByRole('button', { name: 'Button Appearing After Delay' });
  }
}
