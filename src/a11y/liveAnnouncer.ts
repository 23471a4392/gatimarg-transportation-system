export class LiveRegionAnnouncer {
  private readonly doc: Document | undefined;
  private readonly history: Array<{ message: string; politeness: 'polite' | 'assertive' }> = [];
  private node: HTMLElement | null = null;

  constructor(doc?: Document) {
    this.doc = doc ?? (typeof document !== 'undefined' ? document : undefined);
  }

  public announce(message: string, politeness: 'polite' | 'assertive' = 'polite'): void {
    const text = message.trim();
    if (!text) return;
    this.history.push({ message: text, politeness });
    if (!this.doc) return;
    if (!this.node) {
      this.node = this.doc.createElement('div');
      this.node.setAttribute('aria-atomic', 'true');
      this.node.setAttribute('data-gatimarg-announcer', 'true');
      this.node.className = 'sr-only';
      this.doc.body.appendChild(this.node);
    }
    this.node.setAttribute('role', politeness === 'assertive' ? 'alert' : 'status');
    this.node.setAttribute('aria-live', politeness);
    this.node.textContent = text;
  }

  public getHistory() {
    return [...this.history];
  }
}
