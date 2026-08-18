import type { Page } from '@playwright/test';

/**
 * Shared behaviour for every UI Testing Playground page object.
 * Keeping navigation and common waits here avoids duplicating
 * boilerplate across the individual page objects.
 */
export abstract class BasePage {
  protected readonly page: Page;
  protected abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(): Promise<void> {
    await this.page.goto(this.path);
  }
}
