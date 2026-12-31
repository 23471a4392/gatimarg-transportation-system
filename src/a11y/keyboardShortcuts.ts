export interface ShortcutEntry {
  id: string;
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
}

export function shortcutSignature(entry: { key: string; ctrl?: boolean; shift?: boolean; alt?: boolean }): string {
  return [entry.ctrl ? 'ctrl' : '', entry.alt ? 'alt' : '', entry.shift ? 'shift' : '', entry.key.toLowerCase()]
    .filter(Boolean)
    .join('+');
}

export class KeyboardShortcutRegistry {
  private readonly map = new Map<string, ShortcutEntry>();

  public register(entry: ShortcutEntry): void {
    const sig = shortcutSignature(entry);
    if (this.map.has(sig) && this.map.get(sig)?.id !== entry.id) {
      throw new Error(`Shortcut already registered: ${sig}`);
    }
    this.map.set(sig, entry);
  }

  public handle(event: KeyboardEvent): boolean {
    const sig = shortcutSignature({
      key: event.key,
      ctrl: event.ctrlKey || event.metaKey,
      shift: event.shiftKey,
      alt: event.altKey,
    });
    const found = this.map.get(sig);
    if (!found) return false;
    event.preventDefault();
    found.action();
    return true;
  }
}
