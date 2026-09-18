'use strict';

// Exercise the real browser controller without adding a DOM or timer dependency.
// This small DOM models only the APIs the game uses; assertions inspect rendered
// state and dispatched events, never private variables or source-code strings.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const sources = Object.fromEntries(['index.html', 'i18n.js', 'levels.js', 'solver.js', 'icons.js', 'game.js']
  .map((name) => [name, fs.readFileSync(path.join(root, name), 'utf8')]));

class Element {
  constructor(tag, document) {
    this.tagName = tag.toUpperCase();
    this.ownerDocument = document;
    this.children = [];
    this.attributes = {};
    this.dataset = {};
    this.listeners = {};
    this.style = {
      setProperty(name, value) { this[name] = value; },
      removeProperty(name) { delete this[name]; },
      getPropertyValue(name) { return this[name] || ''; }
    };
    this.hidden = false;
    this.disabled = false;
    this.clientWidth = 600;
    this.offsetWidth = 600;
    this._text = '';
    this._html = '';
    const node = this;
    this.classList = {
      contains(name) { return node.className.split(/\s+/).includes(name); },
      add(...names) { node.className = [...new Set([...node.className.split(/\s+/).filter(Boolean), ...names])].join(' '); },
      remove(...names) { node.className = node.className.split(/\s+/).filter((name) => !names.includes(name)).join(' '); },
      toggle(name, force) {
        const add = force === undefined ? !this.contains(name) : force;
        this[add ? 'add' : 'remove'](name);
        return add;
      }
    };
  }
  get className() { return this.attributes.class || ''; }
  set className(value) { this.attributes.class = value; }
  get id() { return this.attributes.id || ''; }
  get parentElement() { return this.parentNode; }
  get lastChild() { return this.children[this.children.length - 1]; }
  get firstChild() { return this.children[0]; }
  get textContent() { return this._text + this.children.map((child) => child.textContent).join(''); }
  set textContent(value) { this.clearChildren(); this._text = String(value); this._html = ''; }
  get innerHTML() { return this._html; }
  set innerHTML(value) {
    this.clearChildren();
    this._text = '';
    this._html = String(value);
    parseMarkup(this._html, this);
  }
  clearChildren() { this.children.forEach((child) => { child.parentNode = null; }); this.children = []; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  remove() {
    if (this.parentNode) this.parentNode.children = this.parentNode.children.filter((child) => child !== this);
    this.parentNode = null;
  }
  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name.startsWith('data-')) this.dataset[name.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())] = String(value);
    if (name === 'hidden' || name === 'disabled') this[name] = true;
  }
  getAttribute(name) { return this.attributes[name] ?? null; }
  removeAttribute(name) {
    delete this.attributes[name];
    if (name === 'hidden' || name === 'disabled') this[name] = false;
  }
  hasAttribute(name) { return name in this.attributes; }
  focus() { this.ownerDocument.activeElement = this; }
  contains(node) { return node === this || this.children.some((child) => child.contains(node)); }
  matches(selector) {
    return selector.split(',').some((part) => {
      let candidate = part.trim();
      const exclusions = [...candidate.matchAll(/:not\(([^)]+)\)/g)];
      if (exclusions.some((match) => this.matches(match[1]))) return false;
      candidate = candidate.replace(/:not\([^)]+\)/g, '');
      const tag = candidate.match(/^[a-z][\w-]*/i);
      if (tag && this.tagName !== tag[0].toUpperCase()) return false;
      for (const match of candidate.matchAll(/#([\w-]+)/g)) if (this.id !== match[1]) return false;
      for (const match of candidate.matchAll(/\.([\w-]+)/g)) if (!this.classList.contains(match[1])) return false;
      for (const match of candidate.matchAll(/\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\]/g)) {
        const value = ['hidden', 'disabled'].includes(match[1])
          ? (this[match[1]] ? '' : null) : this.getAttribute(match[1]);
        if (value === null || (match[2] !== undefined && value !== match[2])) return false;
      }
      return true;
    });
  }
  closest(selector) { return this.matches(selector) ? this : this.parentNode?.closest(selector) || null; }
  querySelectorAll(selector) {
    return this.children.flatMap((child) => [...(child.matches(selector) ? [child] : []), ...child.querySelectorAll(selector)]);
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); }
  dispatchEvent(event) {
    event.target ||= this;
    event.preventDefault ||= function () { this.defaultPrevented = true; };
    for (const listener of this.listeners[event.type] || []) listener(event);
    return !event.defaultPrevented;
  }
  click() { if (!this.disabled) this.dispatchEvent({ type: 'click' }); }
}

