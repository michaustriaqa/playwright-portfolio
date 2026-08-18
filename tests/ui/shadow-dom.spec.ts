import { expect, test } from '@playwright/test';
import { ShadowDomPage } from '../../src/pages/ShadowDomPage';

test.describe('Shadow DOM', () => {
  test('reads a generated GUID from inside a shadow root and confirms regeneration changes it', async ({
    page,
  }) => {
    const shadowDomPage = new ShadowDomPage(page);
    await shadowDomPage.goto();

    await expect(shadowDomPage.guidInput).toBeVisible();
    const firstGuid = await shadowDomPage.getGuidValue();
    expect(firstGuid.length).toBeGreaterThan(0);

    await shadowDomPage.generateNewGuid();

    await expect.poll(async () => shadowDomPage.getGuidValue()).not.toBe(firstGuid);
  });
});
