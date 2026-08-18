import { test as base } from '@playwright/test';
import { RestfulBookerClient } from '../../src/api/RestfulBookerClient';
import type { Booking } from '../../src/api/types';

const ADMIN_USERNAME = process.env.BOOKER_USERNAME ?? 'admin';
const ADMIN_PASSWORD = process.env.BOOKER_PASSWORD ?? 'password123';

type ApiFixtures = {
  bookerClient: RestfulBookerClient;
  authToken: string;
};

export const test = base.extend<ApiFixtures>({
  bookerClient: async ({ request }, use) => {
    await use(new RestfulBookerClient(request));
  },

  authToken: async ({ bookerClient }, use) => {
    const auth = await bookerClient.authenticateAndParse(ADMIN_USERNAME, ADMIN_PASSWORD);
    if (!auth.token) {
      throw new Error(`Failed to authenticate against Restful Booker: ${JSON.stringify(auth)}`);
    }
    await use(auth.token);
  },
});

export { expect } from '@playwright/test';

/** Builds a unique, valid booking payload so parallel tests never collide. */
export function buildBooking(overrides: Partial<Booking> = {}): Booking {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 100_000)}`;
  return {
    firstname: `Portfolio-${uniqueSuffix}`,
    lastname: 'Tester',
    totalprice: 150,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-10',
      checkout: '2026-01-15',
    },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
