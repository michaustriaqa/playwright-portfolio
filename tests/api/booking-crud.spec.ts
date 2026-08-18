import { buildBooking, expect, test } from './fixtures';
import type { Booking } from '../../src/api/types';

test.describe('Booking CRUD', () => {
  let createdBookingId: number | undefined;

  test.afterEach(async ({ bookerClient, authToken }) => {
    // Clean up so the shared sandbox doesn't accumulate leftover data.
    if (createdBookingId !== undefined) {
      await bookerClient.deleteBooking(createdBookingId, authToken);
      createdBookingId = undefined;
    }
  });

  test('creates a booking and returns the submitted data', async ({ bookerClient }) => {
    const payload = buildBooking();

    const response = await bookerClient.createBooking(payload);
    expect(response.status()).toBe(200);

    const body = await response.json();
    createdBookingId = body.bookingid;

    expect(typeof body.bookingid).toBe('number');
    expect(body.booking).toMatchObject(payload as unknown as Record<string, unknown>);
  });

  test('retrieves a previously created booking by id', async ({ bookerClient }) => {
    const payload = buildBooking();
    const created = await bookerClient.createBookingAndParse(payload);
    createdBookingId = created.bookingid;

    const response = await bookerClient.getBooking(created.bookingid);
    expect(response.status()).toBe(200);

    const body: Booking = await response.json();
    expect(body).toMatchObject(payload as unknown as Record<string, unknown>);
  });

  test('the new booking id appears when filtering by first and last name', async ({
    bookerClient,
  }) => {
    const payload = buildBooking();
    const created = await bookerClient.createBookingAndParse(payload);
    createdBookingId = created.bookingid;

    const ids = await bookerClient.getBookingIdList({
      firstname: payload.firstname,
      lastname: payload.lastname,
    });

    expect(ids.length).toBeGreaterThan(0);
    expect(ids.some((entry) => entry.bookingid === created.bookingid)).toBe(true);
  });

  test('fully updates a booking with PUT and returns the new values', async ({
    bookerClient,
    authToken,
  }) => {
    const original = buildBooking();
    const created = await bookerClient.createBookingAndParse(original);
    createdBookingId = created.bookingid;

    const updatedPayload = buildBooking({
      firstname: 'Updated',
      totalprice: 999,
    });

    const response = await bookerClient.updateBooking(created.bookingid, updatedPayload, authToken);
    expect(response.status()).toBe(200);

    const body: Booking = await response.json();
    expect(body).toMatchObject(updatedPayload as unknown as Record<string, unknown>);
    expect(body.firstname).not.toBe(original.firstname);

    const fetched = await bookerClient.getBooking(created.bookingid);
    expect(await fetched.json()).toMatchObject(
      updatedPayload as unknown as Record<string, unknown>,
    );
  });

  test('partially updates a booking with PATCH, leaving other fields untouched', async ({
    bookerClient,
    authToken,
  }) => {
    const original = buildBooking();
    const created = await bookerClient.createBookingAndParse(original);
    createdBookingId = created.bookingid;

    const response = await bookerClient.partialUpdateBooking(
      created.bookingid,
      { totalprice: 42 },
      authToken,
    );
    expect(response.status()).toBe(200);

    const body: Booking = await response.json();
    expect(body.totalprice).toBe(42);
    // Fields not sent in the PATCH payload must be preserved.
    expect(body.firstname).toBe(original.firstname);
    expect(body.lastname).toBe(original.lastname);
    expect(body.bookingdates).toEqual(original.bookingdates);
  });

  test('deletes a booking and the id is no longer retrievable', async ({
    bookerClient,
    authToken,
  }) => {
    const payload = buildBooking();
    const created = await bookerClient.createBookingAndParse(payload);

    const deleteResponse = await bookerClient.deleteBooking(created.bookingid, authToken);
    expect([200, 201]).toContain(deleteResponse.status());

    const getResponse = await bookerClient.getBooking(created.bookingid);
    expect(getResponse.status()).toBe(404);

    // Already deleted — skip the afterEach cleanup call for this id.
    createdBookingId = undefined;
  });
});
