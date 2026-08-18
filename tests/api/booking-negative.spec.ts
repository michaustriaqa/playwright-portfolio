import { buildBooking, expect, test } from './fixtures';

test.describe('Booking authorization and error handling', () => {
  test('GET on a non-existent booking id returns 404', async ({ bookerClient }) => {
    const response = await bookerClient.getBooking(999_999_999);
    expect(response.status()).toBe(404);
  });

  test('PUT without an auth token/cookie is rejected', async ({ bookerClient }) => {
    const payload = buildBooking();
    const created = await bookerClient.createBookingAndParse(payload);

    const response = await bookerClient.updateBookingUnauthenticated(
      created.bookingid,
      buildBooking({ firstname: 'ShouldNotApply' }),
    );

    expect([401, 403]).toContain(response.status());

    // Clean up using a properly authenticated call.
    const auth = await bookerClient.authenticateAndParse('admin', 'password123');
    await bookerClient.deleteBooking(created.bookingid, auth.token as string);
  });

  test('DELETE without an auth token/cookie is rejected and the booking survives', async ({
    bookerClient,
  }) => {
    const payload = buildBooking();
    const created = await bookerClient.createBookingAndParse(payload);

    const response = await bookerClient.deleteBookingUnauthenticated(created.bookingid);
    expect([401, 403]).toContain(response.status());

    const stillThere = await bookerClient.getBooking(created.bookingid);
    expect(stillThere.status()).toBe(200);

    const auth = await bookerClient.authenticateAndParse('admin', 'password123');
    await bookerClient.deleteBooking(created.bookingid, auth.token as string);
  });
});
