import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class VerifyTextPage extends BasePage {
  protected readonly path = '/verifytext';

  readonly textParagraph: Locator;

  constructor(page: Page) {
    super(page);
    this.textParagraph = page.locator('.bg-warning');
  }

  /** Returns the paragraph text with whitespace/non-breaking spaces normalised. */
  async getNormalizedText(): Promise<string> {
    const raw = await this.textParagraph.innerText();
    return raw
      .replace(/\u00A0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
}