function parseMarkup(markup, parent) {
  const stack = [parent];
  const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const token of markup.replace(/<!--[\s\S]*?-->/g, '').match(/<[^>]+>|[^<]+/g) || []) {
    if (token.startsWith('</')) { if (stack.length > 1) stack.pop(); continue; }
    if (token.startsWith('<!')) continue;
    if (!token.startsWith('<')) { stack[stack.length - 1]._text += token; continue; }
    const tag = token.match(/^<([\w-]+)/)?.[1];
    if (!tag) continue;
    const node = parent.ownerDocument.createElement(tag);
    for (const attr of token.slice(tag.length + 1, -1).matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s/>]+)))?/g)) {
      node.setAttribute(attr[1], attr[2] ?? attr[3] ?? attr[4] ?? '');
    }
    stack[stack.length - 1].appendChild(node);
    if (!voidTags.has(tag) && !token.endsWith('/>')) stack.push(node);
  }
}

function fakeClock() {
  let now = 0;
  let serial = 0;
  const timers = new Map();
  return {
    setTimeout(callback, delay = 0) { timers.set(++serial, { at: now + delay, callback }); return serial; },
    clearTimeout(id) { timers.delete(id); },
    tick(milliseconds) {
      const until = now + milliseconds;
      let calls = 0;
      while (true) {
        const next = [...timers].filter(([, timer]) => timer.at <= until).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
        if (!next) break;
        assert.ok(++calls < 10000, 'Timers must settle');
        timers.delete(next[0]);
        now = next[1].at;
        next[1].callback();
      }
      now = until;
    }
  };
}

function game(levels = [{ map: ['SBFC'], ferries: [] }]) {
  const document = {
    createElement(tag) { return new Element(tag, this); },
    getElementById(id) { return this.documentElement.querySelector('#' + id); },
    querySelector(selector) { return this.documentElement.querySelector(selector); },
    querySelectorAll(selector) { return this.documentElement.querySelectorAll(selector); },
    listeners: {},
    addEventListener: Element.prototype.addEventListener,
    dispatchEvent: Element.prototype.dispatchEvent
  };
  document.documentElement = new Element('html', document);
  parseMarkup(sources['index.html'].match(/<body[^>]*>([\s\S]*?)<\/body>/)[1], document.documentElement);
  document.body = document.documentElement;
  const clock = fakeClock();
  const stored = new Map([['princess-castle-progress-v1', JSON.stringify({ stars: [3, 3, 3, 3, 3, 3], sawHelp: true, sound: false, lang: 'en' })]]);
  const context = vm.createContext({
    document,
    setTimeout: clock.setTimeout,
    clearTimeout: clock.clearTimeout,
    console,
    localStorage: {
      getItem(key) { return stored.get(key) ?? null; },
      setItem(key, value) { stored.set(key, value); },
      removeItem(key) { stored.delete(key); }
    },
    location: { search: '', pathname: '/' },
    innerWidth: 1024,
    innerHeight: 900,
    addEventListener() {},
    matchMedia() { return { matches: false, addEventListener() {} }; },
    history: { replaceState() {} }
  });
  context.window = context;
  for (const name of ['i18n.js', 'levels.js', 'solver.js', 'icons.js']) vm.runInContext(sources[name], context, { filename: name });
  if (levels) context.LEVELS = levels;
  vm.runInContext(sources['game.js'], context, { filename: 'game.js' });
  const byId = (id) => document.getElementById(id);
  const readNumber = (id) => Number(byId(id).textContent.replace(/[۰-۹]/g, (digit) => digit.charCodeAt(0) - 0x6f0));
  return {
    clock, document, context, byId,
    actor: () => document.querySelector('.actor'),
    art: (r, c) => document.querySelector('.grid').children[r * context.LEVELS[readNumber('stat-level') - 1].map[0].length + c].querySelector('.art'),
    moves: () => readNumber('stat-moves'),
    click: (id) => byId(id).click(),
    dir: (direction) => document.querySelector('[data-dir="' + direction + '"]').click(),
    key(key, extras = {}) {
      const event = { type: 'keydown', key, target: document.activeElement || byId('board'), repeat: false, ...extras };
      document.dispatchEvent(event);
      return event;
    },
    at(r, c) {
      assert.equal(this.actor().style.transform, 'translate(calc(var(--tile) * ' + c + '), calc(var(--tile) * ' + r + '))');
    }
  };
}

