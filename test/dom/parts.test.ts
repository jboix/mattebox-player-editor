import { afterEach, describe, expect, it } from 'vitest';
import { pick, ruleFor } from '../../src/parts.js';

/** A player with a control, as the page's markup makes them, and a part inside the control's shadow tree. */
function build(part: string | null): {
  player: HTMLElement;
  control: HTMLElement;
  inner: HTMLElement;
} {
  const player = document.createElement('mattebox-player');
  const control = document.createElement('mbx-seek-bar');
  const inner = document.createElement('div');
  if (part !== null) inner.setAttribute('part', part);
  control.attachShadow({ mode: 'open' }).append(inner);
  player.append(control);
  document.body.append(player);
  return { player, control, inner };
}

/** What `composedPath()` gives for a press on `node`: the node, then everything above it through the shadow hosts. */
function pathFrom(node: Node): EventTarget[] {
  const path: EventTarget[] = [];
  let at: Node | null = node;
  while (at !== null) {
    path.push(at);
    at = at instanceof ShadowRoot ? at.host : at.parentNode;
  }
  path.push(window);
  return path;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe('pick', () => {
  it('names a part by its control and its name', () => {
    const { inner } = build('thumb');
    expect(pick(pathFrom(inner))).toEqual({ selector: 'mbx-seek-bar::part(thumb)', node: inner });
  });

  it('takes the most specific name, and never a state', () => {
    expect(pick(pathFrom(build('row seek-row').inner))?.selector).toBe(
      'mbx-seek-bar::part(seek-row)',
    );
    expect(pick(pathFrom(build('item rate-item checked').inner))?.selector).toBe(
      'mbx-seek-bar::part(rate-item)',
    );
  });

  it('names the nearest part above a node that has none', () => {
    const { inner } = build('track');
    const fill = document.createElement('span');
    inner.append(fill);
    expect(pick(pathFrom(fill))).toEqual({ selector: 'mbx-seek-bar::part(track)', node: inner });
  });

  it('narrows a part to the smallest one of its control under the pointer', () => {
    const { control, inner } = build('slider');
    const track = document.createElement('div');
    track.setAttribute('part', 'track');
    const thumb = document.createElement('div');
    thumb.setAttribute('part', 'thumb');
    const unnamed = document.createElement('div');
    unnamed.setAttribute('part', 'checked');
    control.shadowRoot?.append(track, thumb, unnamed);
    // jsdom lays nothing out, so each node is given the box a browser would.
    const place = (node: Element, left: number, top: number, width: number, height: number) => {
      node.getBoundingClientRect = () =>
        ({ left, top, width, height, right: left + width, bottom: top + height }) as DOMRect;
    };
    place(inner, 0, 0, 200, 40);
    place(track, 8, 18, 184, 4);
    place(thumb, 50, 14, 12, 12);
    place(unnamed, 54, 18, 2, 2);
    // The line that follows the pointer is under it every time, and is never the answer.
    const line = document.createElement('div');
    line.setAttribute('part', 'hover');
    control.shadowRoot?.append(line);
    place(line, 55, 0, 2, 40);
    // The slider takes the pointer everywhere; the point says which part is under it.
    expect(pick(pathFrom(inner), { x: 56, y: 20 })).toEqual({
      selector: 'mbx-seek-bar::part(thumb)',
      node: thumb,
    });
    expect(pick(pathFrom(inner), { x: 120, y: 20 })?.selector).toBe('mbx-seek-bar::part(track)');
    expect(pick(pathFrom(inner), { x: 120, y: 5 })?.selector).toBe('mbx-seek-bar::part(slider)');
    // Without a point the path alone decides.
    expect(pick(pathFrom(inner))?.selector).toBe('mbx-seek-bar::part(slider)');
  });

  it('names a control by its tag when nothing inside it has a part', () => {
    const { control, inner } = build(null);
    expect(pick(pathFrom(inner))).toEqual({ selector: 'mbx-seek-bar', node: control });
    expect(pick(pathFrom(control))?.selector).toBe('mbx-seek-bar');
  });

  it("names the player, its video, and the page's own elements inside it", () => {
    const { player } = build(null);
    expect(pick(pathFrom(player))?.selector).toBe('mattebox-player');
    const video = document.createElement('video');
    const group = document.createElement('div');
    group.className = 'pill clock';
    const glyph = document.createElement('span');
    player.append(video, group, glyph);
    expect(pick(pathFrom(video))?.selector).toBe('mattebox-player > video');
    expect(pick(pathFrom(group))?.selector).toBe('.pill');
    expect(pick(pathFrom(glyph))?.selector).toBe('mattebox-player span');
  });

  it('names nothing outside a player', () => {
    const outside = document.createElement('div');
    outside.setAttribute('part', 'stage');
    document.body.append(outside);
    expect(pick(pathFrom(outside))).toBeNull();
    expect(pick([])).toBeNull();
  });
});

describe('ruleFor', () => {
  it('is an empty rule with a line to type on', () => {
    expect(ruleFor('mbx-seek-bar::part(thumb)')).toBe('\nmbx-seek-bar::part(thumb) {\n  \n}\n');
  });
});
