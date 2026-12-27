import { describe, expect, it } from 'vitest';
import { readSource } from '../../src/markup.js';
import { DEFAULT_PRESET, PRESETS, presetById } from '../../src/presets/index.js';
import { streamByUrl } from '../../src/streams.js';
import { RATIOS } from '../../src/ui-state.js';

/**
 * The names the player's elements carry, from `docs/guide/03-the-element.md`
 * and the elements' sources. A preset that names a part or a slot outside
 * these styles nothing, so the test holds the presets to the list.
 */
const PARTS = new Set([
  'stage',
  'error',
  'error-category',
  'error-code',
  'error-retry',
  'value',
  'button',
  'icon',
  'row',
  'seek-row',
  'buttons-row',
  'ground',
  'slider',
  'rail',
  'track',
  'fill',
  'thumb',
  'buffered',
  'buffered-range',
  'blocked',
  'blocked-range',
  'hover',
  'edge',
  'preview',
  'preview-frame',
  'preview-image',
  'preview-tile',
  'preview-time',
  'preview-title',
  'dot',
  'text',
  'popup',
  'section',
  'section-label',
  'item',
  'item-image',
  'item-detail',
  'item-text',
  'item-badge',
  'item-glyph',
  'badge-text',
  'glyph-item',
  'page-item',
  'back-item',
  'checked',
  'box',
  'title',
  'detail',
  'category',
  'separator',
  'code',
  'retry',
  'tooltip',
  'tooltip-title',
  'tooltip-text',
  'rate',
  'ring',
  'artwork',
  'heading',
  'subheading',
  'panel',
]);

const SLOTS = new Set([
  // The default slot, named to take a seek-row control into the buttons row.
  '',
  'icon',
  'icon-play',
  'icon-pause',
  'icon-replay',
  'icon-mute',
  'icon-low',
  'icon-high',
  'icon-enter',
  'icon-exit',
  'icon-default',
  'icon-off',
  'icon-on',
  'icon-active',
  'seek',
]);

const TAGS = new Set([
  'mattebox-player',
  'mbx-control-bar',
  'mbx-spacer',
  'mbx-play-button',
  'mbx-mute-button',
  'mbx-volume-slider',
  'mbx-volume',
  'mbx-skip-button',
  'mbx-scan-button',
  'mbx-airplay-button',
  'mbx-pip-button',
  'mbx-fullscreen-button',
  'mbx-start-button',
  'mbx-error-screen',
  'mbx-spinner',
  'mbx-title',
  'mbx-current-time',
  'mbx-duration',
  'mbx-remaining-time',
  'mbx-seek-bar',
  'mbx-live-button',
  'mbx-speed-menu',
  'mbx-chapters-menu',
  'mbx-quality-menu',
  'mbx-audio-menu',
  'mbx-subtitles-menu',
  'mbx-video-menu',
  'mbx-settings-menu',
  'mbx-drm-badge',
  'mbx-marker-button',
  'mbx-diagnostics',
]);

const TOKENS = new Set([
  '--mbx-surface',
  '--mbx-text',
  '--mbx-muted',
  '--mbx-accent',
  '--mbx-error',
  '--mbx-live',
  '--mbx-radius',
  '--mbx-gap',
  '--mbx-pad',
  '--mbx-font',
  '--mbx-preview-width',
  '--mbx-menu-max-height',
  '--mbx-blocked',
  '--mbx-tooltip',
  '--mbx-spot',
  '--mbx-start-plate',
  '--mbx-volume-gap',
  '--mbx-focus',
  '--mbx-popup',
  '--mbx-track',
  '--mbx-tint',
  '--mbx-line',
  '--mbx-progress',
  '--mbx-buffered',
  '--mbx-mono',
  '--mbx-chart-1',
  '--mbx-chart-2',
  '--mbx-chart-3',
  '--mbx-chart-4',
  '--mbx-chart-5',
]);

function all(text: string, pattern: RegExp): string[] {
  return [...text.matchAll(pattern)].map((match) => match[1] ?? '');
}

/** The tokens the player reads as a number of pixels. It reads `10em` as 10 pixels. */
const PIXEL_TOKENS = ['--mbx-preview-width', '--mbx-menu-max-height'];

