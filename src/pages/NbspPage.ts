import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

const NON_BREAKING_SPACE = '\u00A0';

export class NbspPage extends BasePage {
  protected readonly path = '/nbsp';

  readonly links: Locator;

  constructor(page: Page) {
    super(page);
    this.links = page.locator('#operator ul li a');
  }

  /**
   * Returns the raw (un-normalised) textContent for every candidate link, so the
   * regular-space vs. non-breaking-space (U+00A0) variants can be told apart -
   * something a naive, whitespace-normalising text selector would miss.
   */
  async getRawLinkTexts(): Promise<string[]> {
    return this.links.evaluateAll((anchors) => anchors.map((a) => a.textContent ?? ''));
  }

  /**
   * Locator for the link whose raw text is exactly "My Button" using a normal
   * space (U+0020). Playwright's built-in text engine normalises U+00A0 to a
   * regular space when matching, which would defeat the purpose of this
   * check, so the index is resolved from raw textContent instead.
   */
  async regularSpaceLink(): Promise<Locator> {
    const rawTexts = await this.getRawLinkTexts();
    const index = rawTexts.findIndex((text) => text === 'My Button');
    if (index === -1) {
      throw new Error('No link found with a regular-space "My Button" label');
    }
    return this.links.nth(index);
  }

  /** True if the given raw link text contains a non-breaking space character. */
  static containsNonBreakingSpace(text: string): boolean {
    return text.includes(NON_BREAKING_SPACE);
  }
}
