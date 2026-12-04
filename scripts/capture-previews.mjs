// `npm run previews`: writes the gallery's screenshot of every preset to
// `src/presets/previews/<id>.jpg`. Run it after a preset is added or
// changed; `npm run previews -- --only=radio,podcast` captures some of them.
//
// Each preset is put on the editor's own page, through the storage keys the
// page reads, so the picture is the preview's. The stream plays, the
// position moves to a frame worth showing, and the pointer rests on the
// player so the controls are up. Firefox runs it: Playwright's Chromium
// has no H.264 decoder, and the streams are H.264.
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { firefox } from 'playwright';
import { createServer } from 'vite';

const OUT = fileURLToPath(new URL('../src/presets/previews/', import.meta.url));

/** The page's storage keys, from `workspace.ts` and `ui-state.ts`. */
const WORKSPACE_KEY = 'mattebox.editor.workspace';
const UI_STATE_KEY = 'mattebox.editor.ui';

/** The box the preview is given, by the preset's shape. A picture without one takes the last. */
const BOXES = {
  '16:9': [640, 360],
  '9:16': [360, 640],
  '4:3': [600, 450],
  '1:1': [560, 560],
  '21:9': [700, 300],
};
const FILL = { video: [640, 400], audio: [640, 900] };

/** A preset in flow, for sound alone, is as tall as its content: the box follows it, at the gallery frame's 16:10. */
const FRAME = 1.6;
const AIR = 24;

/** Where the video stream is shown from, in seconds: a lit frame, after the dark opening. */
const VIDEO_POSITION = 125;

/** How long the page, the load and a seek may take, in milliseconds. The demo streams can be slow. */
const PATIENCE_MS = 90_000;

const only = process.argv
  .find((argument) => argument.startsWith('--only='))
  ?.slice('--only='.length)
  .split(',');

const server = await createServer({ server: { port: 0 }, logLevel: 'silent' });
await server.listen();
const url = server.resolvedUrls?.local[0];
const { PRESETS } = await server.ssrLoadModule('/src/presets/index.ts');
const wanted = PRESETS.filter((preset) => only === undefined || only.includes(preset.id));

// Firefox draws a picture-in-picture toggle of its own over a video under
// the pointer, which is not the player's.
const browser = await firefox.launch({
  firefoxUserPrefs: { 'media.videocontrols.picture-in-picture.video-toggle.enabled': false },
});
await mkdir(OUT, { recursive: true });
let failed = 0;
try {
  for (const preset of wanted) {
    const [width, height] = BOXES[preset.shape] ?? FILL[preset.media];
    const context = await browser.newContext({
      colorScheme: 'dark',
      viewport: { width: 1280, height: 900 },
      deviceScaleFactor: 1.5,
    });
    const page = await context.newPage();
    try {
      await page.addInitScript(
        ([workspaceKey, uiKey, workspace]) => {
          localStorage.setItem(workspaceKey, JSON.stringify(workspace));
          localStorage.setItem(
            uiKey,
            JSON.stringify({ dock: 'right', split: 50, ratio: 'fill', tab: 'css' }),
          );
        },
        [WORKSPACE_KEY, UI_STATE_KEY, { css: preset.css, html: preset.html, preset: preset.id }],
      );
      await page.goto(url, { waitUntil: 'load' });
      const player = page.locator('mbe-preview mattebox-player');
      await player.waitFor({ timeout: PATIENCE_MS });
      // The preview leaves its pane for a box of the size wanted, in the corner of the page.
      await page.evaluate(
        ([w, h]) => {
          const preview = document.querySelector('mbe-preview');
          preview.style.cssText = `position: fixed; top: 0; left: 0; z-index: 1000; width: ${w}px; height: ${h}px;`;
        },
        [width, height],
      );
      let box = [width, height];
      if (preset.media === 'audio' && preset.shape === 'fill') {
        box = await page.evaluate(
          ([frame, air]) => {
            const preview = document.querySelector('mbe-preview');
            const element = preview.shadowRoot.querySelector('mattebox-player');
            // What the player draws, from its topmost child to its lowest.
            const boxes = [...element.children]
              .map((child) => child.getBoundingClientRect())
              .filter((rect) => rect.width > 0 && rect.height > 0 && rect.height < innerHeight);
            const top = Math.min(...boxes.map((rect) => rect.top));
            const bottom = Math.max(...boxes.map((rect) => rect.bottom));
            // Never under the compact tier's limits: 480 wide, 320 high.
            const tall = Math.max(340, Math.ceil(bottom - top + air * 2));
            const wide = Math.ceil(tall * frame);
            preview.style.width = `${wide}px`;
            preview.style.height = `${tall}px`;
            return [wide, tall];
          },
          [FRAME, AIR],
        );
      }
      await page.evaluate(() => {
        const video = document.querySelector('mbe-preview').shadowRoot.querySelector('video');
        video.muted = true;
        return video.play();
      });
      const playing = () =>
        page.waitForFunction(
          (after) => {
            const video = document.querySelector('mbe-preview').shadowRoot.querySelector('video');
            return !video.seeking && video.readyState >= 3 && video.currentTime > after;
          },
          preset.media === 'video' ? VIDEO_POSITION : 1,
          { timeout: PATIENCE_MS },
        );
      if (preset.media === 'video') {
        await page.waitForFunction(
          () =>
            document.querySelector('mbe-preview').shadowRoot.querySelector('video').currentTime > 0,
          undefined,
          { timeout: PATIENCE_MS },
        );
        // Through the player's media, as its guide says to seek.
        await page.evaluate((position) => {
          const element = document
            .querySelector('mbe-preview')
            .shadowRoot.querySelector('mattebox-player');
          element.media.currentTime = position;
        }, VIDEO_POSITION);
      }
      await playing();
      // The pointer on the picture shows the bar, and a moment lets the transitions end.
      await page.mouse.move(box[0] * 0.4, box[1] * 0.4);
      await page.waitForTimeout(1200);
      await page.mouse.move(box[0] * 0.42, box[1] * 0.42);
      await page.waitForTimeout(300);
      await player.screenshot({ path: `${OUT}${preset.id}.jpg`, type: 'jpeg', quality: 82 });
      process.stdout.write(`${preset.id}.jpg\n`);
    } catch (error) {
      failed += 1;
      process.stderr.write(`${preset.id}: ${error instanceof Error ? error.message : error}\n`);
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
  await server.close();
}

if (failed > 0) {
  process.stderr.write(`${failed} of ${wanted.length} previews were not captured.\n`);
  process.exit(1);
}
process.stdout.write(`Captured ${wanted.length} previews.\n`);
