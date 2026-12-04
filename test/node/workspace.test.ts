import { beforeEach, describe, expect, it } from 'vitest';
import { readSource, withSource } from '../../src/markup.js';
import { DEFAULT_PRESET, type Preset, presetById } from '../../src/presets/index.js';
import { STREAMS } from '../../src/streams.js';
import {
  asWorkspace,
  clearWorkspace,
  defaultWorkspace,
  isPristine,
  loadWorkspace,
  saveWorkspace,
  WORKSPACE_KEY,
  withPreset,
} from '../../src/workspace.js';
import { MemoryStorage } from './memory-storage.js';

let storage: Storage;

beforeEach(() => {
  storage = new MemoryStorage();
});

describe('the workspace', () => {
  it('starts as the default preset, and is pristine until edited', () => {
    const workspace = defaultWorkspace();
    expect(workspace.preset).toBe(DEFAULT_PRESET.id);
    expect(workspace.css).toBe(DEFAULT_PRESET.css);
    expect(isPristine(workspace)).toBe(true);
    expect(isPristine({ ...workspace, css: `${workspace.css}\n/* mine */` })).toBe(false);
    expect(isPristine({ ...workspace, preset: 'gone' })).toBe(false);
  });

  it('takes three strings and nothing else', () => {
    expect(asWorkspace({ css: 'a', html: 'b', preset: 'c' })).toEqual({
      css: 'a',
      html: 'b',
      preset: 'c',
    });
    expect(asWorkspace({ css: 'a', html: 'b', preset: 'c', extra: 1 })).toEqual({
      css: 'a',
      html: 'b',
      preset: 'c',
    });
    expect(asWorkspace({ css: 'a', html: 'b' })).toBeNull();
    expect(asWorkspace({ css: 'a', html: 2, preset: 'c' })).toBeNull();
    expect(asWorkspace('a')).toBeNull();
    expect(asWorkspace(null)).toBeNull();
  });

  it('saves, loads and clears through storage', () => {
    expect(loadWorkspace(storage)).toBeNull();
    const workspace = { css: 'a', html: 'b', preset: 'c' };
    saveWorkspace(storage, workspace);
    expect(loadWorkspace(storage)).toEqual(workspace);
    clearWorkspace(storage);
    expect(loadWorkspace(storage)).toBeNull();
  });

  it('ignores anything malformed in storage', () => {
    storage.setItem(WORKSPACE_KEY, '{not json');
    expect(loadWorkspace(storage)).toBeNull();
    storage.setItem(WORKSPACE_KEY, JSON.stringify({ css: 1 }));
    expect(loadWorkspace(storage)).toBeNull();
  });

  it('survives a storage that throws', () => {
    const broken = {
      getItem: () => {
        throw new Error('no');
      },
      setItem: () => {
        throw new Error('no');
      },
      removeItem: () => {
        throw new Error('no');
      },
    } as unknown as Storage;
    expect(loadWorkspace(broken)).toBeNull();
    expect(() => saveWorkspace(broken, defaultWorkspace())).not.toThrow();
    expect(() => clearWorkspace(broken)).not.toThrow();
  });
});

describe('withPreset', () => {
  const podcast = presetById('podcast') as Preset;
  const reel = presetById('reel') as Preset;
  const live = STREAMS.find((stream) => stream.label === 'Live with DVR');
  const audio = STREAMS.find((stream) => stream.media === 'audio');

  it('replaces both documents and names the preset', () => {
    const next = withPreset(defaultWorkspace(), reel);
    expect(next.preset).toBe('reel');
    expect(next.css).toBe(reel.css);
    expect(isPristine(next)).toBe(true);
  });

  it('keeps a stream of the kind the preset is drawn for', () => {
    expect(live).toBeDefined();
    if (live === undefined) return;
    const on = { ...defaultWorkspace(), html: withSource(DEFAULT_PRESET.html, live) };
    const next = withPreset(on, reel);
    expect(readSource(next.html)?.url).toBe(live.url);
    expect(next.html).toContain('<mbx-seek-bar>');
  });

  it("takes the preset's own stream when the one that plays is of the other kind", () => {
    expect(audio).toBeDefined();
    if (audio === undefined) return;
    // A picture under a preset drawn for sound alone.
    const card = withPreset(defaultWorkspace(), podcast);
    expect(readSource(card.html)?.url).toBe(audio.url);
    expect(isPristine(card)).toBe(true);
    // And sound alone under a preset drawn for a picture.
    const back = withPreset(card, reel);
    expect(readSource(back.html)?.url).toBe(readSource(reel.html)?.url);
  });

  it("keeps a URL of the page's own under any preset", () => {
    const mine = { url: 'https://mine.example/film.m3u8' };
    const on = { ...defaultWorkspace(), html: withSource(DEFAULT_PRESET.html, mine) };
    expect(readSource(withPreset(on, podcast).html)?.url).toBe(mine.url);
  });

  it("uses the preset's markup as it is when the documents name no source", () => {
    const none = { ...defaultWorkspace(), html: '<p>nothing</p>' };
    expect(withPreset(none, reel).html).toBe(reel.html);
  });
});
