// Shows niqqud on screen without touching the game's text: a MutationObserver
// rewrites Hebrew text nodes as React renders them (and back when switched off).
// Speech, saved data and logic keep using the unpointed strings.
// Areas meant for adults (the parents' area) opt out with data-no-niqqud.
import { pointText } from '../engine/niqqud';

const original = new WeakMap<Text, string>();
const pointed = new WeakMap<Text, string>();
let observer: MutationObserver | null = null;
let rootEl: HTMLElement | null = null;

const SKIP = '[data-no-niqqud], script, style, textarea, input, [lang="en"]';

function pointNode(node: Text) {
  const value = node.nodeValue ?? '';
  if (pointed.get(node) === value) return; // our own write
  if (!/[א-ת]/.test(value)) return;
  const el = node.parentElement;
  if (!el || el.closest(SKIP)) return;
  const p = pointText(value);
  original.set(node, value);
  pointed.set(node, p);
  if (p !== value) node.nodeValue = p;
}

function walk(root: Node, fn: (t: Text) => void) {
  if (root.nodeType === Node.TEXT_NODE) return fn(root as Text);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = w.nextNode())) fn(n as Text);
}

function restoreNode(node: Text) {
  const p = pointed.get(node);
  if (p !== undefined && node.nodeValue === p) node.nodeValue = original.get(node) ?? p;
  pointed.delete(node);
  original.delete(node);
}

export function setNiqqud(on: boolean, root: HTMLElement | null) {
  if (!root || typeof MutationObserver === 'undefined') return;
  if (on) {
    if (observer && rootEl === root) return;
    observer?.disconnect();
    rootEl = root;
    walk(root, pointNode);
    observer = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'characterData') pointNode(r.target as Text);
        else r.addedNodes.forEach((n) => walk(n, pointNode));
      }
    });
    observer.observe(root, { subtree: true, childList: true, characterData: true });
  } else {
    observer?.disconnect();
    observer = null;
    if (rootEl) walk(rootEl, restoreNode);
    rootEl = null;
  }
  document.documentElement.toggleAttribute('data-niqqud', on);
}
