import { expect, test } from '@playwright/test';
import { DynamicTablePage } from '../../src/pages/DynamicTablePage';

test.describe('Dynamic Table', () => {
  test("Chrome's CPU value in the table matches the CPU value in the summary label", async ({
    page,
  }) => {
    const dynamicTablePage = new DynamicTablePage(page);
    await dynamicTablePage.goto();

    await expect(dynamicTablePage.table).toBeVisible();

    const tableCpu = await dynamicTablePage.getChromeCpuFromTable();
    const labelCpu = await dynamicTablePage.getChromeCpuFromLabel();

    expect(tableCpu).toBe(labelCpu);

    // Refresh the data and confirm the two sources still agree afterwards,
    // even though the underlying random value has changed.
    await dynamicTablePage.refreshIcon.click();

    await expect
      .poll(async () => {
        const refreshedTableCpu = await dynamicTablePage.getChromeCpuFromTable();
        const refreshedLabelCpu = await dynamicTablePage.getChromeCpuFromLabel();
        return refreshedTableCpu === refreshedLabelCpu;
      })
      .toBe(true);
  });
});
