const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { test } = require('node:test');

const directory = join(__dirname, '..');
const read = relative => readFileSync(join(directory, relative), 'utf8');

class MockElement {
  constructor(tag = 'div') {
    this.tagName = tag.toLowerCase();
    this.children = [];
    this.attributes = {};
    this.dataset = {};
    this.listeners = {};
    this.className = '';
    this.textContent = '';
    this.value = '';
    this.hidden = false;
    this.validity = {valid: true, badInput: false};
    this.classList = {
      add: name => { if (!this.className.split(/\s+/).includes(name)) this.className = `${this.className} ${name}`.trim(); },
      toggle: (name, visible) => {
        const names = this.className.split(/\s+/).filter(item => item && item !== name);
        if (visible) names.push(name);
        this.className = names.join(' ');
      },
    };
  }
  append(...items) { for (const item of items) { this.children.push(item); item.parentElement = this; } }
  replaceChildren(...items) { this.children = []; this.append(...items); }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  removeAttribute(name) { delete this.attributes[name]; }
  getAttribute(name) { return this.attributes[name]; }
  addEventListener(name, handler) { this.listeners[name] = handler; }
  focus() { this.focused = true; }
  querySelector(selector) {
    const parts = selector.trim().split(/\s+/);
    if (parts.length === 1 && parts[0].startsWith('.')) {
      const className = parts[0].slice(1);
      const walkClass = element => {
        for (const child of element.children) {
          if (child.className.split(/\s+/).includes(className)) return child;
          const found = walkClass(child);
          if (found) return found;
        }
        return null;
      };
      return walkClass(this);
    }
    const ancestorClass = parts[0].replace(/^\./, '');
    const tag = parts[parts.length - 1].toLowerCase();
    const walk = (element, inheritedClass = false) => {
      const hasClass = inheritedClass || element.className.split(/\s+/).includes(ancestorClass);
      for (const child of element.children) {
        if (child.tagName === tag && hasClass) return child;
        const found = walk(child, hasClass);
        if (found) return found;
      }
      return null;
    };
    return walk(this, this.className.split(/\s+/).includes(ancestorClass));
  }
}

