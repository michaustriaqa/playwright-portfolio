import { expect, test } from './fixtures';

test.describe('POST /auth', () => {
  test('valid credentials return a usable token', async ({ bookerClient }) => {
    const response = await bookerClient.createToken('admin', 'password123');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.token).toBeTruthy();
    expect(typeof body.token).toBe('string');
    expect(body.token.length).toBeGreaterThan(0);
  });

  test('invalid credentials are rejected with a reason and no token', async ({ bookerClient }) => {
    const response = await bookerClient.createToken('admin', 'not-the-real-password');
    expect(response.status()).toBe(200);

    const body = await response.json();
    // Restful Booker never returns a 401 here — the trap is that a caller
    // must inspect the payload for a "reason" instead of trusting the status.
    expect(body.token).toBeUndefined();
    expect(body.reason).toBeTruthy();
  });
});
