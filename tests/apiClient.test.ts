import { describe, expect, it, vi } from 'vitest';
import { GatiMargApiClient } from '../src/api/gatimargClient';

describe('GatiMargApiClient', () => {
  it('retries transient 503 responses and flushes offline mutation queue', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response('busy', { status: 503, statusText: 'Unavailable' }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ status: 'ok', service: 'gatimarg-api', timestamp: 'now' }), { status: 200 }));

    const client = new GatiMargApiClient({ fetchImpl: fetchMock as unknown as typeof fetch, defaultRetries: 1 });
    const health = await client.request<{ status: string }>('/api/health');
    expect(health.status).toBe('ok');
    expect(fetchMock).toHaveBeenCalledTimes(2);

    client.enqueueOffline('/api/bookings', 'POST', { passengerName: 'Kiran' });
    fetchMock.mockResolvedValueOnce(new Response(JSON.stringify({ booking: {} }), { status: 201 }));
    const flush = await client.flushOfflineQueue();
    expect(flush).toEqual({ synced: 1, remaining: 0 });
  });
});
