/**
 * The presets: a stylesheet and a markup each, a starting point the gallery
 * writes into the workspace. Adding one is two files, an entry here and a
 * screenshot (`npm run previews`); the preset test checks every part and
 * slot name they use is one the player has.
 */
import type { Media } from '../streams.js';
import broadcastCss from './broadcast.css?raw';
import broadcastHtml from './broadcast.html?raw';
import defaultCss from './default.css?raw';
import defaultHtml from './default.html?raw';
import frostCss from './frost.css?raw';
import frostHtml from './frost.html?raw';
import phoneCss from './phone.css?raw';
import phoneHtml from './phone.html?raw';
import podcastCss from './podcast.css?raw';
import podcastHtml from './podcast.html?raw';
import radioCss from './radio.css?raw';
import radioHtml from './radio.html?raw';
import reelCss from './reel.css?raw';
import reelHtml from './reel.html?raw';
import stripCss from './strip.css?raw';
import stripHtml from './strip.html?raw';
import tubeCss from './tube.css?raw';
import tubeHtml from './tube.html?raw';

export interface Preset {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  /** What the preset is drawn for: a picture, or sound alone. It decides which streams it keeps when applied. */
  readonly media: Media;
  /** The shape the preview holds the player to when the preset is applied: one of the UI state's ratios. */
  readonly shape: string;
  /** What of the player's styling seam the preset uses, a few words each, for the gallery. */
  readonly shows: readonly string[];
  /** The URL of a screenshot, for the gallery. Empty when none was captured. */
  readonly preview: string;
  readonly css: string;
  readonly html: string;
}

/** The screenshots `npm run previews` wrote, by file. */
const PREVIEWS = import.meta.glob<string>('./previews/*.jpg', {
  eager: true,
  query: '?url',
  import: 'default',
});

function previewOf(id: string): string {
  return PREVIEWS[`./previews/${id}.jpg`] ?? '';
}

export const PRESETS: readonly Preset[] = [
  {
    id: 'default',
    name: 'Default',
    description: 'The stock bar with no rule of the page: the look the player has by itself.',
    media: 'video',
    shape: 'fill',
    shows: ['the stock look', 'most of the controls', 'an empty stylesheet'],
    preview: previewOf('default'),
    css: defaultCss,
    html: defaultHtml,
  },
  {
    id: 'frost',
    name: 'Frost',
    description:
      'One thin row in a pane of frosted glass. The volume opens upward beside play, and the seek bar sits among the buttons, between the time and the duration. The arrow keys aim on it before they seek, and a lock marks an encrypted stream.',
    media: 'video',
    shape: '16:9',
    shows: ['slot=""', 'a vertical slider', 'keys that aim', 'DRM lock'],
    preview: previewOf('frost'),
    css: frostCss,
    html: frostHtml,
  },
  {
    id: 'tube',
    name: 'Tube',
    description:
      'The video site bar: a red seek bar across the box, the title at its top, the buttons in pills under the bar. One settings button holds the quality with Data saver, the speed and the audio.',
    media: 'video',
    shape: '16:9',
    shows: ['settings menu', 'data saver', 'grouping elements', 'fade-children'],
    preview: previewOf('tube'),
    css: tubeCss,
    html: tubeHtml,
  },
  {
    id: 'broadcast',
    name: 'Broadcast',
    description:
      'A broadcaster’s player after the SRG SSR theme: the times at the ends of the seek bar, a red start disc, near black menus. A compact box moves play and the skips to the middle. A stream with another version of the picture, such as sign language, gets a menu for it.',
    media: 'video',
    shape: '16:9',
    shows: ['layout tiers', 'menu parts', 'video versions', 'live button'],
    preview: previewOf('broadcast'),
    css: broadcastCss,
    html: broadcastHtml,
  },
  {
    id: 'reel',
    name: 'Reel',
    description:
      'The seek bar on the floor of the box, always shown, the buttons and the time left above it. It starts with Data saver on, offered in place of the qualities, and one settings button keeps every menu in a narrow box.',
    media: 'video',
    shape: '16:9',
    shows: ['data saver on', 'settings menu', 'row order', 'container queries'],
    preview: previewOf('reel'),
    css: reelCss,
    html: reelHtml,
  },
  {
    id: 'phone',
    name: 'Phone',
    description:
      'A shade over the picture, play and the skips in its middle, the seek bar at the foot. The settings open as a sheet, with Data saver in place of the qualities, the speed and the chapters. A tap or a click on the picture hides the controls and the next one shows them.',
    media: 'video',
    shape: '9:16',
    shows: ['settings sheet', 'data saver', 'page elements', 'click-shows'],
    preview: previewOf('phone'),
    css: phoneCss,
    html: phoneHtml,
  },
  {
    id: 'radio',
    name: 'Radio',
    description:
      'Sound alone, after the audio layout of the SRG SSR theme: the poster fills the box, the bar stays, and play is a white disc between the skips. The poster is grey while paused and in colour while it plays.',
    media: 'audio',
    shape: '16:9',
    shows: ['audio', 'state attributes', 'the poster as the picture', 'a bar that stays'],
    preview: previewOf('radio'),
    css: radioCss,
    html: radioHtml,
  },
  {
    id: 'strip',
    name: 'Audio bar',
    description:
      'Sound alone as one black row, after the audio only mode of the SRG SSR theme: no picture, a player as tall as its bar, and the speed as a value in a pill.',
    media: 'audio',
    shape: 'fill',
    shows: ['audio', 'slot=""', 'the speed as a value'],
    preview: previewOf('strip'),
    css: stripCss,
    html: stripHtml,
  },
  {
    id: 'podcast',
    name: 'Podcast',
    description:
      'A light card: the artwork and the title, a play button whose ring fills with the position, the skips, the chapters, and a speed up to 3×.',
    media: 'audio',
    shape: 'fill',
    shows: ['audio', '--mbx-progress', 'chapters', 'light theme tokens'],
    preview: previewOf('podcast'),
    css: podcastCss,
    html: podcastHtml,
  },
];

export const DEFAULT_PRESET = PRESETS[0] as Preset;

export function presetById(id: string): Preset | undefined {
  return PRESETS.find((preset) => preset.id === id);
}
