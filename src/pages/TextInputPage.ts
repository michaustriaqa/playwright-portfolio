import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class TextInputPage extends BasePage {
  protected readonly path = '/textinput';

  readonly newButtonNameInput: Locator;
  readonly updatingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.newButtonNameInput = page.locator('#newButtonName');
    this.updatingButton = page.locator('#updatingButton');
  }

  async renameButton(newName: string): Promise<void> {
    await this.newButtonNameInput.fill(newName);
    await this.updatingButton.click();
  }
}
