export class ObjectPool<T> {
  private readonly factory: () => T;
  private readonly resetFn: (item: T) => void;
  private readonly maxCapacity: number;
  private readonly pool: T[] = [];
  private reused = 0;

  constructor(options: { factory: () => T; reset?: (item: T) => void; maxCapacity?: number }) {
    this.factory = options.factory;
    this.resetFn = options.reset ?? (() => {});
    this.maxCapacity = Math.max(1, options.maxCapacity ?? 64);
  }

  public acquire(): T {
    const item = this.pool.pop();
    if (item !== undefined) {
      this.reused += 1;
      return item;
    }
    return this.factory();
  }

  public release(item: T): boolean {
    this.resetFn(item);
    if (this.pool.length >= this.maxCapacity) return false;
    this.pool.push(item);
    return true;
  }

  public getStats() {
    return { available: this.pool.length, reused: this.reused, maxCapacity: this.maxCapacity };
  }
}
