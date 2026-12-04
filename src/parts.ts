/**
 * What the pointer is over in the preview, as the selector a page would
 * write for it: a control's tag and the `::part()` of what it draws. The
 * preview's picker reads it from an event's path, and writes it into the
 * stylesheet document.
 *
 * It reads the `part` attributes the player's controls carry, which are
 * the public names of its styling seam (the player's guide, chapter 03,
 * "Styling"). It reads nothing else of a control's shadow tree and writes
 * nothing into it.
 */

/** A part's name that says a state, not a thing: the selector takes the thing. */
const STATES = new Set(['checked']);

/** The seek bar's line under the pointer. It follows the pointer, so it would be the smallest part under it every time. */
const FOLLOWERS = new Set(['hover']);

export interface Picked {
  /** What a page writes to style it. */
  readonly selector: string;
  /** The node the selector names, to outline it. */
  readonly node: Element;
}

function isElement(target: EventTarget | undefined): target is Element {
  return typeof Element !== 'undefined' && target instanceof Element;
}

/** Whether the tag is one of the player's: the player itself or a control. */
function isPlayers(node: Element): boolean {
  return node.localName === 'mattebox-player' || node.localName.startsWith('mbx-');
}

/**
 * The most specific name of a part: the last one that is not a state. The
 * bar's seek row carries `row seek-row`, and a chosen menu item carries
 * `item rate-item checked`.
 */
function partName(node: Element): string | null {
  const names = (node.getAttribute('part') ?? '').split(/\s+/).filter((name) => name !== '');
  const things = names.filter((name) => !STATES.has(name));
  return things[things.length - 1] ?? null;
}

export interface Point {
  readonly x: number;
  readonly y: number;
}

/**
 * The smallest part of a control under a point, among the parts of the
 * shadow tree `found` is in, or `found` itself. The path of an event stops
 * at what takes the pointer, and a slider's thumb, its fill and its
 * buffered ranges take none, so the path alone would never name them.
 */
function smallest(found: Element, root: ShadowRoot, point: Point): Element {
  const area = (node: Element): number => {
    const box = node.getBoundingClientRect();
    const over =
      point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom;
    return over ? box.width * box.height : 0;
  };
  let best = found;
  let least = area(found);
  for (const node of root.querySelectorAll('[part]')) {
    const name = partName(node);
    if (name === null || FOLLOWERS.has(name)) continue;
    const size = area(node);
    if (size > 0 && (least === 0 || size < least)) {
      best = node;
      least = size;
    }
  }
  return best;
}

/**
 * The selector for the innermost thing on an event's path that a page can
 * style, or null when the path holds nothing of the player's. `path` is
 * `event.composedPath()`, innermost first. With the pointer's `point`, a
 * part is narrowed to the smallest one of its control under that point.
 *
 * A node with a `part` in a control's shadow tree gives the control's tag
 * and `::part()`. A control itself gives its tag. The video gives the
 * child selector the guide uses. Anything else inside the player, an
 * element of the page's own, gives its first class, or its tag under the
 * player's.
 */
export function pick(path: readonly EventTarget[], point?: Point): Picked | null {
  for (const [index, target] of path.entries()) {
    if (!isElement(target)) continue;
    const root = target.getRootNode();
    const host = root instanceof ShadowRoot ? root.host : null;
    if (partName(target) !== null && root instanceof ShadowRoot && isPlayers(root.host)) {
      const node = point === undefined ? target : smallest(target, root, point);
      return { selector: `${root.host.localName}::part(${partName(node)})`, node };
    }
    if (isPlayers(target)) return { selector: target.localName, node: target };
    // A node without a part in a control's shadow tree has no name a page can use.
    if (host !== null && isPlayers(host)) continue;
    // The page's own nodes count only inside a player.
    const inside = path.slice(index + 1).some((above) => isElement(above) && isPlayers(above));
    if (!inside) continue;
    if (target.localName === 'video') return { selector: 'mattebox-player > video', node: target };
    const first = target.classList[0];
    const selector = first === undefined ? `mattebox-player ${target.localName}` : `.${first}`;
    return { selector, node: target };
  }
  return null;
}

/** An empty rule for a selector, ready to fill, as the stylesheet document's last lines. */
export function ruleFor(selector: string): string {
  return `\n${selector} {\n  \n}\n`;
}