const cases = [];
function test(name, check) { cases.push([name, check]); }

test('rapid input and keyboard repeat cannot skip an in-progress move', () => {
  const g = game([{ map: ['S...FC'], ferries: [] }]);
  g.key('ArrowRight');
  g.key('ArrowRight');
  g.dir('right');
  assert.equal(g.moves(), 1);
  g.clock.tick(239);
  g.key('ArrowRight');
  assert.equal(g.moves(), 1);
  g.clock.tick(1);
  g.key('ArrowRight', { repeat: true });
  assert.equal(g.moves(), 1, 'A held key must not start another move after the animation');
  g.key('ArrowRight');
  assert.equal(g.moves(), 2);
  g.at(0, 2);
});

test('boarding and returning to the entry bank leave the boat available', () => {
  const g = game();
  g.dir('right');
  assert.equal(g.moves(), 1);
  g.clock.tick(359);
  g.key('ArrowLeft');
  assert.equal(g.moves(), 1);
  g.clock.tick(1);
  g.dir('left');
  g.clock.tick(1400);
  assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
  assert.equal(g.art(0, 1).classList.contains('drift'), false);
  assert.equal(g.byId('overlay-stuck').hidden, true);
  g.dir('right');
  assert.equal(g.moves(), 3, 'The same boat can be boarded again after retreating');
  g.at(0, 1);
});

test('a crossed boat only starts departing after landing and remains visible through its departure', () => {
  const g = game();
  g.dir('right');
  g.clock.tick(360);
  g.dir('right');
  assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
  assert.equal(g.art(0, 1).classList.contains('drift'), false);
  g.clock.tick(359);
  assert.equal(g.art(0, 1).classList.contains('drift'), false);
  g.clock.tick(1);
  assert.equal(g.art(0, 1).classList.contains('drift'), true);
  assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
  g.clock.tick(899);
  assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
  g.clock.tick(1);
  assert.equal(g.art(0, 1).innerHTML, '');
  g.dir('left');
  assert.equal(g.moves(), 2, 'The departed boat cannot be re-entered');
  assert.equal(g.byId('overlay-stuck').hidden, true, 'A legal crossing is not a failure');
});

test('undo works during crossing and departure without stale callbacks deleting restored art', () => {
  for (const elapsed of [100, 500]) {
    const g = game();
    g.dir('right');
    g.clock.tick(360);
    g.dir('right');
    g.clock.tick(elapsed);
    g.click('btn-undo');
    assert.equal(g.moves(), 1);
    g.at(0, 1);
    assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
    assert.equal(g.art(0, 2).innerHTML, g.context.ICONS.flower);
    assert.equal(g.art(0, 1).classList.contains('drift'), false);
    g.clock.tick(2000);
    assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
    assert.equal(g.art(0, 2).innerHTML, g.context.ICONS.flower);
    g.dir('left');
    assert.equal(g.moves(), 2, 'Undo releases the movement lock');
  }
});

