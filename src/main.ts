/**
 * The editor page: two documents in Monaco, the player in a preview, and a
 * toolbar that writes presets and streams into the documents. The documents
 * are the one truth: the preview shows them, the page saves them, a share
 * link carries them. The gallery and the part picker write into them too.
 */

// Imported, not referenced from the HTML: only an import gives the file a
// URL the dev server and the build serve.
import logo from '../docs/logo.svg';
import { MbeCodeEditor } from './elements/code-editor.js';
import { MbePresetGallery, type PresetChooseDetail } from './elements/preset-gallery.js';
import { MbePreview, type PartPickDetail, type PlayerSizeDetail } from './elements/preview.js';
import { MbeSplitView } from './elements/split-view.js';
import { readSource, withSource } from './markup.js';
import { menu } from './menu.js';
import { ruleFor } from './parts.js';
import { PRESETS, presetById } from './presets/index.js';
import { decodeShare, encodeShare } from './share.js';
import { STREAMS, streamByUrl } from './streams.js';
import { tabs } from './tabs.js';
import {
  DOCKS,
  isRatio,
  loadUiState,
  RATIOS,
  type Ratio,
  saveUiState,
  type UiState,
} from './ui-state.js';
import {
  clearWorkspace,
  DOCUMENTS,
  type DocumentId,
  defaultWorkspace,
  FILE_NAMES,
  isPristine,
  loadWorkspace,
  saveWorkspace,
  type Workspace,
  withPreset,
} from './workspace.js';

MbeSplitView.define();
MbePreview.define();
MbeCodeEditor.define();
MbePresetGallery.define();

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (element === null) throw new Error(`#${id} is not on the page`);
  return element as T;
}

byId<HTMLImageElement>('logo').src = logo;

const editor = byId<MbeCodeEditor>('editor');
const preview = byId<MbePreview>('preview');
const split = byId<MbeSplitView>('split');
const status = byId<HTMLParagraphElement>('status');

/** One line under the workbench, for what an action did. */
function say(text: string): void {
  status.textContent = text;
}

// ---- a question, asked in a dialog ----------------------------------------

const dialog = byId<HTMLDialogElement>('confirm');
const dialogText = byId<HTMLParagraphElement>('confirm-text');

function ask(question: string): Promise<boolean> {
  dialogText.textContent = question;
  dialog.returnValue = '';
  dialog.showModal();
  return new Promise((resolve) => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue === 'ok'), { once: true });
  });
}

// ---- the room: one button, naming the room it would switch to -------------

menu(byId('theme-menu-button'), byId('theme-menu'));
menu(byId('view-menu-button'), byId('view-menu'));

/** The toggle's icons, the ones the website draws: a sun for light, a moon for dark. */
const SUN =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const MOON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
const THEME_KEY = 'mattebox.editor.theme';
const themeButton = byId<HTMLButtonElement>('theme-toggle');
const system = window.matchMedia('(prefers-color-scheme: dark)');

function currentTheme(): 'light' | 'dark' {
  const set = document.documentElement.dataset.theme;
  if (set === 'light' || set === 'dark') return set;
  return system.matches ? 'dark' : 'light';
}

function paintTheme(): void {
  const dark = currentTheme() === 'dark';
  // The icon shows the room in use, and the label says what a press does.
  themeButton.innerHTML = dark ? MOON : SUN;
  const label = `Colour scheme: ${dark ? 'dark' : 'light'}. Switch to ${dark ? 'light' : 'dark'}`;
  themeButton.title = label;
  themeButton.setAttribute('aria-label', label);
  editor.theme = dark;
}

themeButton.addEventListener('click', () => {
  document.documentElement.dataset.theme = currentTheme() === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_KEY, currentTheme());
  } catch {
    // Storage may be unavailable; the room still changes.
  }
  paintTheme();
});
// Follows the system until a choice is made.
system.addEventListener('change', paintTheme);

// ---- the workspace: the documents, where they came from, where they go ----

/** A share link wins over what was saved, which wins over the default preset. */
async function arrival(): Promise<Workspace> {
  const shared = await decodeShare(location.hash);
  if (shared !== null) {
    say('Opened a shared theme.');
    return shared;
  }
  return loadWorkspace(localStorage) ?? defaultWorkspace();
}

