import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MbePresetGallery } from '../../src/elements/preset-gallery.js';
import type { Preset } from '../../src/presets/index.js';

MbePresetGallery.define();

function preset(id: string, media: 'video' | 'audio', preview = `/previews/${id}.jpg`): Preset {
  return {
    id,
    name: id.toUpperCase(),
    description: `The ${id} preset.`,
    media,
    shape: 'fill',
    shows: ['tokens', '::part()'],
    preview,
    css: '',
    html: '',
  };
}

const PRESETS = [preset('one', 'video'), preset('two', 'video', ''), preset('three', 'audio')];

let gallery: MbePresetGallery;
let chosen: string[];

function dialog(): HTMLDialogElement {
  return gallery.querySelector('dialog') as HTMLDialogElement;
}

function cards(): HTMLButtonElement[] {
  return [...gallery.querySelectorAll<HTMLButtonElement>('[data-preset]')];
}

function button(text: string): HTMLButtonElement {
  const found = [...gallery.querySelectorAll('button')].find((node) => node.textContent === text);
  if (found === undefined) throw new Error(`no ${text} button`);
  return found;
}

beforeEach(() => {
  // jsdom has the dialog element without its modal methods.
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute('open');
  };
  gallery = document.createElement('mbe-preset-gallery') as MbePresetGallery;
  document.body.append(gallery);
  gallery.presets = PRESETS;
  chosen = [];
  gallery.addEventListener('preset-choose', (event) => {
    chosen.push((event as CustomEvent<{ id: string }>).detail.id);
  });
});

afterEach(() => {
  gallery.remove();
});

describe('<mbe-preset-gallery>', () => {
  it('draws a card per preset, with its screenshot, its kind and what it shows', () => {
    expect(cards().map((card) => card.dataset.preset)).toEqual(['one', 'two', 'three']);
    const [one, two, three] = cards();
    expect(one?.querySelector('img')?.getAttribute('src')).toBe('/previews/one.jpg');
    expect(one?.querySelector('img')?.alt).toBe('');
    expect(one?.querySelector('.gallery-name')?.textContent).toBe('ONE');
    expect(one?.querySelector('.gallery-kind')?.textContent).toBe('Video');
    expect(one?.querySelector('.gallery-description')?.textContent).toBe('The one preset.');
    expect(one?.querySelector('.gallery-shows')?.textContent).toBe('tokens::part()');
    // A preset without a screenshot keeps its frame, empty.
    expect(two?.querySelector('.gallery-shot')).not.toBeNull();
    expect(two?.querySelector('img')).toBeNull();
    expect(three?.querySelector('.gallery-kind')?.textContent).toBe('Audio only');
  });

  it('opens as a modal dialog with the preset in use marked and focused', () => {
    expect(dialog().open).toBe(false);
    gallery.open('three');
    expect(dialog().open).toBe(true);
    const [one, , three] = cards();
    expect(three?.getAttribute('aria-current')).toBe('true');
    expect(three?.querySelector('.gallery-current')?.textContent).toBe('In use');
    expect(one?.hasAttribute('aria-current')).toBe(false);
    expect(document.activeElement).toBe(three);
    // A preset the gallery does not know marks nothing, and the first card takes focus.
    gallery.open('gone');
    expect(gallery.querySelector('[aria-current]')).toBeNull();
    expect(document.activeElement).toBe(cards()[0]);
  });

  it('reports the card pressed and closes', () => {
    gallery.open('one');
    cards()[1]?.click();
    expect(chosen).toEqual(['two']);
    expect(dialog().open).toBe(false);
  });

  it('narrows the cards to one kind of stream, and opens on all of them again', () => {
    gallery.open('one');
    button('Audio only').click();
    expect(cards().map((card) => card.dataset.preset)).toEqual(['three']);
    expect(button('Audio only').getAttribute('aria-pressed')).toBe('true');
    expect(button('All').getAttribute('aria-pressed')).toBe('false');
    button('Video').click();
    expect(cards().map((card) => card.dataset.preset)).toEqual(['one', 'two']);
    gallery.close();
    gallery.open('one');
    expect(cards()).toHaveLength(3);
    expect(button('All').getAttribute('aria-pressed')).toBe('true');
  });

  it('says so when no preset is of the kind', () => {
    const note = gallery.querySelector('.gallery-empty') as HTMLElement;
    expect(note.hidden).toBe(true);
    gallery.presets = [preset('one', 'video')];
    button('Audio only').click();
    expect(cards()).toHaveLength(0);
    expect(note.hidden).toBe(false);
  });

  it('picks another preset by chance, among the ones shown', () => {
    gallery.open('one');
    gallery.random = () => 0;
    button('Surprise me').click();
    expect(chosen).toEqual(['two']);
    gallery.open('one');
    gallery.random = () => 0.999;
    button('Surprise me').click();
    expect(chosen).toEqual(['two', 'three']);
    // Under a filter the choice stays in it, and the one in use is the only one left.
    gallery.open('three');
    button('Audio only').click();
    button('Surprise me').click();
    expect(chosen).toEqual(['two', 'three', 'three']);
  });

  it('moves between the cards with the arrows, and stops at the ends', () => {
    gallery.open('one');
    const press = (key: string): void => {
      document.activeElement?.dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      );
    };
    press('ArrowRight');
    expect(document.activeElement).toBe(cards()[1]);
    press('ArrowDown');
    press('ArrowRight');
    expect(document.activeElement).toBe(cards()[2]);
    press('Home');
    expect(document.activeElement).toBe(cards()[0]);
    press('ArrowLeft');
    expect(document.activeElement).toBe(cards()[0]);
    press('End');
    expect(document.activeElement).toBe(cards()[2]);
    press('ArrowUp');
    expect(document.activeElement).toBe(cards()[1]);
    // Another key is the browser's.
    const other = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
    document.activeElement?.dispatchEvent(other);
    expect(other.defaultPrevented).toBe(false);
  });

  it('closes on its Close button and reports nothing', () => {
    const report = vi.fn();
    gallery.addEventListener('preset-choose', report);
    gallery.open('one');
    button('Close').click();
    expect(dialog().open).toBe(false);
    expect(report).not.toHaveBeenCalled();
  });
});
