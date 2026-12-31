export interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  timeoutMs?: number;
  retries?: number;
  headers?: Record<string, string>;
}

export interface QueuedOfflineMutation {
  id: string;
  path: string;
  method: 'POST' | 'PATCH' | 'DELETE';
  body: unknown;
  createdAt: string;
}

export class GatiMargApiClient {
  private readonly baseUrl: string;
  private readonly fetchImpl: typeof fetch;
  private readonly defaultTimeoutMs: number;
  private readonly defaultRetries: number;
  private readonly offlineQueue: QueuedOfflineMutation[] = [];

  constructor(options?: {
    baseUrl?: string;
    fetchImpl?: typeof fetch;
    defaultTimeoutMs?: number;
    defaultRetries?: number;
  }) {
    this.baseUrl = (options?.baseUrl ?? 'http://localhost:4000').replace(/\/+$/, '');
    this.fetchImpl = options?.fetchImpl ?? globalThis.fetch.bind(globalThis);
    this.defaultTimeoutMs = options?.defaultTimeoutMs ?? 5000;
    this.defaultRetries = options?.defaultRetries ?? 2;
  }

  public getOfflineQueue(): QueuedOfflineMutation[] {
    return [...this.offlineQueue];
  }

  public enqueueOffline(path: string, method: 'POST' | 'PATCH' | 'DELETE', body: unknown): QueuedOfflineMutation {
    const entry: QueuedOfflineMutation = {
      id: `gm_q_${Date.now()}_${this.offlineQueue.length + 1}`,
      path,
      method,
      body,
      createdAt: new Date().toISOString(),
    };
    this.offlineQueue.push(entry);
    return entry;
  }

  public async request<T>(path: string, options?: ApiRequestOptions): Promise<T> {
    const method = options?.method ?? 'GET';
    const timeoutMs = options?.timeoutMs ?? this.defaultTimeoutMs;
    const maxRetries = options?.retries ?? this.defaultRetries;
    const url = `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;

    let lastError: unknown;
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await this.fetchImpl(url, {
          method,
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            ...(options?.headers ?? {}),
          },
          body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
        });

        if (!res.ok) {
          const text = await res.text().catch(() => '');
          const err = new Error(`HTTP ${res.status}: ${text || res.statusText}`);
          if (res.status >= 400 && res.status < 500 && res.status !== 429) {
            throw err;
          }
          throw err;
        }
        return (await res.json()) as T;
      } catch (err) {
        lastError = err;
        const message = err instanceof Error ? err.message : '';
        if (/^HTTP 4(?!29)/.test(message) || attempt === maxRetries) {
          break;
        }
        await new Promise((r) => setTimeout(r, Math.min(2000, 100 * Math.pow(2, attempt))));
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastError instanceof Error ? lastError : new Error('API request failed');
  }

  public async flushOfflineQueue(): Promise<{ synced: number; remaining: number }> {
    let synced = 0;
    const pending = [...this.offlineQueue];
    this.offlineQueue.length = 0;

    for (const item of pending) {
      try {
        await this.request(item.path, { method: item.method, body: item.body, retries: 0 });
        synced += 1;
      } catch {
        this.offlineQueue.push(item);
      }
    }
    return { synced, remaining: this.offlineQueue.length };
  }

  public health(): Promise<{ status: string; service: string; timestamp: string }> {
    return this.request('/api/health', { retries: 0 });
  }

  public listFleet(params?: { fuelType?: string; status?: string }): Promise<{ fleet: unknown[]; total: number }> {
    const query = new URLSearchParams();
    if (params?.fuelType) query.set('fuelType', params.fuelType);
    if (params?.status) query.set('status', params.status);
    const suffix = query.toString() ? `?${query.toString()}` : '';
    return this.request(`/api/fleet${suffix}`);
  }
}
