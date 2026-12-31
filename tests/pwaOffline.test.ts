import { describe, expect, it, vi } from 'vitest';
import { PwaInstallManager } from '../src/pwa/installPrompt';
import { registerGatiMargServiceWorker } from '../src/pwa/serviceWorkerManager';
import { OfflineOperationsQueue } from '../src/pwa/offlineQueue';
import { ConnectivityMonitor } from '../src/pwa/connectivityMonitor';

describe('PWA Offline Infrastructure', () => {
  it('deduplicates offline queue entries, caps retries, and handles install prompt', async () => {
    const queue = new OfflineOperationsQueue({ maxSize: 2, maxAttempts: 1 });
    const a = queue.enqueue('booking', { n: 1 }, 'k1', 1);
    const b = queue.enqueue('booking', { n: 2 }, 'k1', 2);
    expect(a.id).toBe(b.id);
    queue.enqueue('incident', { n: 3 }, 'k2', 3);
    queue.enqueue('remittance', { n: 4 }, 'k3', 4);
    expect(queue.list()).toHaveLength(2);

    const fail = await queue.flush(async () => { throw new Error('offline'); });
    expect(fail).toEqual({ synced: 0, failed: 2, exhausted: 0 });
    const skip = await queue.flush(async () => {});
    expect(skip).toEqual({ synced: 0, failed: 0, exhausted: 2 });

    const install = new PwaInstallManager(window);
    install.attach();
    const evt = new Event('beforeinstallprompt', { cancelable: true });
    Object.assign(evt, { platforms: ['web'], prompt: vi.fn().mockResolvedValue(undefined), userChoice: Promise.resolve({ outcome: 'accepted', platform: 'web' }) });
    window.dispatchEvent(evt);
    expect(await install.prompt()).toBe('accepted');
    install.detach();

    const conn = new ConnectivityMonitor(window);
    const states: boolean[] = [];
    const unsub = conn.subscribe((online) => states.push(online));
    conn.attach();
    window.dispatchEvent(new Event('offline'));
    window.dispatchEvent(new Event('online'));
    expect(states.slice(-2)).toEqual([false, true]);
    unsub();
    conn.detach();

    expect((await registerGatiMargServiceWorker()).status).toBe('unsupported');
  });
});
