import path from 'node:path';
import { expect, test } from '@playwright/test';
import { FileUploadPage } from '../../src/pages/FileUploadPage';

test.describe('File Upload', () => {
  test('uploads a file and confirms its path is echoed back by the page', async ({ page }) => {
    const fileUploadPage = new FileUploadPage(page);
    await fileUploadPage.goto();

    const fixtureFile = path.join(__dirname, '..', '..', 'test-data', 'sample-upload.txt');
    await fileUploadPage.uploadFile(fixtureFile);

    await expect(fileUploadPage.uploadedFilePath).toBeVisible();
    await expect(fileUploadPage.uploadedFilePath).toContainText('sample-upload.txt');
  });
});