let workspace = await arrival();

const presetButton = byId<HTMLButtonElement>('preset-button');
const gallery = byId<MbePresetGallery>('gallery');
const streamSelect = byId<HTMLSelectElement>('stream');

gallery.presets = PRESETS;
for (const [index, stream] of STREAMS.entries())
  streamSelect.append(new Option(stream.label, String(index)));
const otherStream = new Option('Another URL, in the markup', 'other');
streamSelect.append(otherStream);

/** What the toolbar says about the documents: which preset they started from, and which stream. */
function paintWorkspace(): void {
  const preset = presetById(workspace.preset);
  const name =
    preset === undefined
      ? 'Your own'
      : isPristine(workspace)
        ? preset.name
        : `${preset.name}, edited`;
  presetButton.textContent = name;
  presetButton.setAttribute('aria-label', `Preset: ${name}. Open the gallery`);
  const source = readSource(workspace.html);
  const known = source === null ? undefined : streamByUrl(source.url);
  otherStream.hidden = known !== undefined;
  streamSelect.value = known === undefined ? 'other' : String(STREAMS.indexOf(known));
}

/** Puts the documents on the page: the panes, the preview, the toolbar, and storage. */
function present(): void {
  editor.open('css', 'css', workspace.css);
  editor.open('html', 'html', workspace.html);
  preview.css = workspace.css;
  preview.html = workspace.html;
  saveWorkspace(localStorage, workspace);
  paintWorkspace();
}

/**
 * An edit reaches the preview as it is typed. A stylesheet is cheap to
 * apply, so it follows the keystroke; the markup rebuilds the player, which
 * restarts playback, so it waits for a short pause in the typing.
 */
const DELAY: Readonly<Record<DocumentId, number>> = { css: 50, html: 300 };
const pending = new Map<DocumentId, ReturnType<typeof setTimeout>>();

function apply(id: DocumentId): void {
  if (id === 'css') preview.css = workspace.css;
  else preview.html = workspace.html;
}

editor.addEventListener('document-change', (event) => {
  const { id, value } = (event as CustomEvent<{ id: string; value: string }>).detail;
  if (id !== 'css' && id !== 'html') return;
  workspace = { ...workspace, [id]: value };
  clearTimeout(pending.get(id));
  pending.set(
    id,
    setTimeout(() => {
      pending.delete(id);
      apply(id);
    }, DELAY[id]),
  );
  saveWorkspace(localStorage, workspace);
  paintWorkspace();
});

/** Replaces the documents outright: a preset, a stream, a reset. */
function replace(next: Workspace): void {
  for (const id of DOCUMENTS) clearTimeout(pending.get(id));
  pending.clear();
  workspace = next;
  present();
}

present();

// ---- the layout: the tabs, the dock, the split, the shape ----------------

let ui: UiState = loadUiState(localStorage);

function layout(next: Partial<UiState>): void {
  ui = { ...ui, ...next };
  saveUiState(localStorage, ui);
}

const documentTabs = tabs(byId('tabs'), (id) => {
  editor.show(id);
  editor.focus();
  layout({ tab: id as DocumentId });
});
documentTabs.select(ui.tab);
editor.show(ui.tab);

const dockItems = [...document.querySelectorAll<HTMLButtonElement>('[data-dock]')];
function paintDock(): void {
  for (const item of dockItems)
    item.setAttribute('aria-checked', String(item.dataset.dock === ui.dock));
}
for (const item of dockItems) {
  item.addEventListener('click', () => {
    const dock = DOCKS.find((name) => name === item.dataset.dock) ?? 'right';
    split.dock = dock;
    layout({ dock });
    paintDock();
  });
}
split.dock = ui.dock;
split.split = ui.split;
paintDock();
// The bar is dragged: the share is saved, so the page comes back as it was left.
split.addEventListener('split-change', () => {
  layout({ split: split.split });
});

