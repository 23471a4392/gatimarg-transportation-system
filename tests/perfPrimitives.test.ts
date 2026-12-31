import { describe, expect, it } from 'vitest';
import { LruCache } from '../src/perf/lruCache';
import { ObjectPool } from '../src/perf/objectPool';
import { BudgetedTaskScheduler } from '../src/perf/taskScheduler';

describe('Performance Utilities', () => {
  it('supports LRU eviction/TTL, object reuse, and priority task flushing', () => {
    let clock = 100;
    const cache = new LruCache<string, number>({ maxSize: 2, ttlMs: 50, now: () => clock });
    cache.set('a', 1);
    cache.set('b', 2);
    expect(cache.get('a')).toBe(1);
    cache.set('c', 3);
    expect(cache.get('b')).toBeUndefined();
    clock = 200;
    expect(cache.get('a')).toBeUndefined();

    const pool = new ObjectPool({ factory: () => ({ id: 0 }), reset: (x) => { x.id = 0; }, maxCapacity: 1 });
    const obj = pool.acquire();
    obj.id = 9;
    expect(pool.release(obj)).toBe(true);
    expect(pool.acquire()).toBe(obj);
    expect(pool.getStats().reused).toBe(1);

    const sched = new BudgetedTaskScheduler();
    const order: string[] = [];
    sched.enqueue(() => order.push('low'), 'low');
    sched.enqueue(() => order.push('high'), 'high');
    sched.enqueue(() => order.push('normal'), 'normal');
    expect(sched.flushAll()).toBe(3);
    expect(order).toEqual(['high', 'normal', 'low']);
  });
});
