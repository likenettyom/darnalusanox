const assessmentStorageKey = 'ufar-grades';
let editing = -1;

function valid(grade) {
  return grade && typeof grade.name === 'string' && grade.name.trim() !== ''
    && Number.isFinite(grade.value) && grade.value >= 0 && grade.value <= 20
    && Number.isFinite(grade.coefficient) && grade.coefficient >= 0.1 && grade.coefficient <= 100;
}

function loadAssessments() {
  try {
    const stored = JSON.parse(pref(assessmentStorageKey, '[]'));
    return Array.isArray(stored) ? stored.filter(valid) : [];
  } catch { return []; }
}

const grades = loadAssessments();

function resetAssessment() {
  editing = -1;
  $('form').reset();
  $('form-note').hidden = true;
  $('assessment-semester').value = '';
  $('name').value = '';
}

function saveAssessments() {
  set(assessmentStorageKey, JSON.stringify(grades));
  resetAssessment();
  render();
  $('assessment-semester').focus();
}

function editAssessment(index) {
  editing = index;
  const grade = grades[index];
  renderAssessmentSelects(grade);
  $('value').value = String(grade.value);
  $('coef').value = String(grade.coefficient);
  resetGradeValidation($('value'));
  resetGradeValidation($('coef'));
  $('form-note').hidden = true;
  $('cancel').hidden = false;
  $('submit').textContent = t(27);
  $('value').focus();
}

function renderAssessments() {
  renderAssessmentSelects();
  $('form-note').textContent = t(25);
  $('cancel').hidden = editing < 0;
  $('submit').textContent = t(editing < 0 ? 10 : 27);
  $('count').textContent = grades.length;
  const list = $('list');
  list.replaceChildren();
  if (!grades.length) list.append(node('p', t(12), 'muted empty'));

  grades.forEach((grade, index) => {
    const title = assessmentTitle(grade);
    const row = node('div', '', 'grade-row');
    const info = node('div', '');
    info.append(node('b', title), node('small', `${fmt(grade.value)} / 20 · ×${grade.coefficient}`));
    const controls = node('div', '', 'actions');
    const edit = button(t(13), () => editAssessment(index));
    const remove = button(t(14), () => {
      grades.splice(index, 1);
      saveAssessments();
    });
    edit.setAttribute('aria-label', `${t(13)} · ${title}`);
    remove.setAttribute('aria-label', `${t(14)} · ${title}`);
    controls.append(edit, remove);
    row.append(info, controls);
    list.append(row);
  });
}

$('form').onsubmit = event => {
  event.preventDefault();
  const entry = readAssessment();
  if (!valid(entry)) {
    $('form-note').hidden = false;
    ($('name').disabled ? $('assessment-semester') : $('name')).focus();
    return;
  }
  if (editing < 0) grades.push(entry);
  else grades[editing] = entry;
  saveAssessments();
};

$('cancel').onclick = () => {
  resetAssessment();
  renderAssessments();
  $('assessment-semester').focus();
};
