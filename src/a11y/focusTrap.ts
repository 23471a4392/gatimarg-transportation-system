const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getAttribute('aria-hidden') !== 'true'
  );
}

export class ModalFocusTrap {
  private readonly container: HTMLElement;
  private readonly onEscape?: () => void;
  private prevFocus: HTMLElement | null = null;
  private active = false;

  private readonly onKeyDown = (event: KeyboardEvent) => {
    if (!this.active) return;
    if (event.key === 'Escape' && this.onEscape) {
      event.preventDefault();
      this.onEscape();
      return;
    }
    if (event.key !== 'Tab') return;
    const items = getFocusableElements(this.container);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  constructor(container: HTMLElement, onEscape?: () => void) {
    this.container = container;
    this.onEscape = onEscape;
  }

  public activate(): void {
    if (this.active) return;
    this.active = true;
    this.prevFocus = typeof document !== 'undefined' ? (document.activeElement as HTMLElement | null) : null;
    this.container.addEventListener('keydown', this.onKeyDown);
    getFocusableElements(this.container)[0]?.focus();
  }

  public deactivate(): void {
    if (!this.active) return;
    this.active = false;
    this.container.removeEventListener('keydown', this.onKeyDown);
    this.prevFocus?.focus();
    this.prevFocus = null;
  }
}