test('six-year gradebook tabs, live weighted results, add/delete actions, and persistence', () => {
  const ids = new Map();
  for (const id of ['course-tabs', 'selected-year-name', 'gradebook-blocks', 'selected-year-average',
    'selected-year-credit-total', 'selected-year-pass', 'all-years-average', 'all-years-credit-total',
    'all-years-pass', 'gradebook-faculty', 'add-gradebook-block', 'gradebook-workbook',
    'gradebook-year-panel', 'gradebook', 'gradebook-detailed', 'workbook-view-toggle']) {
    const element = new MockElement(id === 'add-gradebook-block' ? 'button' : 'div');
    element.id = id;
    ids.set(id, element);
  }
  const store = new Map();
  const document = {
    createElement: tag => new MockElement(tag),
    getElementById: id => {
      if (!ids.has(id)) throw new Error(`Unexpected element id: ${id}`);
      return ids.get(id);
    },
  };
  const context = {
    document,
    $: id => ids.get(id),
    globalThis: {},
    pref: (key, fallback) => store.has(key) ? store.get(key) : fallback,
    set: (key, value) => store.set(key, value),
    t: key => ({
      98: 'Year 1', 99: 'Year 2', 100: 'Year 3', 101: 'Year 4', 102: 'Year 5', 103: 'Year 6',
      14: 'Delete', 41: 'Credits', 97: 'Academic year', 122: 'Subject name', 123: 'Exam result (%)',
      124: 'Complete all fields', 125: 'Block', 126: 'Delete block', 127: 'Block weighted average',
      128: 'Add subject', 129: 'No subjects', 130: 'Invalid subjects', 131: 'Faculty', 132: 'Choose subject',
      133: 'Manual entry', 134: 'Subject catalogue', 135: 'Choose block', 137: 'Passed', 138: 'Failed', 140: 'No result',
      119: 'Year average', 117: 'Overall average',
    }[key] || `Text ${key}`),
    fmt: (value, digits = 2) => Number(value).toFixed(digits),
    lang: 1,
    node: (tag, text, className) => {
      const element = new MockElement(tag);
      element.textContent = text;
      if (className) element.className = className;
      return element;
    },
    button: (text, action) => {
      const element = new MockElement('button');
      element.textContent = text;
      element.className = 'secondary';
      element.type = 'button';
      element.onclick = action;
      return element;
    },
    Date,
    Math,
    JSON,
    Number,
    Array,
    String,
  };
  context.globalThis = context;
  store.set('ufar-flexible-gradebook-v1', JSON.stringify({faculties: {marketing: {
    6: [{id: 'saved', subjects: [{name: 'Saved course', credits: '5',
      assessments: [null, {id: 'final', weight: 100, grade: '15'}]}]}],
  }}}));
  runInNewContext(read('js/curriculum.js'), context, { filename: 'curriculum.js' });
  runInNewContext(read('js/weighted-gpa-core.js'), context, { filename: 'weighted-gpa-core.js' });
  runInNewContext(read('js/multi-year-gpa.js'), context, { filename: 'multi-year-gpa.js' });

  const tabs = ids.get('course-tabs');
  assert.equal(tabs.children.length, 6);
  assert.equal(tabs.children[0].getAttribute('aria-selected'), 'true');
  assert.equal(ids.get('gradebook-blocks').children.length, 1);

  assert.equal(ids.get('gradebook-faculty').children.length, 5, 'only actual faculties/programmes');
  assert.equal(ids.get('gradebook-workbook').hidden, false);
  assert.equal(ids.get('gradebook-detailed').hidden, true);
  ids.get('workbook-view-toggle').onclick();
  assert.equal(ids.get('gradebook-workbook').hidden, true);
  assert.equal(ids.get('gradebook-detailed').hidden, false);
  tabs.children[0].onkeydown({key: 'ArrowRight', preventDefault() {}});
  assert.equal(tabs.children[1].getAttribute('aria-selected'), 'true');
  assert.equal(tabs.children[1].focused, true);
  assert.equal(tabs.children[0].tabIndex, -1);
  tabs.children[1].onkeydown({key: 'Home', preventDefault() {}});
  assert.equal(tabs.children[0].tabIndex, 0);

  const chooseBlock = blockIndex => {
    const card = ids.get('gradebook-blocks').children[blockIndex];
    const blockSelect = card.children[0].children[0].children[1];
    blockSelect.value = blockSelect.children[1].value;
    blockSelect.listeners.change();
  };

  const addSubjectToBlock = (blockIndex, name, credits, percentage) => {
    chooseBlock(blockIndex);
    let card = ids.get('gradebook-blocks').children[blockIndex];
    card.children[3].onclick();
    card = ids.get('gradebook-blocks').children[blockIndex];
    const row = card.children[2].children[card.children[2].children.length - 1];
    const fields = row.children[0].children;
    const inputs = fields.map(label => label.children[1]);
    [[inputs[1], name], [inputs[2], String(credits)], [inputs[3], String(percentage)]].forEach(([input, value]) => {
      input.value = value;
      input.listeners.input();
    });
  };

  addSubjectToBlock(0, 'French', 3, 90);
  assert.equal(ids.get('selected-year-average').textContent, '90.00%');
  addSubjectToBlock(0, 'Mathematics', 2, 75);
  assert.equal(ids.get('selected-year-average').textContent, '84.00%');
  assert.equal(ids.get('all-years-average').textContent, '84.00%');
  assert.equal(ids.get('selected-year-pass').dataset.state, 'good', '84% is above the 50% pass threshold');

  for (let year = 2; year <= 6; year += 1) {
    tabs.children[year - 1].onclick();
    assert.ok(ids.get('selected-year-name').textContent.endsWith(`Year ${year}`));
    assert.equal(tabs.children[year - 1].getAttribute('aria-selected'), 'true');
  }
  tabs.children[1].onclick();
  assert.ok(ids.get('selected-year-name').textContent.endsWith('Year 2'));
  assert.equal(tabs.children[1].getAttribute('aria-selected'), 'true');
  addSubjectToBlock(0, 'Programming', 5, 100);
  assert.equal(ids.get('selected-year-average').textContent, '100.00%');
  assert.equal(ids.get('all-years-average').textContent, '92.00%');

  const saved = JSON.parse(store.get('ufar-flexible-gradebook-v1'));
  assert.equal(saved.faculties.informatics['1'][0].subjects.length, 2);
  assert.equal(saved.faculties.informatics['2'][0].subjects.length, 1);
  assert.equal(saved.faculties.informatics['3'].length, 1);

  tabs.children[0].onclick();
  const firstBlock = ids.get('gradebook-blocks').children[0];
  const firstSubject = firstBlock.children[2].children[0];
  firstSubject.children[1].onclick();
  assert.equal(ids.get('selected-year-average').textContent, '75.00%');

  const addBlock = ids.get('add-gradebook-block');
  addBlock.onclick();
  assert.equal(ids.get('gradebook-blocks').children.length, 2);
  const newBlock = ids.get('gradebook-blocks').children[1];
  newBlock.children[0].children[1].onclick();
  assert.equal(ids.get('gradebook-blocks').children.length, 1);

  // Faculty/programme data stays separate, and catalog selections prefill subject + ECTS.
  const facultySelect = ids.get('gradebook-faculty');
  facultySelect.value = 'law';
  facultySelect.onchange();
  assert.ok(ids.get('selected-year-name').textContent.startsWith('Իրավագիտության ֆակուլտետ'));
  chooseBlock(0);
  ids.get('gradebook-blocks').children[0].children[3].onclick();
  let lawRow = ids.get('gradebook-blocks').children[0].children[2].children[0];
  let lawFields = lawRow.children[0].children;
  const subjectSelect = lawFields[0].children[1];
  assert.ok(subjectSelect.children.length > 1, 'law block has a preloaded subject catalogue');
  subjectSelect.value = subjectSelect.children[1].value;
  subjectSelect.listeners.change();
  lawRow = ids.get('gradebook-blocks').children[0].children[2].children[0];
  lawFields = lawRow.children[0].children;
  assert.equal(lawFields[1].children[1].value, 'Իրավունքի հիմունքներ I');
  assert.equal(lawFields[2].children[1].value, '6');
  lawFields[3].children[1].value = '50';
  lawFields[3].children[1].listeners.input();
  assert.equal(ids.get('selected-year-average').textContent, '50.00%');
  assert.equal(ids.get('selected-year-pass').dataset.state, 'good', 'exactly 50% is passing');

  facultySelect.value = 'informatics';
  facultySelect.onchange();
  assert.equal(ids.get('selected-year-average').textContent, '75.00%', 'switching programmes restores its own data');
  facultySelect.value = 'law';
  facultySelect.onchange();
  assert.equal(ids.get('selected-year-average').textContent, '50.00%', 'law data was saved independently');
});
