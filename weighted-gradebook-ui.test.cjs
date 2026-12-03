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
    this.validity = {valid: true};
    this.classList = {add: name => {
      if (!this.className.split(/\s+/).includes(name)) this.className = `${this.className} ${name}`.trim();
    }};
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
      const target = parts[0].slice(1);
      const visit = element => {
        for (const child of element.children) {
          if (child.className.split(/\s+/).includes(target)) return child;
          const found = visit(child);
          if (found) return found;
        }
        return null;
      };
      return visit(this);
    }
    const ancestorClass = parts[0].replace(/^\./, '');
    const targetTag = parts[parts.length - 1].toLowerCase();
    const visit = (element, inside = false) => {
      const matchesAncestor = inside || element.className.split(/\s+/).includes(ancestorClass);
      for (const child of element.children) {
        if (child.tagName === targetTag && matchesAncestor) return child;
        const found = visit(child, matchesAncestor);
        if (found) return found;
      }
      return null;
    };
    return visit(this, this.className.split(/\s+/).includes(ancestorClass));
  }
}

test('catalogue subject preloads weights and computes its credit-point target in the gradebook UI', () => {
  const ids = new Map();
  const idList = [
    'course-tabs', 'selected-year-name', 'gradebook-blocks', 'selected-year-average',
    'selected-year-credit-total', 'selected-year-pass', 'all-years-average',
    'all-years-credit-total', 'all-years-pass', 'gradebook-faculty',
    'add-gradebook-block', 'home-overall-average', 'home-total-credits',
    'home-subject-count', 'home-passed-count',
  ];
  for (const id of idList) ids.set(id, new MockElement(id === 'add-gradebook-block' ? 'button' : 'div'));
  const store = new Map();
  const document = {
    createElement: tag => new MockElement(tag),
    getElementById: id => ids.get(id),
  };
  const context = {
    document,
    $: id => ids.get(id),
    globalThis: {},
    pref: (key, fallback) => store.has(key) ? store.get(key) : fallback,
    set: (key, value) => store.set(key, value),
    t: key => ({
      14: 'Delete', 41: 'Credits', 97: 'Academic year', 98: 'Year 1', 99: 'Year 2',
      100: 'Year 3', 101: 'Year 4', 102: 'Year 5', 103: 'Year 6', 122: 'Subject name',
      123: 'Assessment grade (/20)', 124: 'Complete valid values', 125: 'Block',
      126: 'Delete block', 127: 'Credit-points / target', 128: 'Add subject',
      129: 'No subjects', 130: 'Incomplete subjects', 131: 'Faculty', 132: 'Choose subject',
      133: 'Manual entry', 134: 'Subject catalogue', 135: 'Choose block', 137: 'Passed',
      138: 'Failed', 140: 'No result', 171: 'Current grade', 172: 'Exam weight',
      173: 'Enter current grade and weight', 174: 'Secured', 175: 'Need at least',
      176: 'on final', 177: 'Impossible', 178: 'Individual pass', 179: 'Compensated',
      180: 'Pending', 181: 'Required grade', 182: 'if others unchanged', 183: 'Impossible alone',
      184: 'Complete all assessments', 186: 'Individual exam target', 187: 'Assessment grades',
      189: 'Coursework', 190: 'Final exam', 191: 'Required average', 192: 'Not passed — short by',
      193: 'credit-points', 194: 'Credit-points', 195: 'Weight', 196: 'Manual subject', 197: 'Weighted result',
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
      element.onclick = action;
      return element;
    },
    Date,
  };
  context.globalThis = context;
  runInNewContext(read('js/curriculum.js'), context, {filename: 'curriculum.js'});
  runInNewContext(read('js/weighted-gpa-core.js'), context, {filename: 'weighted-gpa-core.js'});
  runInNewContext(read('js/multi-year-gpa.js'), context, {filename: 'multi-year-gpa.js'});

  const faculty = ids.get('gradebook-faculty');
  faculty.value = 'law';
  faculty.onchange();

  let blockCard = ids.get('gradebook-blocks').children[0];
  const blockSelect = blockCard.children[0].children[0].children[1];
  blockSelect.value = blockSelect.children[1].value;
  blockSelect.listeners.change();
  blockCard = ids.get('gradebook-blocks').children[0];
  blockCard.children[3].onclick();

  blockCard = ids.get('gradebook-blocks').children[0];
  let row = blockCard.children[2].children[0];
  const subjectSelect = row.children[0].children[0].children[1];
  assert.ok(subjectSelect.children.length > 2, 'catalogue contains the actual subjects');
  assert.equal(subjectSelect.children.some(item => item.value === '__manual__'), false);
  subjectSelect.value = subjectSelect.children[1].value;
  subjectSelect.listeners.change();

  blockCard = ids.get('gradebook-blocks').children[0];
  row = blockCard.children[2].children[0];
  const assessmentGrid = row.children[5].children[1];
  assert.equal(assessmentGrid.children.length, 2, 'selected course receives two assessment components');
  const firstGrade = assessmentGrid.children[0].children[1];
  const finalGrade = assessmentGrid.children[1].children[1];
  assert.match(assessmentGrid.children[0].children[0].textContent, /40%/);
  assert.match(assessmentGrid.children[1].children[0].textContent, /60%/);
  assert.equal(row.children[0].children[1].children[1].readOnly, true);
  const exam = row.children[4];
  const grade = exam.children[1].children[0].children[1];
  const weight = exam.children[1].children[1].children[1];
  assert.deepEqual(weight.children.slice(1).map(item => Number(item.value)), Array.from({length: 20}, (_, i) => (i + 1) * 5));
  weight.value = '60';
  weight.listeners.change();
  grade.value = '12.58';
  grade.listeners.input();
  assert.equal(grade.getAttribute('aria-invalid'), 'true');
  assert.doesNotMatch(store.get('ufar-flexible-gradebook-v1'), /12\.58/);
  grade.value = '8';
  grade.listeners.input();
  assert.match(exam.children[2].textContent, /11\.50/);

  firstGrade.value = '10';
  firstGrade.listeners.input();
  assert.equal(blockCard.children[1].children[0].children[1].textContent, '24.00 / 60.00');
  assert.match(blockCard.children[1].children[1].textContent, /10\.00 \/20/);

  finalGrade.value = '8';
  finalGrade.listeners.input();
  assert.equal(blockCard.children[1].children[0].children[1].textContent, '52.80 / 60.00');
  assert.match(blockCard.children[1].children[1].textContent, /7\.20/);
  assert.equal(blockCard.children[1].children[1].dataset.state, 'warning');
});