const ratioSelect = byId<HTMLSelectElement>('ratio');
for (const ratio of RATIOS) {
  ratioSelect.append(new Option(ratio === 'fill' ? 'Fill the pane' : ratio, ratio));
}
/** Holds the player to a shape: the select, the preview and the saved layout. */
function shape(ratio: Ratio): void {
  ratioSelect.value = ratio;
  preview.ratio = ratio;
  layout({ ratio });
}
shape(ui.ratio);
ratioSelect.addEventListener('change', () => {
  shape(isRatio(ratioSelect.value) ? ratioSelect.value : 'fill');
});

const playerSize = byId<HTMLSpanElement>('player-size');
preview.addEventListener('player-size', (event) => {
  const { width, height } = (event as CustomEvent<PlayerSizeDetail>).detail;
  playerSize.textContent = width === 0 ? '' : `${width} × ${height}`;
});

paintTheme();

// ---- the picker: a press on the preview writes a rule ---------------------

const pickButton = byId<HTMLButtonElement>('pick');
pickButton.addEventListener('click', () => {
  preview.picking = !preview.picking;
  pickButton.setAttribute('aria-pressed', String(preview.picking));
  if (preview.picking) {
    say('Point at the player and press. A rule for what you press goes into theme.css.');
  }
});
preview.addEventListener('pick-end', () => {
  pickButton.setAttribute('aria-pressed', 'false');
});
preview.addEventListener('part-pick', (event) => {
  const { selector } = (event as CustomEvent<PartPickDetail>).detail;
  documentTabs.select('css');
  layout({ tab: 'css' });
  // The caret lands on the rule's empty line: three characters before the end.
  editor.appendText('css', ruleFor(selector), 3);
  say(`Added a rule for ${selector} to theme.css.`);
});

// ---- the toolbar: presets and streams write the documents -----------------

presetButton.addEventListener('click', () => {
  gallery.open(workspace.preset);
});

gallery.addEventListener('preset-choose', async (event) => {
  const preset = presetById((event as CustomEvent<PresetChooseDetail>).detail.id);
  if (preset === undefined) return;
  const go =
    isPristine(workspace) ||
    (await ask(`Replace both documents with the ${preset.name} preset? Your edits will be lost.`));
  if (!go) return;
  const before = readSource(workspace.html)?.url;
  replace(withPreset(workspace, preset));
  // The preset comes up in the shape it is drawn for.
  if (isRatio(preset.shape)) shape(preset.shape);
  const source = readSource(workspace.html);
  const stream = source === null ? undefined : streamByUrl(source.url);
  say(
    stream !== undefined && source?.url !== before
      ? `Applied the ${preset.name} preset. It plays ${stream.label}, the kind of stream it is drawn for.`
      : `Applied the ${preset.name} preset.`,
  );
});

streamSelect.addEventListener('change', () => {
  const stream = STREAMS[Number(streamSelect.value)];
  if (stream === undefined) {
    paintWorkspace();
    return;
  }
  replace({ ...workspace, html: withSource(workspace.html, stream) });
  say(`The markup now plays ${stream.label}.`);
});

// ---- the actions: copy, download, share, reset ----------------------------

async function copy(text: string, what: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    say(`Copied ${what}.`);
  } catch {
    say(`Could not copy ${what}: the browser refused the clipboard.`);
  }
}

byId('copy-css').addEventListener('click', () => copy(workspace.css, FILE_NAMES.css));
byId('copy-html').addEventListener('click', () => copy(workspace.html, FILE_NAMES.html));

function download(name: string, text: string, type: string): void {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // The browser has the download by now; the URL can go.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

byId('download').addEventListener('click', () => {
  download(FILE_NAMES.css, workspace.css, 'text/css');
  download(FILE_NAMES.html, workspace.html, 'text/html');
  say(`Downloaded ${FILE_NAMES.css} and ${FILE_NAMES.html}.`);
});

byId('share').addEventListener('click', async () => {
  const hash = await encodeShare(workspace);
  const url = new URL(location.href);
  url.hash = hash;
  history.replaceState(history.state, '', url);
  await copy(url.href, 'a link to this theme');
});

byId('reset').addEventListener('click', async () => {
  if (!(await ask('Forget the documents and start again from the default preset?'))) return;
  clearWorkspace(localStorage);
  const url = new URL(location.href);
  url.hash = '';
  history.replaceState(history.state, '', url);
  replace(defaultWorkspace());
  say('Back to the default preset.');
});
