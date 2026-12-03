const { readFileSync } = require('node:fs');
const { createContext, runInContext } = require('node:vm');
const { join } = require('node:path');
const assert = require('node:assert/strict');
const file = name => readFileSync(join(__dirname, '..', name), 'utf8');
const html = file('index.html');
class Element {
  constructor(text = '') {
    this.children = [];
    this.dataset = {};
    this.style = {};
    this.attrs = {};
    this.textContent = text;
    this.value = '';
    this.classList = {contains: () => false, add() {}};
  }
  append(...elements) { this.children.push(...elements); }
  replaceChildren(...elements) { this.children = elements; }
  reset() {}
  focus() {}
  closest() { return this.parentLabel; }
  before(element) { this.inserted = element; }
  addEventListener(name, handler) { this['listener-' + name] = handler; }
  dispatchEvent(event) {
    this['listener-' + event.type]?.(event);
    this['on' + event.type]?.(event);
  }
  setCustomValidity(message) { this.validationMessage = message; }
  setAttribute(key, value) { this.attrs[key] = value; }
  removeAttribute(key) { delete this.attrs[key]; }
  get valueAsNumber() { return this.value === '' ? NaN : Number(this.value); }
  get validity() {
    const value = this.valueAsNumber;
    return {valid: !this.validationMessage && (this.value === '' || !(value < Number(this.min) || value > Number(this.max)))};
  }
}
const ids = {};
const elements = [];
for (const tag of html.split('<script>')[0].matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)) {
  assert.ok(!(tag[1] in ids), `duplicate markup id ${tag[1]}`);
  ids[tag[1]] = new Element();
  ids[tag[1]].id = tag[1];
  ids[tag[1]].value = tag[0].match(/\bvalue="([^"]+)"/)?.[1] ?? '';
  for (const field of ['type', 'min', 'max', 'step']) {
    ids[tag[1]][field] = new RegExp('\\b' + field + '="([^"]+)"').exec(tag[0])?.[1];
  }
  elements.push(ids[tag[1]]);
}
const document = {
  documentElement: new Element(),
  createElement: () => {
    const element = new Element();
    elements.push(element);
    return element;
  },
  querySelectorAll: selector => {
    if (!selector.startsWith('input')) return [];
    const fields = elements.filter(element => element.type === 'number');
    for (const field of fields) field.parentLabel ??= new Element();
    return fields;
  },
  getElementById: id => ids[id]
};
const store = new Map([['ufar-lang', '0'], ['ufar-grades', '[{"name":"Economics","value":12,"coefficient":1}]']]);
class Option extends Element {
  constructor(text, value) { super(text); this.value = value; }
}
const context = createContext({document, Option, Event, confirm: () => false, location: {protocol:'file:'},
  localStorage: {getItem: k => store.get(k), setItem: (k,v) => store.set(k,v)}});
