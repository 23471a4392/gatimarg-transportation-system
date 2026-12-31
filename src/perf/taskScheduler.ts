export type TaskPriority = 'high' | 'normal' | 'low';

const WEIGHT: Record<TaskPriority, number> = { high: 0, normal: 1, low: 2 };

export class BudgetedTaskScheduler {
  private readonly queue: Array<{ priority: TaskPriority; run: () => void }> = [];

  public enqueue(run: () => void, priority: TaskPriority = 'normal'): void {
    const idx = this.queue.findIndex((t) => WEIGHT[t.priority] > WEIGHT[priority]);
    if (idx === -1) this.queue.push({ priority, run });
    else this.queue.splice(idx, 0, { priority, run });
  }

  public flushAll(): number {
    let count = 0;
    while (this.queue.length > 0) {
      const next = this.queue.shift();
      next?.run();
      count += 1;
    }
    return count;
  }

  public getPendingCount(): number {
    return this.queue.length;
  }
}
