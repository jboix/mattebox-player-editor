/**
 * `<mbe-preset-gallery>`: the presets as cards in a dialog, each with a
 * screenshot, what it is drawn for and what of the player's seam it uses.
 * A filter narrows the cards to one kind of stream, and one button picks a
 * preset at random. A card chosen is reported as `preset-choose`; the
 * element writes nothing itself.
 *
 * It renders in light DOM, so the page's stylesheet draws it like the
 * other dialog.
 */
import type { Preset } from '../presets/index.js';

export interface PresetChooseDetail {
  readonly id: string;
}

/** The filters, by what a preset is drawn for. */
const FILTERS = [
  ['all', 'All'],
  ['video', 'Video'],
  ['audio', 'Audio only'],
] as const;

type Filter = (typeof FILTERS)[number][0];

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className !== '') node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export class MbePresetGallery extends HTMLElement {
  static define(): void {
    if (customElements.get('mbe-preset-gallery') === undefined) {
      customElements.define('mbe-preset-gallery', MbePresetGallery);
    }
  }

  private readonly dialog = element('dialog', 'gallery');
  private readonly grid = element('div', 'gallery-grid');
  private readonly filters = new Map<Filter, HTMLButtonElement>();
  private readonly empty = element('p', 'gallery-empty', 'No preset is drawn for this kind.');
  private list: readonly Preset[] = [];
  private filter: Filter = 'all';
  /** The preset the documents started from, which the gallery marks. */
  private current = '';
  /** Injected, so a test says which preset chance picks. */
  random: () => number = Math.random;

  constructor() {
    super();
    this.dialog.setAttribute('aria-labelledby', 'gallery-title');
    const head = element('header', 'gallery-head');
    const title = element('h2', '', 'Presets');
    title.id = 'gallery-title';
    const group = element('div', 'gallery-filters');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Show presets for');
    for (const [id, label] of FILTERS) {
      const button = element('button', '', label);
      button.type = 'button';
      button.addEventListener('click', () => {
        this.filter = id;
        this.render();
      });
      this.filters.set(id, button);
      group.append(button);
    }
    const lucky = element('button', '', 'Surprise me');
    lucky.type = 'button';
    lucky.addEventListener('click', () => this.surprise());
    const close = element('button', 'gallery-close', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => this.dialog.close());
    head.append(title, group, lucky, close);
    this.grid.addEventListener('click', (event) => {
      const card = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-preset]');
      if (card !== null) this.choose(card.dataset.preset ?? '');
    });
    this.grid.addEventListener('keydown', (event) => this.key(event));
    this.dialog.append(head, this.grid, this.empty);
  }

  connectedCallback(): void {
    if (this.dialog.parentNode !== this) this.append(this.dialog);
  }

  /** The presets to show, in their order. */
  set presets(list: readonly Preset[]) {
    this.list = list;
    this.render();
  }

  /** Opens the dialog with the card of `current` marked and focused. */
  open(current: string): void {
    this.current = current;
    this.filter = 'all';
    this.render();
    if (!this.dialog.open) this.dialog.showModal();
    (this.card(current) ?? this.cards()[0])?.focus();
  }

  close(): void {
    if (this.dialog.open) this.dialog.close();
  }

  private cards(): HTMLButtonElement[] {
    return [...this.grid.querySelectorAll<HTMLButtonElement>('[data-preset]')];
  }

  private card(id: string): HTMLButtonElement | undefined {
    return this.cards().find((card) => card.dataset.preset === id);
  }

  private shown(): readonly Preset[] {
    return this.filter === 'all'
      ? this.list
      : this.list.filter((preset) => preset.media === this.filter);
  }

  private choose(id: string): void {
    this.close();
    const detail: PresetChooseDetail = { id };
    this.dispatchEvent(new CustomEvent<PresetChooseDetail>('preset-choose', { detail }));
  }

  /** One of the shown presets by chance, never the one the documents started from when there is another. */
  private surprise(): void {
    const shown = this.shown();
    const others = shown.filter((preset) => preset.id !== this.current);
    const pool = others.length > 0 ? others : shown;
    const pick = pool[Math.min(pool.length - 1, Math.floor(this.random() * pool.length))];
    if (pick !== undefined) this.choose(pick.id);
  }

  /** The arrows move between the cards, in their order, as in a list. */
  private key(event: KeyboardEvent): void {
    const cards = this.cards();
    const index = cards.indexOf(document.activeElement as HTMLButtonElement);
    if (index === -1) return;
    let next: number | undefined;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = index + 1;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = index - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = cards.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    cards[Math.min(cards.length - 1, Math.max(0, next))]?.focus();
  }

  private render(): void {
    for (const [id, button] of this.filters) {
      button.setAttribute('aria-pressed', String(id === this.filter));
    }
    const shown = this.shown();
    this.empty.hidden = shown.length > 0;
    this.grid.replaceChildren(...shown.map((preset) => this.draw(preset)));
  }

  private draw(preset: Preset): HTMLButtonElement {
    const card = element('button', 'gallery-card');
    card.type = 'button';
    card.dataset.preset = preset.id;
    if (preset.id === this.current) card.setAttribute('aria-current', 'true');
    const frame = element('span', 'gallery-shot');
    if (preset.preview !== '') {
      const image = element('img', '');
      image.src = preset.preview;
      // The name and the description under it say what the picture shows.
      image.alt = '';
      image.loading = 'lazy';
      frame.append(image);
    }
    const name = element('span', 'gallery-name', preset.name);
    const kind = element('span', 'gallery-kind', preset.media === 'audio' ? 'Audio only' : 'Video');
    const line = element('span', 'gallery-line');
    line.append(name, kind);
    if (preset.id === this.current) line.append(element('span', 'gallery-current', 'In use'));
    const description = element('span', 'gallery-description', preset.description);
    const shows = element('span', 'gallery-shows');
    for (const item of preset.shows) shows.append(element('span', '', item));
    card.append(frame, line, description, shows);
    return card;
  }
}
