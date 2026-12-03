const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const source = readFileSync(join(__dirname, '..', 'js/page-navigation.js'), 'utf8');

class MockPage {
  constructor(page) { this.dataset = {appPage: page}; this.hidden = false; }
}
class MockLink {
  constructor(page) { this.dataset = {pageLink: page}; this.attributes = {}; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  removeAttribute(name) { delete this.attributes[name]; }
}

test('four page views navigate, update active links, support browser history, and focus the heading', () => {
  const pages = ['home', 'gradebook', 'planner', 'tools'].map(page => new MockPage(page));
  const links = ['home', 'gradebook', 'planner', 'tools'].map(page => new MockLink(page));
  const headings = Object.fromEntries(['home-title', 'gradebook-page-title', 'planner-page-title', 'tools-page-title'].map(id => [id, {textContent: id, focus(options) { this.focused = options; }}]));
  const listeners = {};
  const document = {
    body: {dataset: {}},
    title: '',
    querySelectorAll(selector) { return selector === '[data-app-page]' ? pages : links; },
    getElementById(id) { return headings[id]; },
    addEventListener(name, callback) { listeners[name] = callback; },
  };
  const windowListeners = {};
  const location = {hash: ''};
  const history = {pushState(_state, _title, hash) { location.hash = hash; }};
  const window = {addEventListener(name, callback) { windowListeners[name] = callback; }, scrollTo() {}};
  runInNewContext(source, {document, window, location, history});

  assert.deepEqual(pages.map(page => page.hidden), [false, true, true, true]);
  assert.equal(links[0].attributes['aria-current'], 'page');
  assert.equal(document.body.dataset.currentPage, 'home');
  assert.equal(document.title, 'Élan 20');

  let prevented = false;
  listeners.click({target: {closest: () => links[1]}, preventDefault() { prevented = true; }});
  assert.equal(prevented, true);
  assert.deepEqual(pages.map(page => page.hidden), [true, false, true, true]);
  assert.equal(location.hash, '#gradebook');
  assert.equal(document.title, 'gradebook-page-title | Élan 20');
  assert.equal(links[1].attributes['aria-current'], 'page');
  assert.equal(headings['gradebook-page-title'].focused.preventScroll, true);

  location.hash = '#tools';
  windowListeners.popstate();
  assert.deepEqual(pages.map(page => page.hidden), [true, true, true, false]);
  assert.equal(document.body.dataset.currentPage, 'tools');
});
