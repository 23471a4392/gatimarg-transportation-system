export interface ServiceWorkerState {
  status: 'unsupported' | 'registered' | 'update-available' | 'error';
  scope: string | null;
  errorMessage: string | null;
}

export async function registerGatiMargServiceWorker(swUrl = '/sw.js'): Promise<ServiceWorkerState> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator) || !navigator.serviceWorker) {
    return { status: 'unsupported', scope: null, errorMessage: null };
  }
  try {
    const reg = await navigator.serviceWorker.register(swUrl, { scope: '/' });
    return {
      status: reg.waiting ? 'update-available' : 'registered',
      scope: reg.scope,
      errorMessage: null,
    };
  } catch (err) {
    return {
      status: 'error',
      scope: null,
      errorMessage: err instanceof Error ? err.message : 'Registration failed',
    };
  }
}

export function triggerWorkerSkipWaiting(reg: ServiceWorkerRegistration | null): boolean {
  if (!reg?.waiting) return false;
  reg.waiting.postMessage({ type: 'SKIP_WAITING' });
  return true;
}
