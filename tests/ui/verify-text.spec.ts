import { expect, test } from '@playwright/test';
import { VerifyTextPage } from '../../src/pages/VerifyTextPage';

test.describe('Verify Text', () => {
  test('the banner text contains a non-breaking space that must be normalised before comparison', async ({
    page,
  }) => {
    const verifyTextPage = new VerifyTextPage(page);
    await verifyTextPage.goto();

    await expect(verifyTextPage.textParagraph).toBeVisible();

    const rawText = await verifyTextPage.textParagraph.innerText();
    // The trap: a naive string literal comparison against the raw text fails
    // because one of the "spaces" is actually U+00A0, not U+0020.
    expect(rawText, 'page must contain a non-breaking space to make this a real test').toContain(
      '\u00A0',
    );

    const normalizedText = await verifyTextPage.getNormalizedText();
    expect(normalizedText).not.toContain('\u00A0');
    expect(normalizedText.length).toBeGreaterThan(0);
    expect(normalizedText).not.toMatch(/\s{2,}/);
    expect(normalizedText.trim()).toBe(normalizedText);
  });
});
