import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DisabledInputPage extends BasePage {
  protected readonly path = '/disabledinput';

  readonly input: Locator;

  constructor(page: Page) {
    super(page);
    this.input = page.locator('#input-example input');
  }

  async fillOnceEnabled(value: string): Promise<void> {
    await this.input.fill(value);
  }
}