/** The stylesheet without its comments: what the browser applies. */
function rulesOf(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

describe('the presets', () => {
  it('have unique ids, a name, a description, and both documents', () => {
    const ids = PRESETS.map((preset) => preset.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const preset of PRESETS) {
      expect(preset.name).not.toBe('');
      expect(preset.description).not.toBe('');
      expect(preset.css.trim()).not.toBe('');
      expect(preset.html.trim()).not.toBe('');
    }
    expect(DEFAULT_PRESET.id).toBe('default');
    expect(presetById('reel')?.name).toBe('Reel');
    expect(presetById('none')).toBeUndefined();
  });

  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s says what it is drawn for, in a shape the preview has, with a screenshot',
    (_id, preset) => {
      expect(['video', 'audio']).toContain(preset.media);
      expect(RATIOS as readonly string[]).toContain(preset.shape);
      expect(preset.shows.length).toBeGreaterThan(0);
      // `npm run previews` writes the screenshot.
      expect(preset.preview).toMatch(new RegExp(`${preset.id}[^/]*\\.jpg`));
    },
  );

  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    "%s plays one of the toolbar's streams, of the kind it is drawn for",
    (_id, preset) => {
      const source = readSource(preset.html);
      const stream = streamByUrl(source?.url ?? '');
      expect(stream).toBeDefined();
      expect(stream?.media).toBe(preset.media);
    },
  );

  it('offers a preset for a picture and one for sound alone', () => {
    expect(PRESETS.some((preset) => preset.media === 'video')).toBe(true);
    expect(PRESETS.some((preset) => preset.media === 'audio')).toBe(true);
  });

  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s names one player with a source, and only elements the player has',
    (_id, preset) => {
      expect(all(preset.html, /<(mattebox-player)\b/g)).toHaveLength(1);
      expect(preset.html).toMatch(/<mattebox-player[^>]*\ssrc="https?:\/\//);
      expect(preset.html).toMatch(/<mattebox-player[^>]*\scontrols="custom"/);
      for (const tag of all(preset.html, /<(m(?:attebox|bx)-[a-z-]+)/g))
        expect(TAGS).toContain(tag);
      for (const slot of all(preset.html, /\sslot="([^"]*)"/g)) expect(SLOTS).toContain(slot);
    },
  );

  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s styles only parts, tags and tokens the player has',
    (_id, preset) => {
      for (const part of all(preset.css, /::part\(([^)]+)\)/g)) expect(PARTS).toContain(part);
      for (const tag of all(preset.css, /(?:^|[\s,>+~])(m(?:attebox|bx)-[a-z-]+)/gm)) {
        expect(TAGS).toContain(tag);
      }
      for (const token of all(preset.css, /(--mbx-[a-z0-9-]+)/g)) expect(TOKENS).toContain(token);
      expect(preset.css).not.toContain('!important');
    },
  );

  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s gives the tokens the player reads as pixels a number of pixels',
    (_id, preset) => {
      const rules = rulesOf(preset.css);
      for (const token of PIXEL_TOKENS) {
        for (const value of all(rules, new RegExp(`${token}\\s*:\\s*([^;}]+)`, 'g'))) {
          expect(value.trim()).toMatch(/^\d+(\.\d+)?(px)?$/);
        }
      }
    },
  );

  // The player applies its `saver` with or without a menu. Without `saver`
  // on the quality menu, a viewer has no row to turn it off.
  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s starts with Data saver only where the quality menu offers it',
    (_id, preset) => {
      const level = /<mattebox-player[^>]*\ssaver="([^"]*)"/.exec(preset.html)?.[1];
      if (level === undefined) return;
      expect(['balanced', 'strong', 'maximum']).toContain(level);
      expect(preset.html).toMatch(/<mbx-quality-menu[^>]*\ssaver(="only")?[\s>]/);
    },
  );

  // The stock start button gives its glyph the surface colour under the
  // pointer, for the plate. Without the plate the glyph needs a colour of
  // the preset's own, or it is dark on a dark disc.
  it.each(PRESETS.map((preset) => [preset.id, preset] as const))(
    '%s colours the start glyph under the pointer when it removes the plate',
    (_id, preset) => {
      const rules = rulesOf(preset.css);
      if (!/--mbx-start-plate\s*:\s*none/.test(rules)) return;
      const hover = /mbx-start-button::part\(button\):hover\s*\{([^}]*)\}/.exec(rules)?.[1] ?? '';
      expect(hover).toMatch(/(?:^|[\s;])color\s*:/);
    },
  );
});
