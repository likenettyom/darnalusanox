const curriculumKey = 'ufar-year-one-v1';
let savedYearGrades = loadYearGrades();
function loadYearGrades() {
  try {
    const saved = JSON.parse(pref(curriculumKey, '{}'));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
}
const yearFields = new Map();
const yearBlocks = new Map();
const yearSemesters = new Map();
const yearPanels = new Map();
const courseLabels = [];
let workbookOverview = null;

function makeYearOne() {
  for (const semester of curriculum) {
    const section = node('section', '', 'year-semester');
    section.id = `year-panel-${semester.id}`;
    const heading = node('h3', semester.id);
    heading.id = `year-heading-${semester.id}`;
    section.setAttribute('aria-labelledby', heading.id);
    const picker = button(semester.id, () => showYearSemester(semester.id));
    picker.setAttribute('aria-controls', section.id);
    $('year-switch').append(picker);
    yearPanels.set(semester.id, {section, picker});
    const summary = node('div', '', 'answer semester-answer');
    const caption = node('small', '');
    caption.dataset.t = '53';
    const result = node('strong', '—');
    summary.append(caption, result);
    yearSemesters.set(semester.id, result);
    section.append(heading, summary);
    for (const block of semester.blocks) {
      const card = node('section', '', 'year-block');
      const header = node('div', '', 'section-head');
      const heading = node('h4', '');
      const status = node('span', '', 'block-status');
      const score = node('b', '—');
      const title = node('div', '');
      header.append(title, status);
      title.append(heading, score);
      yearBlocks.set(block.id, { heading, status, score });
      card.append(header);
      for (const [index, course] of block.courses.entries()) {
        const field = node('label', '', 'year-course');
        const name = node('span', '');
        const credit = node('small', `${course.credits} ECTS`);
        const input = node('input', '');
        input.type = 'number';
        input.min = '0';
        input.max = '20';
        input.step = 'any';
        input.placeholder = '—';
        const previous = savedYearGrades[course.row];
        if (Number.isFinite(previous) && previous >= 0 && previous <= 20) input.value = previous;
        yearFields.set(course.row, input);
        courseLabels.push({ name, input, course });
        input.oninput = () => {
          if (input.validity.valid) {
            if (input.value === '') delete savedYearGrades[course.row];
            else savedYearGrades[course.row] = input.valueAsNumber;
            set(curriculumKey, JSON.stringify(savedYearGrades));
            renderPlan();
          }
          updateYearOne();
        };
        input.addEventListener('keydown', event => {
          const next = block.courses[index + 1];
          if (event.key === 'Enter' && input.validity.valid && next) {
            event.preventDefault();
            yearFields.get(next.row).focus();
          }
        });
        const text = node('span', '');
        text.append(name, credit);
        field.append(text, input);
        card.append(field);
      }
      const hint = node('div', '', 'muted block-hint');
      hint.setAttribute('aria-live', 'polite');
      card.append(hint);
      yearBlocks.get(block.id).hint = hint;
      section.append(card);
    }
    $('year-semesters').append(section);
  }
  showYearSemester(curriculum[0].id);
}

function showYearSemester(id) {
  for (const [semesterId, {section, picker}] of yearPanels) {
    const selected = semesterId === id;
    section.hidden = !selected;
    picker.setAttribute('aria-pressed', String(selected));
  }
}

function blockResult(entries) {
  const complete = entries.every(({value}) => Number.isFinite(value));
  if (!complete) return { score: null, passes: false };
  const points = entries.reduce((sum, entry) => sum + Math.round(entry.value * 100) * entry.coefficient, 0);
  const credits = entries.reduce((sum, entry) => sum + entry.coefficient, 0);
  return { score: points / (credits * 100), passes: points >= 1000 * credits };
}

function missingGradeToPass(entries) {
  const missing = entries.filter(entry => !Number.isFinite(entry.value));
  if (!missing.length || missing.length === entries.length) return null;
  const remainingCredits = missing.reduce((sum, entry) => sum + entry.coefficient, 0);
  const outstanding = entries.reduce((sum, entry) => {
    const points = Number.isFinite(entry.value) ? Math.round(entry.value * 100) : 0;
    return sum + (1000 - points) * entry.coefficient;
  }, 0);
  return Math.max(0, Math.ceil(outstanding / (remainingCredits * 50)) / 2);
}

function updateYearOne() {
  const semesterResults = [];
  let completed = 0, passed = 0, creditsTaken = 0, pointsTaken = 0;
  for (const semester of curriculum) {
    const semesterEntries = [];
    for (const block of semester.blocks) {
      const entries = block.courses.map(course => {
        const input = yearFields.get(course.row);
        const valid = input.validity.valid;
        if (valid) input.removeAttribute('aria-invalid');
        else input.setAttribute('aria-invalid', 'true');
        return { value: valid ? input.valueAsNumber : NaN, coefficient: course.credits };
      });
      semesterEntries.push(...entries);
      const { score, passes } = blockResult(entries);
      for (const {value, coefficient} of entries) {
        if (!Number.isFinite(value)) continue;
        completed += 1;
        creditsTaken += coefficient;
        pointsTaken += value * coefficient;
        if (passes || value >= 10) passed += 1;
      }
      const ui = yearBlocks.get(block.id);
      const credits = entries.reduce((sum, entry) => sum + entry.coefficient, 0);
      ui.heading.textContent = `${t(52)} ${block.id} · ${credits} ECTS`;
      ui.score.textContent = score === null ? '—' : `${fmt(score, 3)} / 20`;
      const invalid = block.courses.some(course => !yearFields.get(course.row).validity.valid);
      ui.status.textContent = t(invalid ? 25 : score === null ? 56 : passes ? 54 : 55);
      ui.status.dataset.state = score === null ? '' : passes ? 'good' : 'bad';
      const needed = !invalid && entries.length > 1 ? missingGradeToPass(entries) : null;
      ui.hint.replaceChildren();
      ui.hint.hidden = needed === null;
      if (needed !== null && needed > 20) {
        ui.hint.append(node('strong', t(23)));
      } else if (needed !== null) {
        const pending = block.courses.filter((_, index) => !Number.isFinite(entries[index].value));
        const targets = node('dl', '');
        for (const course of pending) {
          const target = node('div', '');
          target.append(node('dt', course.names[lang]), node('dd', `${fmt(needed)} / 20`));
          targets.append(target);
        }
        ui.hint.append(node('strong', t(pending.length > 1 ? 83 : 59)), targets);
      }
    }
    const { score } = blockResult(semesterEntries);
    semesterResults.push(score);
    yearSemesters.get(semester.id).textContent = score === null ? '—' : `${fmt(score)} / 20`;
  }
  const annual = semesterResults.includes(null) ? null : (semesterResults[0] + semesterResults[1]) / 2;
  $('annual-gpa').textContent = annual === null ? '—' : `${fmt(annual)} / 20`;
  workbookOverview = {completed, passed, creditsTaken, average: creditsTaken ? pointsTaken / creditsTaken : null};
  renderWorkbookHome();
}

function renderWorkbookHome() {
  if (!workbookOverview || $('gradebook-workbook').hidden) return;
  const {completed, passed, creditsTaken, average} = workbookOverview;
  $('home-overall-average').textContent = fmt(average);
  $('home-total-credits').textContent = fmt(creditsTaken, 0);
  $('home-subject-count').textContent = String(completed);
  $('home-passed-count').textContent = String(passed);
}

function translateYearOne() {
  $('year-switch').setAttribute('aria-label', t(62));
  for (const {name, input, course} of courseLabels) {
    name.textContent = course.names[lang];
    input.setAttribute('aria-label', `${course.names[lang]} · ${t(8)}`);
  }
  updateYearOne();
}
makeYearOne();
