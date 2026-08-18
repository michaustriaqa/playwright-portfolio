import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { AuthResponse, Booking, BookingIdEntry, CreateBookingResponse } from './types';

/**
 * Thin wrapper around Restful Booker's endpoints. Centralising the request
 * shapes here keeps the spec files focused on scenarios and assertions
 * instead of HTTP plumbing, mirroring the Page Object pattern used for UI.
 */
export class RestfulBookerClient {
  constructor(private readonly request: APIRequestContext) {}

  async ping(): Promise<APIResponse> {
    return this.request.get('/ping');
  }

  async createToken(username: string, password: string): Promise<APIResponse> {
    return this.request.post('/auth', { data: { username, password } });
  }

  async getBookingIds(filters?: Record<string, string | number>): Promise<APIResponse> {
    return this.request.get('/booking', { params: filters });
  }

  async getBooking(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  async updateBooking(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeaders(token),
    });
  }

  async partialUpdateBooking(
    id: number,
    partial: Partial<Booking>,
    token: string,
  ): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data: partial,
      headers: this.authHeaders(token),
    });
  }

  async deleteBooking(id: number, token: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: this.authHeaders(token),
    });
  }

  /** Exercises the PUT endpoint deliberately without credentials, for negative tests. */
  async updateBookingUnauthenticated(id: number, booking: Booking): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, { data: booking });
  }

  /** Exercises the DELETE endpoint deliberately without credentials, for negative tests. */
  async deleteBookingUnauthenticated(id: number): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`);
  }

  private authHeaders(token: string): Record<string, string> {
    return { Cookie: `token=${token}` };
  }

  async createBookingAndParse(booking: Booking): Promise<CreateBookingResponse> {
    const response = await this.createBooking(booking);
    return response.json();
  }

  async authenticateAndParse(username: string, password: string): Promise<AuthResponse> {
    const response = await this.createToken(username, password);
    return response.json();
  }

  async getBookingIdList(filters?: Record<string, string | number>): Promise<BookingIdEntry[]> {
    const response = await this.getBookingIds(filters);
    return response.json();
  }
}