test('an irreversible crossing that loses the last route is explained before committing', () => {
  const g = game([{ map: ['FSB.C'], ferries: [] }]);
  g.dir('right');
  g.clock.tick(360);
  g.dir('right');
  assert.equal(g.moves(), 1, 'Rejected crossing must not increase the move count');
  g.at(0, 2);
  assert.equal(g.art(0, 2).innerHTML, g.context.ICONS.boat);
  assert.equal(g.byId('overlay-stuck').hidden, true);
  assert.equal(g.byId('boat-status').hidden, false);
  assert.ok(g.byId('boat-status-title').textContent.trim());
  assert.ok(g.byId('boat-status-text').textContent.trim());
  const explanation = g.byId('boat-status-text').textContent;
  g.clock.tick(5000);
  assert.equal(g.byId('boat-status-text').textContent, explanation, 'The explanation is persistent');
  g.click('btn-undo');
  assert.equal(g.moves(), 0, 'Rejected crossing must not add an undo history entry');
  g.at(0, 1);
  g.dir('left');
  g.clock.tick(240);
  g.dir('right');
  g.clock.tick(240);
  g.dir('right');
  g.clock.tick(360);
  g.dir('right');
  assert.equal(g.moves(), 4, 'Crossing is permitted once the flower on the entry bank is collected');
  g.at(0, 3);
});

test('the safe next step remains visible after a blocked crossing until move, undo or reset', () => {
  for (const action of ['move', 'undo', 'reset']) {
    const g = game([{ map: ['FSB.C'], ferries: [] }]);
    g.dir('right');
    g.clock.tick(360);
    g.dir('right');
    g.clock.tick(2500);
    assert.equal(g.document.querySelectorAll('.hint-step').length, 0, 'The temporary hint animation has ended');
    assert.equal(g.document.querySelectorAll('.route-next').length, 2, 'The next tile and its control remain marked');
    assert.equal(g.art(0, 1).parentElement.classList.contains('route-next'), true);
    assert.equal(g.document.querySelector('[data-dir="left"]').classList.contains('route-next'), true);
    if (action === 'move') g.dir('left');
    else g.click(action === 'undo' ? 'btn-undo' : 'btn-reset');
    assert.equal(g.document.querySelectorAll('.route-next').length, 0, action + ' clears the suggested next step');
    g.clock.tick(2500);
    assert.equal(g.document.querySelectorAll('.route-next').length, 0, 'A stale hint callback cannot restore the marker');
  }
});

test('spending the last key on an unusable route is rejected with relevant feedback', () => {
  const g = game([{ map: ['S.GC', '.###', 'K.G.', 'F###'], ferries: [] }]);
  for (const direction of ['down', 'down', 'right']) {
    g.dir(direction);
    g.clock.tick(240);
  }
  g.dir('right');
  assert.equal(g.moves(), 3);
  g.at(2, 1);
  assert.equal(g.byId('stat-keys').textContent, '1');
  assert.equal(g.art(2, 2).innerHTML, g.context.ICONS.gate);
  assert.equal(g.byId('toast').classList.contains('show'), true);
  assert.ok(g.byId('toast').textContent.includes(g.context.I18N.en.ui.routeWarning));
  assert.equal(g.byId('overlay-stuck').hidden, true);
  g.click('btn-undo');
  assert.equal(g.moves(), 2, 'Rejected gate entry must not enter the undo history');
});

test('reset and changing levels cancel movement, departure, hint and win callbacks', () => {
  const g = game([{ map: ['SBFC'], ferries: [] }, { map: ['SFC.'], ferries: [] }]);
  g.dir('right');
  g.clock.tick(360);
  g.dir('right');
  g.clock.tick(500);
  g.click('btn-reset');
  g.click('btn-hint');
  g.byId('levelbar').children[1].click();
  const currentActor = g.actor();
  g.clock.tick(5000);
  assert.equal(g.moves(), 0);
  g.at(0, 0);
  assert.equal(g.actor(), currentActor);
  assert.equal(g.document.querySelectorAll('.hint-step').length, 0);
  assert.equal(g.document.querySelectorAll('.hint-key').length, 0);
  g.dir('right');
  g.clock.tick(240);
  g.dir('right');
  g.clock.tick(240);
  g.click('btn-reset');
  g.clock.tick(5000);
  assert.equal(g.byId('overlay-win').hidden, true, 'The previous win callback cannot open a dialog after reset');
  assert.equal(g.moves(), 0);
  assert.equal(g.document.querySelectorAll('.confetti').length, 0);
  g.dir('right');
  assert.equal(g.moves(), 1);
});

