import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProgressBarPage extends BasePage {
  protected readonly path = '/progressbar';

  readonly startButton: Locator;
  readonly stopButton: Locator;
  readonly progressBar: Locator;
  readonly resultLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.startButton = page.locator('#startButton');
    this.stopButton = page.locator('#stopButton');
    this.progressBar = page.locator('#progressBar');
    this.resultLabel = page.locator('#result');
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }

  async stop(): Promise<void> {
    await this.stopButton.click();
  }

  async getCurrentProgress(): Promise<number> {
    const value = await this.progressBar.getAttribute('aria-valuenow');
    return Number(value ?? '0');
  }

  /** Polls the progress bar until it reaches at least the target percentage, then stops it. */
  async stopAtOrAbove(target: number, pollIntervalMs = 50): Promise<number> {
    await this.start();
    // eslint-disable-next-line no-constant-condition
    while (true) {
      const current = await this.getCurrentProgress();
      if (current >= target) {
        break;
      }
      await this.page.waitForTimeout(pollIntervalMs);
    }
    await this.stop();
    return this.getCurrentProgress();
  }

  async getResultValue(): Promise<number> {
    const text = await this.resultLabel.innerText();
    const match = text.match(/(\d+)/);
    if (!match) {
      throw new Error(`Could not parse result value from "${text}"`);
    }
    return Number(match[1]);
  }
}
