import { expect, test } from './fixtures';

test.describe('API health check', () => {
  test('GET /ping reports the service is up', async ({ bookerClient }) => {
    const response = await bookerClient.ping();

    expect(response.status()).toBe(201);
    expect(response.ok()).toBeTruthy();
  });
});
