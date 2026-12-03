const planKey = 'ufar-assessments-v1';
const planWeights = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
$('plan-weight').append(...planWeights.map(weight => new Option(weight + '%', String(weight))));
let plans = {};
try {
  const stored = JSON.parse(pref(planKey, '{}'));
  if (stored && typeof stored === 'object' && !Array.isArray(stored)) plans = stored;
} catch { /* A missing or unreadable entry starts empty. */ }
let planEditing = -1;
let planMessage = null;

function planTotals(items) {
  return items.reduce((total, {grade, weight}) => ({
    weight: total.weight + weight,
    points: total.points + Math.round(grade * 100) * weight,
  }), {weight: 0, points: 0});
}

function canAddPlanItem(items, next) {
  return planTotals(items).weight + next.weight <= 100 && !items.some(item => item.final);
}

function selectedPlan() {
  const row = $('plan-subject').value;
  const saved = plans[row];
  if (!Array.isArray(saved)) return [];
  return saved.filter(item => item && typeof item.name === 'string' && Number.isFinite(item.grade)
    && item.grade >= 0 && item.grade <= 20 && (planWeights.includes(item.weight)
      || (item.final === true && Number.isInteger(item.weight) && item.weight > 0 && item.weight <= 100)));
}

function resetPlanEditor() {
  planEditing = -1;
  $('plan-name').disabled = false;
  $('plan-form').reset();
  $('plan-final-form').reset();
}

function renderPlanSelects() {
  renderCoursePickers($('plan-semester'), $('plan-subject'));
}

function renderCoursePickers(semesterPicker, subjectPicker, legacyName = '', selection = null) {
  const semesterId = selection?.semester ?? semesterPicker.value;
  const row = selection ? String(selection.row) : subjectPicker.value;
  const semester = curriculum.find(item => item.id === semesterId);
  const legacy = legacyName && semesterId === 'previous';
  const semesterOptions = curriculum.map(item => new Option(item.id, item.id));
  if (legacyName) semesterOptions.push(new Option(t(89), 'previous'));
  semesterPicker.replaceChildren(new Option(t(81), ''), ...semesterOptions);
  semesterPicker.value = legacy ? 'previous' : semester?.id ?? '';
  const subjects = semester?.blocks.flatMap(block => block.courses) ?? [];
  const options = subjects.map(course => new Option(course.names[lang], String(course.row)));
  if (legacy) options.push(new Option(legacyName, 'previous'));
  subjectPicker.replaceChildren(new Option(t(72), ''), ...options);
  subjectPicker.value = options.some(option => option.value === row) ? row : '';
  subjectPicker.disabled = !semester && !legacy;
}

function renderPlan() {
  const row = $('plan-subject').value;
  $('plan-content').hidden = !row;
  $('plan-message').hidden = planMessage === null;
  $('plan-message').textContent = planMessage === null ? '' : t(planMessage);
  if (!row) return;

  const items = selectedPlan();
  const {weight, points} = planTotals(items);
  const finished = weight === 100;
  const hasFinal = items.some(item => item.final);
  const finalGrade = Math.round(points / 100) / 100;
  const saved = savedYearGrades[row];
  $('plan-score-label').textContent = t(finished ? 78 : 64);
  $('plan-score').textContent = items.length ? `${fmt(finished ? finalGrade : points / 10000)} / 20` : '—';
  $('plan-total').textContent = `${weight}%`;
  $('plan-remaining').textContent = `${100 - weight}%`;
  $('plan-progress-fill').style.width = `${Math.min(100, weight)}%`;
  $('plan-saved').textContent = Number.isFinite(saved) ? `${t(79)} · ${fmt(saved)} / 20` : '';
  const liquidation = $('plan-liquidation');
  liquidation.textContent = '';
  liquidation.dataset.state = '';
  if (items.length) {
    const remaining = 100 - weight;
    const earned = points / 100; // sum of grade × assessment weight
    if (weight === 100) {
      liquidation.textContent = finalGrade >= 10 ? t(94) : t(96);
      liquidation.dataset.state = finalGrade >= 10 ? 'good' : 'bad';
    } else {
      const needed = (1000 - earned) / remaining;
      const roundedNeeded = Math.max(0, Math.ceil(needed * 2 - 1e-9) / 2);
      if (needed <= 0) {
        liquidation.textContent = t(94);
        liquidation.dataset.state = 'good';
      } else if (needed > 20) {
        liquidation.textContent = t(96);
        liquidation.dataset.state = 'bad';
      } else {
        liquidation.textContent = `${t(93)} · ${t(95).replace('{grade}', fmt(roundedNeeded)).replace('{weight}', String(remaining))}`;
        liquidation.dataset.state = 'good';
      }
    }
  }
  $('plan-apply').hidden = !finished || saved === finalGrade;
  $('plan-final-form').hidden = !items.length || finished || hasFinal || planEditing >= 0;
  $('plan-form').hidden = (hasFinal || finished) && planEditing < 0;
  $('plan-weight').disabled = planEditing >= 0 && items[planEditing]?.final === true;
  $('plan-submit').textContent = t(planEditing < 0 ? 10 : 27);
  $('plan-cancel').hidden = planEditing < 0;

  const list = $('plan-items');
  list.replaceChildren();
  items.forEach((item, index) => {
    const card = node('div', '', 'grade-row');
    const caption = node('div', '');
    const title = item.final ? t(75) : item.name || `${t(74)} ${index + 1}`;
    caption.append(node('b', title), node('small', `${fmt(item.grade)} / 20 · ${item.weight}%`));
    const actions = node('div', '', 'actions');
    const edit = button(t(13), () => {
      planEditing = index;
      planMessage = null;
      $('plan-name').value = item.name;
      $('plan-name').disabled = item.final;
      $('plan-grade').value = item.grade;
      resetGradeValidation($('plan-grade'));
      $('plan-weight').value = String(item.weight);
      renderPlan();
      $('plan-grade').focus();
    });
    const remove = button(t(14), () => {
      const revised = items.filter((_, position) => position !== index);
      savePlan(rebalancePlan(revised));
      ($('plan-form').hidden ? $('plan-subject') : $('plan-grade')).focus();
    });
    edit.setAttribute('aria-label', `${t(13)} · ${title}`);
    remove.setAttribute('aria-label', `${t(14)} · ${title}`);
    actions.append(edit, remove);
    card.append(caption, actions);
    list.append(card);
  });
}