test('victory waits for help or legal dialogs to close without stealing focus or celebrating behind them', () => {
  for (const dialog of ['help', 'legal']) {
    for (const closing of ['click', 'Escape']) {
      const g = game([{ map: ['SFC'], ferries: [] }]);
      const tones = [];
      g.context.AudioContext = function () {
        this.state = 'running';
        this.currentTime = 0;
        this.destination = {};
        this.createOscillator = () => {
          let frequency;
          return {
            frequency: { setValueAtTime(value) { frequency = value; } },
            connect(gain) { return gain; },
            start() { tones.push(frequency); },
            stop() {}
          };
        };
        this.createGain = () => ({
          gain: { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} },
          connect() {}
        });
      };
      g.click('btn-sound');
      g.dir('right');
      g.clock.tick(240);
      g.dir('right');
      // Open Help during the final movement, or Legal during the win delay.
      g.clock.tick(dialog === 'help' ? 100 : 500);
      if (dialog === 'help') g.click('btn-help');
      else g.document.querySelector('[data-legal="terms"]').click();
      const closeButton = g.byId(dialog === 'help' ? 'btn-help-close' : 'btn-legal-close');
      const tonesBeforeWin = tones.length;
      g.clock.tick(2000);
      assert.equal(g.byId('overlay-' + dialog).hidden, false);
      assert.equal(g.byId('overlay-win').hidden, true);
      assert.equal(g.document.activeElement, closeButton, 'The active dialog keeps focus');
      assert.equal(g.document.querySelectorAll('.confetti').length, 0);
      assert.equal(tones.length, tonesBeforeWin, 'Victory audio waits for the active dialog to close');
      if (closing === 'click') closeButton.click();
      else g.key('Escape');
      assert.equal(g.byId('overlay-' + dialog).hidden, true);
      assert.equal(g.byId('overlay-win').hidden, false);
      assert.equal(g.document.activeElement, g.byId('btn-next'));
      assert.equal(g.document.querySelectorAll('.confetti').length, 1);
      assert.deepEqual(tones.slice(tonesBeforeWin), [523, 659, 784, 1046]);
      g.click('btn-again');
      assert.equal(g.document.querySelectorAll('.confetti').length, 0, 'Restart immediately removes the celebration');
    }
  }
});

test('resetting saved progress cancels victory already queued behind the privacy dialog', () => {
  const g = game([{ map: ['SFC'], ferries: [] }]);
  g.dir('right');
  g.clock.tick(240);
  g.dir('right');
  g.clock.tick(400);
  g.document.querySelector('[data-legal="privacy"]').click();
  g.clock.tick(1200);
  assert.equal(g.byId('overlay-win').hidden, true);
  g.click('btn-delete-data');
  assert.equal(g.moves(), 0);
  g.at(0, 0);
  g.click('btn-help');
  g.click('btn-help-close');
  g.clock.tick(5000);
  assert.equal(g.byId('overlay-win').hidden, true, 'Closing another dialog cannot resume a canceled win');
  assert.equal(g.document.querySelectorAll('.confetti').length, 0);
  assert.equal(g.document.activeElement, g.byId('board'));
});

test('ferry movement is serialized and can be undone during the crossing', () => {
  const g = game([{ map: ['SDF~D.C'], ferries: [[[0, 1], [0, 4]]] }]);
  g.dir('right');
  g.clock.tick(240);
  g.click('btn-ferry');
  assert.equal(g.moves(), 2);
  g.at(0, 4);
  g.key('ArrowRight');
  g.clock.tick(999);
  g.key('ArrowRight');
  assert.equal(g.moves(), 2);
  g.click('btn-undo');
  assert.equal(g.moves(), 1);
  g.at(0, 1);
  assert.equal(g.actor().classList.contains('swim'), false);
  g.clock.tick(2000);
  g.at(0, 1);
  g.dir('right');
  assert.equal(g.moves(), 2);
});

