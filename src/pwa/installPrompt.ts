export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

export class PwaInstallManager {
  private deferred: BeforeInstallPromptEvent | null = null;
  private status: 'idle' | 'available' | 'accepted' | 'dismissed' | 'installed' = 'idle';
  private readonly win: Window | undefined;

  private readonly onBeforeInstall = (event: Event) => {
    event.preventDefault();
    this.deferred = event as BeforeInstallPromptEvent;
    this.status = 'available';
  };

  private readonly onInstalled = () => {
    this.deferred = null;
    this.status = 'installed';
  };

  constructor(win?: Window) {
    this.win = win ?? (typeof window !== 'undefined' ? window : undefined);
  }

  public attach(): void {
    if (!this.win) return;
    this.win.addEventListener('beforeinstallprompt', this.onBeforeInstall);
    this.win.addEventListener('appinstalled', this.onInstalled);
  }

  public detach(): void {
    if (!this.win) return;
    this.win.removeEventListener('beforeinstallprompt', this.onBeforeInstall);
    this.win.removeEventListener('appinstalled', this.onInstalled);
  }

  public getStatus() {
    return { status: this.status, canPrompt: this.deferred !== null };
  }

  public async prompt(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    if (!this.deferred) return 'unavailable';
    const evt = this.deferred;
    this.deferred = null;
    await evt.prompt();
    const { outcome } = await evt.userChoice;
    this.status = outcome;
    return outcome;
  }
}
