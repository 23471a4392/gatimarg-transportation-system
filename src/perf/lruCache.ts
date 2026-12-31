export interface LruMetrics {
  size: number;
  hits: number;
  misses: number;
  evictions: number;
}

export class LruCache<K, V> {
  private readonly store = new Map<K, { value: V; expiresAt: number | null }>();
  private readonly maxSize: number;
  private readonly ttlMs: number | null;
  private readonly nowFn: () => number;
  private hits = 0;
  private misses = 0;
  private evictions = 0;

  constructor(options?: { maxSize?: number; ttlMs?: number | null; now?: () => number }) {
    this.maxSize = Math.max(1, options?.maxSize ?? 128);
    this.ttlMs = options?.ttlMs ?? null;
    this.nowFn = options?.now ?? (() => Date.now());
  }

  public get(key: K): V | undefined {
    const entry = this.store.get(key);
    if (!entry) {
      this.misses += 1;
      return undefined;
    }
    if (entry.expiresAt !== null && this.nowFn() >= entry.expiresAt) {
      this.store.delete(key);
      this.misses += 1;
      return undefined;
    }
    this.store.delete(key);
    this.store.set(key, entry);
    this.hits += 1;
    return entry.value;
  }

  public set(key: K, value: V, ttlMs?: number | null): void {
    const effective = ttlMs === undefined ? this.ttlMs : ttlMs;
    const expiresAt = effective !== null && effective > 0 ? this.nowFn() + effective : null;
    if (this.store.has(key)) this.store.delete(key);
    else if (this.store.size >= this.maxSize) {
      const oldest = this.store.keys().next().value;
      if (oldest !== undefined) {
        this.store.delete(oldest);
        this.evictions += 1;
      }
    }
    this.store.set(key, { value, expiresAt });
  }

  public getMetrics(): LruMetrics {
    return { size: this.store.size, hits: this.hits, misses: this.misses, evictions: this.evictions };
  }
}
