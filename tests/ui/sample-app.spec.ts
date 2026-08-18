import { expect, test } from '@playwright/test';
import { SampleAppPage } from '../../src/pages/SampleAppPage';

test.describe('Sample App', () => {
  test('logs in with a valid password and shows a welcome status', async ({ page }) => {
    const sampleAppPage = new SampleAppPage(page);
    await sampleAppPage.goto();

    await expect(sampleAppPage.statusLabel).toHaveText('User is not logged in');

    await sampleAppPage.login('portfolio-user', 'pwd');

    await expect(sampleAppPage.statusLabel).toHaveText('Welcome, portfolio-user!');
    await expect(sampleAppPage.loginButton).toHaveText('Log Out');

    await sampleAppPage.logout();

    await expect(sampleAppPage.statusLabel).toHaveText('User is not logged in');
    await expect(sampleAppPage.loginButton).toHaveText('Log In');
  });

  test('rejects an invalid password with an error status', async ({ page }) => {
    const sampleAppPage = new SampleAppPage(page);
    await sampleAppPage.goto();

    await sampleAppPage.login('portfolio-user', 'wrong-password');

    await expect(sampleAppPage.statusLabel).toHaveText('Invalid username/password');
  });
});
