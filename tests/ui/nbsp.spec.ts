import { expect, test } from '@playwright/test';
import { NbspPage } from '../../src/pages/NbspPage';

test.describe('Non-Breaking Space', () => {
  test('distinguishes the regular-space link from its non-breaking-space lookalike', async ({
    page,
  }) => {
    const nbspPage = new NbspPage(page);
    await nbspPage.goto();

    const rawTexts = await nbspPage.getRawLinkTexts();
    expect(rawTexts.length).toBeGreaterThanOrEqual(2);

    // Exactly one link must use a genuine U+0020 space between the words.
    const regularSpaceMatches = rawTexts.filter((text) => text === 'My Button');
    expect(regularSpaceMatches).toHaveLength(1);

    // At least one lookalike must use a non-breaking space (U+00A0) instead.
    const nbspMatches = rawTexts.filter((text) => NbspPage.containsNonBreakingSpace(text));
    expect(nbspMatches.length).toBeGreaterThanOrEqual(1);

    const targetLink = await nbspPage.regularSpaceLink();
    await expect(targetLink).toBeVisible();
    await targetLink.click();
  });
});
