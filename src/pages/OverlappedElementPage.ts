import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class OverlappedElementPage extends BasePage {
  protected readonly path = '/overlapped';

  readonly nameInput: Locator;
  readonly idInput: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#name');
    this.idInput = page.locator('#id');
  }

  async fillName(value: string): Promise<void> {
    await this.nameInput.fill(value);
  }

  /** The #id field becomes overlapped by a floating panel after the page scrolls. */
  async fillOverlappedId(value: string): Promise<void> {
    await this.idInput.scrollIntoViewIfNeeded();
    await this.idInput.fill(value);
  }
}
