export type SyncRecordKind = 'booking' | 'remittance' | 'incident' | 'inspection';

export interface OfflineSyncEntry<T = unknown> {
  id: string;
  idempotencyKey: string;
  kind: SyncRecordKind;
  payload: T;
  attempts: number;
  maxAttempts: number;
  createdAt: number;
  lastError: string | null;
}

export class OfflineOperationsQueue {
  private readonly items = new Map<string, OfflineSyncEntry>();
  private readonly maxSize: number;
  private readonly maxAttempts: number;
  private seq = 0;

  constructor(options?: { maxSize?: number; maxAttempts?: number }) {
    this.maxSize = options?.maxSize ?? 200;
    this.maxAttempts = options?.maxAttempts ?? 5;
  }

  public enqueue<T>(kind: SyncRecordKind, payload: T, idempotencyKey?: string, now = Date.now()): OfflineSyncEntry<T> {
    const key = idempotencyKey ?? `${kind}:${now}:${++this.seq}`;
    for (const existing of this.items.values()) {
      if (existing.idempotencyKey === key) {
        const updated: OfflineSyncEntry<T> = { ...existing, payload };
        this.items.set(existing.id, updated);
        return updated;
      }
    }

    if (this.items.size >= this.maxSize) {
      const oldestKey = this.items.keys().next().value;
      if (oldestKey !== undefined) this.items.delete(oldestKey);
    }

    const entry: OfflineSyncEntry<T> = {
      id: `sync_${now}_${++this.seq}`,
      idempotencyKey: key,
      kind,
      payload,
      attempts: 0,
      maxAttempts: this.maxAttempts,
      createdAt: now,
      lastError: null,
    };
    this.items.set(entry.id, entry);
    return entry;
  }

  public list(): OfflineSyncEntry[] {
    return Array.from(this.items.values()).sort((a, b) => a.createdAt - b.createdAt);
  }

  public async flush(handler: (entry: OfflineSyncEntry) => Promise<void>): Promise<{ synced: number; failed: number; exhausted: number }> {
    let synced = 0;
    let failed = 0;
    let exhausted = 0;

    for (const entry of this.list()) {
      if (entry.attempts >= entry.maxAttempts) {
        exhausted += 1;
        continue;
      }
      try {
        await handler(entry);
        this.items.delete(entry.id);
        synced += 1;
      } catch (err) {
        failed += 1;
        this.items.set(entry.id, {
          ...entry,
          attempts: entry.attempts + 1,
          lastError: err instanceof Error ? err.message : 'Sync failed',
        });
      }
    }
    return { synced, failed, exhausted };
  }
}
