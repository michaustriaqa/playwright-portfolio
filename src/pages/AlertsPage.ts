import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AlertsPage extends BasePage {
  protected readonly path = '/alerts';

  readonly alertButton: Locator;
  readonly confirmButton: Locator;
  readonly promptButton: Locator;
  readonly resultLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.alertButton = page.getByRole('button', { name: 'Alert' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.promptButton = page.getByRole('button', { name: 'Prompt' });
    this.resultLabel = page.locator('#result');
  }

  /**
   * Clicks a button that opens a native dialog and resolves it. Playwright
   * blocks the triggering action's promise until the dialog is handled, so
   * the returned message is guaranteed to be captured before we continue.
   */
  private async triggerDialog(
    trigger: Locator,
    resolution: (dialog: import('@playwright/test').Dialog) => Promise<void>,
  ): Promise<string> {
    let message = '';
    this.page.once('dialog', async (dialog) => {
      message = dialog.message();
      await resolution(dialog);
    });
    await trigger.click();
    return message;
  }

  async triggerAndAcceptAlert(): Promise<string> {
    return this.triggerDialog(this.alertButton, (dialog) => dialog.accept());
  }

  async triggerConfirm(accept: boolean): Promise<string> {
    return this.triggerDialog(this.confirmButton, (dialog) =>
      accept ? dialog.accept() : dialog.dismiss(),
    );
  }

  async triggerPrompt(promptText: string): Promise<string> {
    return this.triggerDialog(this.promptButton, (dialog) => dialog.accept(promptText));
  }
}
