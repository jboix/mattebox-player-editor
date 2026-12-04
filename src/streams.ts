/**
 * The streams the toolbar offers, one per kind the controls take a shape
 * for: what the picture is, whether there is one, whether the stream is
 * live, and whether it can be seeked back. The format is not the point.
 * The chosen one is written into the markup, so the pane shows what plays.
 *
 * The posters are the Shaka demo's icons, and the chapters are the
 * player demo's tracks, hosted with it: a track from another origin needs
 * `crossorigin` on the player. The heading and the subheading are what a
 * `<mbx-title>` in the markup shows: the stream carries neither.
 *
 * The stream for sound alone is the film's sound without its picture: the
 * origin filters the same stream to its audio tracks. Its poster is the
 * film's own, from Wikimedia Commons (CC BY 3.0, Blender Foundation), tall
 * enough to fill a box or a card.
 */
import type { Source } from './markup.js';

const ICONS = 'https://storage.googleapis.com/shaka-asset-icons';
const CHAPTERS = 'https://demo.mattebox.ch/chapters';

/** What a stream carries: a picture, or sound alone. A preset is drawn for one of the two. */
export type Media = 'video' | 'audio';

export interface Stream extends Source {
  readonly label: string;
  readonly media: Media;
}

export const STREAMS: readonly Stream[] = [
  {
    label: 'Video, with chapters',
    media: 'video',
    heading: 'Tears of Steel',
    subheading: 'Blender Studio',
    url: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8',
    poster: `${ICONS}/tears_of_steel.png`,
    chapters: `${CHAPTERS}/tears-of-steel.vtt`,
    crossorigin: 'anonymous',
  },
  {
    label: 'Video with DRM',
    media: 'video',
    heading: 'Angel One',
    subheading: 'Widevine',
    url: 'https://storage.googleapis.com/shaka-demo-assets/angel-one-widevine/dash.mpd',
    licenseUrl: 'https://cwip-shaka-proxy.appspot.com/no_auth',
    poster: `${ICONS}/angel_one.png`,
  },
  {
    label: 'Audio only',
    media: 'audio',
    heading: 'Tears of Steel',
    subheading: 'Blender Studio, sound only',
    url: 'https://demo.unified-streaming.com/k8s/features/stable/video/tears-of-steel/tears-of-steel.ism/.m3u8?filter=(type%3D%3D%22audio%22)',
    poster:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Tos-poster.png/500px-Tos-poster.png',
    chapters: `${CHAPTERS}/tears-of-steel.vtt`,
    crossorigin: 'anonymous',
  },
  {
    label: 'Live',
    media: 'video',
    heading: 'Test picture',
    subheading: 'DASH-IF live simulator',
    url: 'https://livesim2.dashif.org/livesim2/testpic_2s/Manifest.mpd',
  },
  {
    label: 'Live with DVR',
    media: 'video',
    heading: 'RTS Info',
    subheading: 'Live, with two hours behind it',
    url: 'https://rtsinfo-d.akamaized.net/out/v1/lsvs/rts-info/cmaf/hls-master.m3u8?dw=7201',
  },
];

/** The stream whose URL the markup names, or undefined for one of the page's own. */
export function streamByUrl(url: string): Stream | undefined {
  return STREAMS.find((stream) => stream.url === url);
}
