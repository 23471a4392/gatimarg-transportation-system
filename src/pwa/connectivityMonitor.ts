export class ConnectivityMonitor {
  private readonly win: Window | undefined;
  private isOnline: boolean;
  private readonly listeners = new Set<(online: boolean) => void>();
  private readonly onOnline = () => {
    this.isOnline = true;
    this.listeners.forEach((cb) => cb(true));
  };
  private readonly onOffline = () => {
    this.isOnline = false;
    this.listeners.forEach((cb) => cb(false));
  };

  constructor(win?: Window) {
    this.win = win ?? (typeof window !== 'undefined' ? window : undefined);
    this.isOnline = this.win?.navigator ? this.win.navigator.onLine !== false : true;
  }

  public attach(): void {
    this.win?.addEventListener('online', this.onOnline);
    this.win?.addEventListener('offline', this.onOffline);
  }

  public detach(): void {
    this.win?.removeEventListener('online', this.onOnline);
    this.win?.removeEventListener('offline', this.onOffline);
  }

  public getIsOnline(): boolean {
    return this.isOnline;
  }

  public subscribe(listener: (online: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.isOnline);
    return () => this.listeners.delete(listener);
  }
}