const scripts = [...html.matchAll(/<script defer src="\.\/(js\/[^"]+)"/g)];
assert.ok(scripts.length > 10);
for (const [, path] of scripts) runInContext(file(path), context, {filename: path});
runInContext(`
  function enter(row, value) {
    const field = yearFields.get(row);
    field.value = String(value);
    field.oninput();
  }
  globalThis.results = {};
  results.count = yearFields.size;
  results.initialSemester = [yearPanels.get('A1').section.hidden, yearPanels.get('A2').section.hidden].join(':');
  yearPanels.get('A2').picker.onclick();
  results.switchedSemester = [yearPanels.get('A1').section.hidden, yearPanels.get('A2').section.hidden].join(':');
  results.firstBlocks = [...yearPanels.values()].map(({section}) => section.children[2].children[0].children[0].children[0].textContent).join('|');
  results.stepperCount = gradeMessages.size;
  results.legacy = $('weighted').textContent;
  $('list').children[0].children[1].children[0].onclick();
  results.legacyOption = [$('assessment-semester').value, $('name').value].join(':');
  $('cancel').onclick();
  $('assessment-semester').value = 'A2';
  $('assessment-semester').onchange();
  results.dashboardCourses = $('name').children.length - 1;
  $('name').value = '16';
  $('value').value = '15';
  $('coef').value = '1';
  $('form').onsubmit({preventDefault(){}});
  results.dashboardCourse = assessmentTitle(grades[1]);
  function selectGpa(semester, row, grade) {
    $('course-period').value = semester;
    $('course-period').onchange();
    $('course-name').value = row;
    $('course-name').onchange();
    $('course-grade').value = String(grade);
  }
  selectGpa('A1', '4', 14);
  results.autoCredits = $('course-credits').value;
  $('course-credits').value = '2';
  $('course-form').onsubmit({preventDefault(){}});
  selectGpa('A2', '16', 18);
  results.gpaCourses = $('course-name').children.length - 1;
  $('course-form').onsubmit({preventDefault(){}});
  results.combinedGpa = $('gpa').textContent;
  $('course-filter').value = 'A2';
  $('course-filter').onchange();
  results.a2Gpa = $('gpa').textContent;
  $('plan-grade').value = '12.58';
  $('plan-grade').dispatchEvent(new Event('input'));
  results.badGrade = $('plan-grade').validationMessage;
  $('plan-grade').parentLabel.inserted.children[1].children[0].onclick();
  results.steppedUp = $('plan-grade').value;
  $('plan-grade')['listener-keydown']({key:'ArrowDown', preventDefault(){}});
  results.steppedDown = $('plan-grade').value;
  for (const id of ['weight','coef','course-credits']) {
    $(id).value = '6.01';
    $(id).dispatchEvent(new Event('input'));
    if ($(id).validity.valid) throw Error('Unexpected decimal accepted in ' + id);
    $(id).parentLabel.inserted.children[1].children[0].onclick();
    if ($(id).value !== '6.5' || !$(id).validity.valid) throw Error('Invalid half point step in ' + id);
  }
  function targets() {
    return yearBlocks.get(1).hint.children[1].children.map(row => row.children.map(cell => cell.textContent).join(' · ')).join(' | ');
  }
  enter(4,7);
  results.balanced = targets();
  enter(5,13);
  results.recalculated = targets();
  enter(4,20); enter(5,0);
  results.needed = targets();
  enter(6,4);
  results.pass = yearBlocks.get(1).status.dataset.state;
  results.score = yearBlocks.get(1).score.textContent;
  enter(6,0);
  results.resit = yearBlocks.get(1).status.dataset.state;
  enter(6,23);
  results.invalid = yearFields.get(6).attrs['aria-invalid'];
  for (const semester of curriculum) for (const block of semester.blocks) {
    for (const course of block.courses) enter(course.row, semester.id === 'A1' ? 12 : 18);
  }
  results.a1 = yearSemesters.get('A1').textContent;
  results.a2 = yearSemesters.get('A2').textContent;
  results.annual = $('annual-gpa').textContent;
  function selectPlan(semester, row) {
    $('plan-semester').value = semester;
    $('plan-semester').onchange();
    $('plan-subject').value = row;
    $('plan-subject').onchange();
  }
  function assessment(grade, weight) {
    $('plan-grade').value = String(grade);
    $('plan-weight').value = String(weight);
    $('plan-form').onsubmit({preventDefault(){}});
  }
  selectPlan('A1', '4');
  results.a1Courses = $('plan-subject').children.length - 1;
  assessment(18,40);
  results.contributed = $('plan-score').textContent;
  results.left = $('plan-remaining').textContent;
  assessment(10,40);
  assessment(20,30);
  results.rejected = $('plan-message').textContent;
  $('plan-final').value = '15';
  $('plan-final-form').onsubmit({preventDefault(){}});
  results.final = $('plan-score').textContent;
  $('plan-apply').onclick();
  results.previousGpa = yearFields.get(4).value;
  selectPlan('A2', '16');
  results.a2Courses = $('plan-subject').children.length - 1;
  results.separate = $('plan-total').textContent;
  enter(16,'');
  assessment(0,50);
  results.fifty = $('plan-remaining').textContent;
  $('plan-final').value = '20';
  $('plan-final-form').onsubmit({preventDefault(){}});
  $('plan-apply').onclick();
  results.savedGpa = yearFields.get(16).value;
  selectPlan('A2', '17');
  results.weightOptions = $('plan-weight').children.map(option => option.value).filter(Boolean).join(',');
  assessment(17.5,100);
  results.fullWeight = [$('plan-score').textContent, $('plan-remaining').textContent].join(' · ');
  selectPlan('A1', '4');
  results.returning = $('plan-score').textContent;
  $('language').open = true;
  $('lang-3').onclick();
  results.french = document.documentElement.lang;
  results.frenchPressed = $('lang-3').attrs['aria-pressed'];
  results.languageCode = $('language-code').textContent;
  results.languageClosed = $('language').open === false;
`, context);
assert.deepEqual(JSON.parse(JSON.stringify(context.results)), {
  count:18, initialSemester:'false:true', switchedSemester:'true:false',
  firstBlocks:'Block 1 · 13 ECTS|Block 5 · 13 ECTS', stepperCount:29,
  legacy:'12.00', legacyOption:'previous:previous', dashboardCourses:9,
  dashboardCourse:'Mathematics 2 · A2', autoCredits:'6', gpaCourses:9,
  combinedGpa:'17.00 / 20', a2Gpa:'18.00 / 20', steppedUp:'13', steppedDown:'12.5',
  badGrade:'Enter a whole or half-point grade from 0 to 20. Try 13.',
  balanced:'Analytic geometry and algebra · 13.00 / 20 | Descriptive statistics · 13.00 / 20',
  recalculated:'Descriptive statistics · 12.00 / 20', needed:'Descriptive statistics · 3.50 / 20', pass:'good', score:'10.154 / 20',
  resit:'bad', invalid:'true', a1:'12.00 / 20', a2:'18.00 / 20', annual:'15.00 / 20',
  a1Courses:9, contributed:'7.20 / 20', left:'60%', rejected:'Total weight can’t exceed 100%.',
  final:'14.20 / 20', previousGpa:'12', a2Courses:9, separate:'0%', fifty:'50%', savedGpa:'10', returning:'14.20 / 20',
  weightOptions:'10,20,30,40,50,60,70,80,90,100', fullWeight:'17.50 / 20 · 0%',
  french:'fr', frenchPressed:'true', languageCode:'FRA', languageClosed:true
});
assert.equal(Object.keys(JSON.parse(store.get('ufar-year-one-v1'))).length, 18);
console.log('Startup, legacy entries, input events, validation, block results, semester totals and local-save logic passed in a simulated DOM.');