test('all input entry points respect dialogs and preserve native button keyboard activation', () => {
  const g = game([{ map: ['SDF~D.C'], ferries: [[[0, 1], [0, 4]]] }]);
  g.dir('right');
  g.clock.tick(240);
  for (const overlay of ['overlay-help', 'overlay-legal', 'overlay-win', 'overlay-stuck']) {
    g.byId(overlay).hidden = false;
    g.key('ArrowRight');
    // dispatchEvent deliberately bypasses disabled-button suppression to check
    // the controller guard shared by mouse, touch and keyboard entry points.
    g.document.querySelector('[data-dir="right"]').dispatchEvent({ type: 'click' });
    g.byId('btn-ferry').dispatchEvent({ type: 'click' });
    g.byId('btn-hint').dispatchEvent({ type: 'click' });
    g.clock.tick(1600);
    assert.equal(g.moves(), 1, overlay + ' must pause play');
    assert.equal(g.document.querySelectorAll('.hint-step').length, 0);
    assert.equal(g.document.querySelectorAll('.hint-key').length, 0);
    const enter = g.key('Enter', { target: g.byId('btn-help-close') });
    assert.equal(!!enter.defaultPrevented, false, 'Enter remains available for the focused dialog button');
    g.byId(overlay).hidden = true;
  }
  const enter = g.key('Enter', { target: g.byId('btn-reset') });
  assert.equal(!!enter.defaultPrevented, false, 'Enter on a toolbar button keeps its native action');
  assert.equal(g.moves(), 1, 'Enter on a toolbar button must not also trigger the ferry');
  g.click('btn-ferry');
  assert.equal(g.moves(), 2);
  g.key('u', { target: g.byId('btn-ferry') });
  assert.equal(g.moves(), 1, 'Undo shortcut still works while a game button has focus');
  g.key('r', { target: g.byId('btn-reset') });
  assert.equal(g.moves(), 0, 'Restart shortcut still works while a game button has focus');
});

test('boat feedback follows the selected language and reduced motion settles cleanly', () => {
  const g = game();
  g.click('btn-lang');
  assert.equal(g.document.documentElement.lang, 'fa');
  assert.equal(g.byId('boat-status-title').textContent, g.context.I18N.fa.ui.boatRuleTitle);
  g.context.matchMedia = () => ({ matches: true });
  g.dir('right');
  g.clock.tick(0);
  assert.equal(g.byId('boat-status-title').textContent, g.context.I18N.fa.ui.boatAboardTitle);
  g.dir('right');
  g.clock.tick(0);
  assert.equal(g.art(0, 1).innerHTML, '');
  assert.equal(g.art(0, 1).classList.contains('drift'), false);
  assert.equal(g.byId('board').getAttribute('aria-busy'), 'false');
  assert.equal(g.byId('stat-moves').textContent, '۲');
  g.click('btn-undo');
  assert.equal(g.art(0, 1).innerHTML, g.context.ICONS.boat);
  assert.equal(g.byId('stat-moves').textContent, '۱');
});

test('all shipped levels complete through real controls, movement timers and victory dialogs', () => {
  const g = game(null);
  g.context.LEVELS.forEach((level, index) => {
    g.byId('levelbar').children[index].click();
    const parsed = g.context.GameRules.parse(level);
    const route = g.context.GameRules.firstSteps(parsed, null, 1000);
    assert.ok(route.length > 0);
    route.forEach((step, moveIndex) => {
      if (step.dir === 'ferry') g.click('btn-ferry');
      else g.dir(step.dir);
      assert.equal(g.moves(), moveIndex + 1, `Level ${index + 1} must accept solution step ${moveIndex + 1}`);
      g.at(step.r, step.c);
      g.clock.tick(step.dir === 'ferry' ? 1000 : 360);
      assert.equal(g.byId('overlay-stuck').hidden, true);
    });
    g.clock.tick(2000);
    assert.equal(g.byId('overlay-win').hidden, false, `Level ${index + 1} must show its victory dialog`);
    assert.equal(g.byId('win-stars').children.filter((star) => star.classList.contains('lit')).length, 3);
  });
});

for (const [name, check] of cases) {
  try { check(); }
  catch (error) { error.message = name + ': ' + error.message; throw error; }
}
console.log(`Validated ${cases.length} gameplay integration scenarios with deterministic timers.`);