function rebalancePlan(items) {
  const finalWeight = 100 - planTotals(items.filter(item => !item.final)).weight;
  return items.flatMap(item => !item.final ? [item] : finalWeight > 0 ? [{...item, weight: finalWeight}] : []);
}

function savePlan(items) {
  plans[$('plan-subject').value] = items;
  set(planKey, JSON.stringify(plans));
  resetPlanEditor();
  planMessage = null;
  renderPlan();
}

$('plan-semester').onchange = () => {
  $('plan-subject').value = '';
  resetPlanEditor();
  planMessage = null;
  renderPlanSelects();
  renderPlan();
  if (!$('plan-subject').disabled) $('plan-subject').focus();
};
$('plan-subject').onchange = () => {
  resetPlanEditor();
  planMessage = null;
  renderPlan();
};
$('plan-cancel').onclick = () => {
  resetPlanEditor();
  planMessage = null;
  renderPlan();
  $('plan-subject').focus();
};
$('plan-form').onsubmit = event => {
  event.preventDefault();
  if (!$('plan-subject').value) return;
  const items = selectedPlan();
  const prior = items[planEditing];
  const grade = num('plan-grade');
  const weight = prior?.final ? prior.weight : Number($('plan-weight').value);
  if (!Number.isFinite(grade) || (!prior?.final && !planWeights.includes(weight))) return;
  const next = {name: $('plan-name').value.trim(), grade, weight, final: prior?.final === true};
  const revised = [...items];
  if (planEditing < 0) {
    if (!canAddPlanItem(items, next)) { planMessage = 68; renderPlan(); return; }
    revised.push(next);
  } else revised[planEditing] = next;
  if (planTotals(revised.filter(item => !item.final)).weight > 100 ||
      (revised.some(item => item.final) && planTotals(revised.filter(item => !item.final)).weight === 100)) {
    planMessage = 68;
    renderPlan();
    return;
  }
  savePlan(rebalancePlan(revised));
  ($('plan-form').hidden ? $('plan-subject') : $('plan-grade')).focus();
};
$('plan-final-form').onsubmit = event => {
  event.preventDefault();
  if (!$('plan-subject').value) return;
  const grade = num('plan-final');
  const items = selectedPlan();
  const weight = 100 - planTotals(items).weight;
  if (!Number.isFinite(grade) || weight <= 0 || items.some(item => item.final)) return;
  savePlan([...items, {name: '', grade, weight, final: true}]);
  $('plan-apply').focus();
};
$('plan-apply').onclick = () => {
  const row = $('plan-subject').value;
  const field = yearFields.get(Number(row));
  const {weight, points} = planTotals(selectedPlan());
  const grade = Math.round(points / 100) / 100;
  if (!field || weight !== 100 || savedYearGrades[row] === grade) return;
  if (Number.isFinite(savedYearGrades[row]) && !confirm(t(80))) return;
  field.value = String(grade);
  resetGradeValidation(field);
  field.oninput();
  planMessage = 70;
  renderPlan();
  $('plan-subject').focus();
};
