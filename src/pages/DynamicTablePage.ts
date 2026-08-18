import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DynamicTablePage extends BasePage {
  protected readonly path = '/dynamictable';

  readonly table: Locator;
  readonly refreshIcon: Locator;
  readonly chromeCpuLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.getByRole('table');
    this.refreshIcon = page.locator('.glyphicon-refresh');
    this.chromeCpuLabel = page.locator('p').filter({ hasText: 'Chrome' });
  }

  /** Reads the CPU percentage for the Chrome row directly from the table body. */
  async getChromeCpuFromTable(): Promise<string> {
    const rows = this.table.locator('tbody tr');
    const count = await rows.count();
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const cells = row.locator('td');
      const instanceText = (await cells.nth(1).innerText()).trim();
      if (instanceText === 'Chrome') {
        return (await cells.nth(2).innerText()).trim();
      }
    }
    throw new Error('Chrome row not found in dynamic table');
  }

  /** Reads the CPU percentage from the "Chrome CPU: X%" label rendered above the table. */
  async getChromeCpuFromLabel(): Promise<string> {
    const text = await this.chromeCpuLabel.innerText();
    const match = text.match(/([\d.]+)\s*%/);
    if (!match) {
      throw new Error(`Could not parse CPU percentage from label text: "${text}"`);
    }
    return match[1];
  }
}
