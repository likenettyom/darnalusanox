const gradebookStorageKey = 'ufar-flexible-gradebook-v1';
const gradebookSelectedYearKey = 'ufar-flexible-gradebook-selected-year-v1';
const gradebookSelectedFacultyKey = 'ufar-flexible-gradebook-selected-faculty-v1';
const gradebookCore = globalThis.UFARGradebookCore;
const gradebookDefaultFacultyId = gradebookFacultyCatalog[0]?.id || 'informatics';
let selectedGradebookYear = Number(pref(gradebookSelectedYearKey, '1'));
if (!Number.isInteger(selectedGradebookYear) || selectedGradebookYear < 1 || selectedGradebookYear > 6) selectedGradebookYear = 1;
let selectedGradebookFacultyId = pref(gradebookSelectedFacultyKey, gradebookDefaultFacultyId);
if (!gradebookFacultyCatalog.some(item => item.id === selectedGradebookFacultyId)) selectedGradebookFacultyId = gradebookDefaultFacultyId;
let gradebookIdCounter = 0;
let showDetailedWorkbook = false;

function newGradebookId(prefix) {
  gradebookIdCounter += 1;
  return `${prefix}-${Date.now()}-${gradebookIdCounter}`;
}

function gradebookAssessmentRecords(weights = gradebookDefaultAssessmentWeights) {
  const values = Array.isArray(weights) && weights.length ? weights : gradebookDefaultAssessmentWeights;
  return values.map((item, index) => ({
    id: typeof item === 'object' && item.id ? String(item.id) : `assessment-${index + 1}`,
    weight: Number(typeof item === 'object' ? item.weight : item),
    grade: '',
  }));
}

function normalizeAssessmentRecords(subject) {
  const assessments = Array.isArray(subject.assessments)
    ? subject.assessments.filter(assessment => assessment && typeof assessment === 'object') : [];
  if (assessments.length) {
    return assessments.map((assessment, index) => ({
      id: typeof assessment.id === 'string' ? assessment.id : `assessment-${index + 1}`,
      weight: Number(assessment.weight),
      grade: assessment.grade === null || assessment.grade === undefined ? '' : String(assessment.grade),
    }));
  }
  // Previous versions stored one final percentage. Convert it to the equivalent
  // single final result on the /20 scale without discarding the student's grade.
  if (subject.percentage !== null && subject.percentage !== undefined && subject.percentage !== '') {
    const oldPercentage = Number(subject.percentage);
    if (Number.isFinite(oldPercentage) && oldPercentage >= 0 && oldPercentage <= 100) {
      return [{ id: 'migrated-final-result', weight: 100, grade: String(oldPercentage / 5) }];
    }
  }
  return gradebookAssessmentRecords();
}

function createGradebookBlock() {
  return { id: newGradebookId('block'), templateId: '', name: '', subjects: [] };
}

function makeEmptyGradebookYears() {
  return { '1': [createGradebookBlock()], '2': [createGradebookBlock()], '3': [createGradebookBlock()],
    '4': [createGradebookBlock()], '5': [createGradebookBlock()], '6': [createGradebookBlock()] };
}

function normalizeGradebookYears(value) {
  const normalized = {};
  for (let year = 1; year <= 6; year += 1) {
    const blocks = Array.isArray(value?.[String(year)]) ? value[String(year)] : [];
    normalized[String(year)] = blocks.filter(block => block && typeof block === 'object').map(block => ({
      id: typeof block.id === 'string' ? block.id : newGradebookId('block'),
      templateId: typeof block.templateId === 'string' ? block.templateId : '',
      name: typeof block.name === 'string' ? block.name.slice(0, 100) : '',
      subjects: Array.isArray(block.subjects) ? block.subjects.filter(subject => subject && typeof subject === 'object').map(subject => ({
        id: typeof subject.id === 'string' ? subject.id : newGradebookId('subject'),
        catalogId: typeof subject.catalogId === 'string' ? subject.catalogId : '',
        name: typeof subject.name === 'string' ? subject.name.slice(0, 100) : '',
        credits: subject.credits === null || subject.credits === undefined ? '' : String(subject.credits),
        assessments: normalizeAssessmentRecords(subject),
        legacyPercentage: subject.legacyPercentage === null || subject.legacyPercentage === undefined
          ? '' : String(subject.legacyPercentage),
        currentPoints: subject.currentPoints === null || subject.currentPoints === undefined ? '' : String(subject.currentPoints),
        examWeight: subject.examWeight === null || subject.examWeight === undefined ? '' : String(subject.examWeight),
      })) : [],
    }));
  }
  return normalized;
}

function loadGradebookData() {
  let stored = null;
  try { stored = JSON.parse(pref(gradebookStorageKey, 'null')); } catch { /* Start with an empty book. */ }
  const faculties = Object.create(null);
  if (stored && stored.faculties && typeof stored.faculties === 'object') {
    for (const [facultyId, years] of Object.entries(stored.faculties)) {
      faculties[facultyId] = normalizeGradebookYears(years);
    }
  } else if (stored && typeof stored === 'object') {
    // Migrate the previous six-year format without losing any year, block or subject.
    faculties[gradebookDefaultFacultyId] = normalizeGradebookYears(stored);
  }
  if (!faculties[gradebookDefaultFacultyId]) faculties[gradebookDefaultFacultyId] = makeEmptyGradebookYears();
  return { faculties };
}

let gradebookData = loadGradebookData();

function selectedFaculty() {
  return gradebookFacultyCatalog.find(item => item.id === selectedGradebookFacultyId) || gradebookFacultyCatalog[0];
}

function gradebookYears(facultyId = selectedGradebookFacultyId) {
  if (!gradebookData.faculties[facultyId]) gradebookData.faculties[facultyId] = makeEmptyGradebookYears();
  return gradebookData.faculties[facultyId];
}

function gradebookBlocks(year = selectedGradebookYear) {
  return gradebookYears()[String(year)] || [];
}

function gradebookSubjects(blocks) {
  return blocks.flatMap(block => block.subjects);
}

function gradebookSummary(subjects) {
  return gradebookCore.summarizeWeightedSubjects(subjects);
}

function gradebookBlockSummary(subjects) {
  return gradebookCore.summarizeWeightedBlock(subjects);
}

function percentageText(value) {
  return value === null ? '—' : `${fmt(value, 2)}%`;
}

function gradebookLanguageIndex() {
  return typeof lang === 'number' && lang >= 0 && lang <= 3 ? lang : 1;
}

function localizedGradebookName(names) {
  if (Array.isArray(names)) return names[gradebookLanguageIndex()] || names[0] || '';
  return typeof names === 'string' ? names : '';
}

function option(value, label) {
  const item = document.createElement('option');
  item.value = value;
  item.textContent = label;
  return item;
}

function gradebookBlockTemplates(year = selectedGradebookYear, facultyId = selectedGradebookFacultyId) {
  const faculty = gradebookFacultyCatalog.find(item => item.id === facultyId);
  const templates = faculty?.years?.[year];
  return Array.isArray(templates) && templates.length ? templates : gradebookGenericBlockTemplates;
}

function gradebookTemplateFor(block, year = selectedGradebookYear) {
  return gradebookBlockTemplates(year).find(template => template.id === block.templateId) || null;
}

function saveGradebook() {
  set(gradebookStorageKey, JSON.stringify(gradebookData));
}

function makeGradebookLabel(text, input, extraClass = '') {
  const label = node('label', '', extraClass);
  label.append(node('span', text));
  label.append(input);
  return label;
}

function renderGradebookFacultySelect() {
  const select = $('gradebook-faculty');
  const previous = selectedGradebookFacultyId;
  select.replaceChildren(...gradebookFacultyCatalog.map(faculty => option(faculty.id, localizedGradebookName(faculty.names))));
  select.value = previous;
  select.onchange = () => {
    if (!gradebookFacultyCatalog.some(item => item.id === select.value)) return;
    selectedGradebookFacultyId = select.value;
    set(gradebookSelectedFacultyKey, selectedGradebookFacultyId);
    gradebookYears();
    saveGradebook();
    renderGradebook();
  };
}

function updateSubjectValidation(subject, nameInput, creditsInput, validation) {
  const nameValid = typeof subject.name === 'string' && !!subject.name.trim();
  const credits = Number(subject.credits);
  const creditsValid = subject.credits !== '' && Number.isInteger(credits) && credits >= 1 && credits <= 10;
  nameInput.setAttribute('aria-invalid', String(!nameValid));
  creditsInput.setAttribute('aria-invalid', String(!creditsValid));
  const valid = nameValid && creditsValid;
  validation.textContent = valid ? '' : t(124);
  validation.hidden = valid;
  return valid;
}

function gradebookAssessmentName(index, assessment = null) {
  if (assessment?.id && /final|migrated/i.test(assessment.id)) return t(190);
  if (index === 0) return t(189);
  if (index === 1) return t(190);
  return `${t(189)} ${index + 1}`;
}

function createGradebookSubjectRow(block, subject) {
  if (!Array.isArray(subject.assessments) || !subject.assessments.length) {
    subject.assessments = gradebookAssessmentRecords();
  }
  const row = node('article', '', 'gradebook-subject');
  row.dataset.subjectId = subject.id;
  const fields = node('div', '', 'gradebook-subject-fields');

  const catalogSelect = document.createElement('select');
  catalogSelect.setAttribute('aria-label', t(132));
  const catalogCourses = gradebookTemplateFor(block)?.courses || [];
  const usesFixedNames = catalogCourses.length > 0 && (subject.catalogId || !subject.name);
  catalogSelect.append(option('', t(132)));
  catalogCourses.forEach(course => catalogSelect.append(option(course.id, `${localizedGradebookName(course.names)} · ${course.credits} ECTS`)));
  if (!usesFixedNames) catalogSelect.append(option('__manual__', t(196)));
  catalogSelect.value = catalogCourses.some(course => course.id === subject.catalogId) ? subject.catalogId : '';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.maxLength = 100;
  nameInput.required = true;
  nameInput.readOnly = Boolean(usesFixedNames);
  nameInput.autocomplete = 'off';
  nameInput.value = subject.name;
  nameInput.placeholder = t(122);
  nameInput.setAttribute('aria-label', t(122));

  const creditsInput = document.createElement('input');
  creditsInput.type = 'number';
  creditsInput.min = '1';
  creditsInput.max = '10';
  creditsInput.step = '1';
  creditsInput.required = true;
  creditsInput.readOnly = Boolean(usesFixedNames);
  creditsInput.inputMode = 'numeric';
  creditsInput.value = subject.credits;
  creditsInput.placeholder = '1–10';
  creditsInput.setAttribute('aria-label', t(41));

  // This hidden legacy field is retained only so old saved gradebook workflows
  // and integrations can still submit a single final percentage during migration.
  const legacyResultInput = document.createElement('input');
  legacyResultInput.type = 'number';
  legacyResultInput.min = '0';
  legacyResultInput.max = '100';
  legacyResultInput.step = 'any';
  legacyResultInput.value = subject.legacyPercentage || '';
  legacyResultInput.hidden = true;
  legacyResultInput.setAttribute('aria-label', 'Legacy final percentage');
  const legacyResultLabel = makeGradebookLabel('Legacy result', legacyResultInput);
  legacyResultLabel.hidden = true;

  const validation = node('p', '', 'gradebook-validation');
  validation.setAttribute('role', 'alert');
  const passStatus = node('p', '', 'gradebook-pass-status');
  passStatus.setAttribute('role', 'status');

  const examDetails = document.createElement('details');
  examDetails.className = 'subject-exam-details';
  const examSummary = document.createElement('summary');
  examSummary.textContent = t(186);
  const examFields = node('div', '', 'subject-exam-fields');
  const currentPointsInput = document.createElement('input');
  currentPointsInput.type = 'number';
  currentPointsInput.min = '0';
  currentPointsInput.max = '20';
  currentPointsInput.step = '0.5';
  currentPointsInput.inputMode = 'decimal';
  currentPointsInput.value = subject.currentPoints;
  currentPointsInput.placeholder = '0–20';
  currentPointsInput.setAttribute('aria-label', t(171));
  const examWeightInput = document.createElement('select');
  examWeightInput.append(option('', t(73)), ...gradebookCore.examWeights.map(weight => option(String(weight), `${weight}%`)));
  examWeightInput.value = gradebookCore.examWeights.includes(Number(subject.examWeight)) ? subject.examWeight : '';
  const examResult = node('p', t(173), 'subject-exam-result');
  examResult.id = `exam-result-${subject.id}`;
  currentPointsInput.setAttribute('aria-describedby', examResult.id);
  examResult.setAttribute('role', 'status');
  examFields.append(makeGradebookLabel(t(171), currentPointsInput), makeGradebookLabel(t(172), examWeightInput));
  examDetails.append(examSummary, examFields, examResult);

  const assessmentsWrap = node('div', '', 'gradebook-assessments');
  const assessmentsHeading = node('strong', t(187), 'gradebook-assessments-heading');
  const assessmentGrid = node('div', '', 'gradebook-assessment-grid');
  const subjectWeightedResult = node('p', '', 'gradebook-subject-weighted-result');
  const assessmentInputs = [];
  subject.assessments.forEach((assessment, index) => {
    const gradeInput = document.createElement('input');
    gradeInput.type = 'number';
    gradeInput.min = '0';
    gradeInput.max = '20';
    gradeInput.step = '0.5';
    gradeInput.inputMode = 'decimal';
    gradeInput.value = assessment.grade;
    gradeInput.placeholder = '0–20';
    gradeInput.setAttribute('aria-label', `${gradebookAssessmentName(index, assessment)} · ${t(123)} · ${assessment.weight}%`);
    const label = makeGradebookLabel(`${gradebookAssessmentName(index, assessment)} · ${assessment.weight}%`, gradeInput, 'gradebook-assessment-field');
    assessmentGrid.append(label);
    assessmentInputs.push(gradeInput);
    gradeInput.addEventListener('input', () => {
      if (gradeInput.validity.badInput || (gradeInput.value !== '' && !gradebookCore.isHalfPoint(Number(gradeInput.value)))) {
        gradeInput.setAttribute('aria-invalid', 'true');
        return;
      }
      gradeInput.removeAttribute('aria-invalid');
      assessment.grade = gradeInput.value;
      legacyResultInput.value = '';
      subject.legacyPercentage = '';
      saveGradebook();
      updateGradebookOutputs();
    });
  });
  assessmentsWrap.append(assessmentsHeading, assessmentGrid, subjectWeightedResult);

  const remove = button(t(14), () => {
    block.subjects = block.subjects.filter(item => item.id !== subject.id);
    saveGradebook();
    renderGradebook();
  });
  remove.classList.add('gradebook-delete');
  remove.setAttribute('aria-label', `${t(14)} · ${subject.name || t(122)}`);

  fields.append(
    makeGradebookLabel(t(134), catalogSelect),
    makeGradebookLabel(t(122), nameInput),
    makeGradebookLabel(`${t(41)} · 1–10`, creditsInput),
    legacyResultLabel
  );
  row.append(fields, remove, validation, passStatus, examDetails, assessmentsWrap);

  const updateExamTarget = () => {
    const current = currentPointsInput.value === '' ? NaN : Number(currentPointsInput.value);
    const weight = Number(examWeightInput.value);
    const invalidCurrent = currentPointsInput.validity.badInput ||
      (currentPointsInput.value !== '' && !gradebookCore.isHalfPoint(current));
    const validWeight = gradebookCore.examWeights.includes(weight);
    if (invalidCurrent) {
      currentPointsInput.setAttribute('aria-invalid', 'true');
      examResult.textContent = t(87);
      examResult.dataset.state = 'warning';
      return;
    }
    currentPointsInput.removeAttribute('aria-invalid');
    if (!validWeight || (currentPointsInput.value === '' && weight !== 100)) {
      examResult.textContent = t(173);
      examResult.dataset.state = '';
    } else {
      const result = gradebookCore.requiredFinalExam(current, weight);
      if (result.status === 'secured') {
        examResult.textContent = t(174);
        examResult.dataset.state = 'good';
      } else if (result.status === 'impossible') {
        examResult.textContent = t(177);
        examResult.dataset.state = 'warning';
      } else if (result.status === 'required') {
        examResult.textContent = `${t(175)} ${fmt(result.required)} ${t(176)}`;
        examResult.dataset.state = 'good';
      } else {
        examResult.textContent = t(188);
        examResult.dataset.state = 'warning';
      }
    }
  };

  const update = () => {
    subject.name = nameInput.value;
    subject.credits = creditsInput.value;
    updateSubjectValidation(subject, nameInput, creditsInput, validation);
    saveGradebook();
    updateGradebookOutputs();
  };

  catalogSelect.addEventListener('change', () => {
    const chosen = catalogCourses.find(course => course.id === catalogSelect.value);
    if (chosen) {
      subject.catalogId = chosen.id;
      subject.name = localizedGradebookName(chosen.names);
      subject.credits = String(chosen.credits);
      subject.assessments = gradebookAssessmentRecords(chosen.assessmentWeights);
      subject.legacyPercentage = '';
      nameInput.value = subject.name;
      creditsInput.value = subject.credits;
      legacyResultInput.value = '';
      saveGradebook();
      renderGradebook();
      const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
      const selectedRow = [...(activeBlock?.querySelector('.gradebook-subjects')?.children || [])]
        .find(element => element.dataset.subjectId === subject.id);
      selectedRow?.querySelector('.gradebook-assessment-field input')?.focus();
    } else if (catalogSelect.value === '__manual__') {
      subject.catalogId = '';
      subject.assessments = gradebookAssessmentRecords();
      subject.legacyPercentage = '';
      saveGradebook();
      renderGradebook();
      const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
      const selectedRow = [...(activeBlock?.querySelector('.gradebook-subjects')?.children || [])]
        .find(element => element.dataset.subjectId === subject.id);
      selectedRow?.querySelector('input[type="text"]')?.focus();
    }
  });

  [nameInput, creditsInput].forEach(input => input.addEventListener('input', update));
  currentPointsInput.addEventListener('input', () => {
    updateExamTarget();
    if (currentPointsInput.validity.badInput || (currentPointsInput.value !== ''
      && !gradebookCore.isHalfPoint(Number(currentPointsInput.value)))) return;
    subject.currentPoints = currentPointsInput.value;
    saveGradebook();
  });
  examWeightInput.addEventListener('change', () => {
    if (examWeightInput.value !== '' && !gradebookCore.examWeights.includes(Number(examWeightInput.value))) return;
    subject.examWeight = examWeightInput.value;
    saveGradebook();
    updateExamTarget();
  });
  legacyResultInput.addEventListener('input', () => {
    subject.legacyPercentage = legacyResultInput.value;
    if (legacyResultInput.value !== '' && Number.isFinite(Number(legacyResultInput.value))
      && Number(legacyResultInput.value) >= 0 && Number(legacyResultInput.value) <= 100) {
      subject.assessments = [{ id: 'legacy-final-result', weight: 100, grade: String(Number(legacyResultInput.value) / 5) }];
      // The hidden migration adapter is never shown in the current interface.
      assessmentGrid.replaceChildren();
      const gradeInput = document.createElement('input');
      gradeInput.type = 'number';
      gradeInput.min = '0';
      gradeInput.max = '20';
      gradeInput.step = '0.5';
      gradeInput.value = subject.assessments[0].grade;
      gradeInput.setAttribute('aria-label', `${t(190)} · 100%`);
      const label = makeGradebookLabel(`${t(190)} · 100%`, gradeInput, 'gradebook-assessment-field');
      assessmentGrid.append(label);
      assessmentInputs.splice(0, assessmentInputs.length, gradeInput);
    }
    saveGradebook();
    updateGradebookOutputs();
  });
  updateSubjectValidation(subject, nameInput, creditsInput, validation);
  updateExamTarget();
  return row;
}

function createGradebookBlockCard(block, index) {
  const card = node('section', '', 'gradebook-block');
  const header = node('div', '', 'gradebook-block-head');
  const blockSelect = document.createElement('select');
  blockSelect.required = true;
  blockSelect.disabled = block.subjects.some(subject => subject.name || subject.catalogId);
  blockSelect.setAttribute('aria-label', `${t(125)} ${index + 1}`);
  const templates = gradebookBlockTemplates();
  blockSelect.append(option('', t(135)));
  templates.forEach(template => blockSelect.append(option(template.id, localizedGradebookName(template.names))));
  if (block.templateId && !templates.some(template => template.id === block.templateId)) {
    blockSelect.append(option(block.templateId, block.name || t(140)));
  } else if (!block.templateId && block.name) {
    blockSelect.append(option(`legacy:${block.id}`, block.name));
    block.templateId = `legacy:${block.id}`;
  }
  blockSelect.value = block.templateId;
  blockSelect.addEventListener('change', () => {
    block.templateId = blockSelect.value;
    const selected = templates.find(template => template.id === block.templateId);
    block.name = selected ? localizedGradebookName(selected.names) : blockSelect.options?.[blockSelect.selectedIndex]?.textContent || block.name;
    saveGradebook();
    renderGradebook();
  });

  const removeBlock = button(t(126), () => {
    gradebookYears()[String(selectedGradebookYear)] = gradebookBlocks().filter(item => item.id !== block.id);
    saveGradebook();
    renderGradebook();
  });
  removeBlock.classList.add('gradebook-delete-block');
  const title = makeGradebookLabel(t(125), blockSelect, 'gradebook-block-title');
  header.append(title, removeBlock);

  const summary = node('div', '', 'gradebook-block-summary');
  const scoreWrap = node('div', '');
  scoreWrap.append(node('small', t(127)), node('strong', '—'));
  const status = node('p', '', 'gradebook-block-status');
  status.setAttribute('aria-live', 'polite');
  summary.append(scoreWrap, status);

  const subjects = node('div', '', 'gradebook-subjects');
  block.subjects.forEach(subject => subjects.append(createGradebookSubjectRow(block, subject)));

  const addSubject = button(t(128), () => {
    block.subjects.push({
      id: newGradebookId('subject'), catalogId: '', name: '', credits: '',
      assessments: gradebookAssessmentRecords(), legacyPercentage: '', currentPoints: '', examWeight: '',
    });
    saveGradebook();
    renderGradebook();
    const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
    activeBlock?.querySelector('.gradebook-subject select')?.focus();
  });
  addSubject.classList.add('gradebook-add-subject');
  addSubject.disabled = !block.templateId;
  card.dataset.blockId = block.id;
  card.append(header, summary, subjects, addSubject);
  return { card, summaryScore: scoreWrap.children[1], status };
}

function collectAllSubjects() {
  const result = [];
  for (let year = 1; year <= 6; year += 1) result.push(...gradebookSubjects(gradebookBlocks(year)));
  return result;
}

function updatePassIndicator(id, value, invalidCount = 0) {
  const target = $(id);
  if (value === null) {
    target.textContent = t(140);
    target.dataset.state = '';
    target.hidden = true;
    return;
  }
  if (invalidCount > 0) {
    target.textContent = t(184);
    target.dataset.state = 'warning';
    target.hidden = false;
    return;
  }
  const passed = value >= 50;
  target.textContent = t(passed ? 137 : 138);
  target.dataset.state = passed ? 'good' : 'warning';
  target.hidden = false;
}

function updateGradebookOutputs() {
  const yearBlocks = gradebookBlocks();
  const yearSubjects = gradebookSubjects(yearBlocks);
  const yearSummary = gradebookSummary(yearSubjects);
  const allSummary = gradebookSummary(collectAllSubjects());
  $('selected-year-average').textContent = percentageText(yearSummary.average === null ? null : yearSummary.average * 5);
  $('selected-year-credit-total').textContent = `${t(41)}: ${fmt(yearSummary.totalCredits, 0)}`;
  $('all-years-average').textContent = percentageText(allSummary.average === null ? null : allSummary.average * 5);
  $('all-years-credit-total').textContent = `${t(41)}: ${fmt(allSummary.totalCredits, 0)}`;
  updatePassIndicator('selected-year-pass', yearSummary.average === null ? null : yearSummary.average * 5, yearSummary.invalidCount);
  updatePassIndicator('all-years-pass', allSummary.average === null ? null : allSummary.average * 5, allSummary.invalidCount);

  for (const card of $('gradebook-blocks').children) {
    const block = yearBlocks.find(item => item.id === card.dataset.blockId);
    if (!block) continue;
    const summary = gradebookBlockSummary(block.subjects);
    const score = card.querySelector('.gradebook-block-summary strong');
    const status = card.querySelector('.gradebook-block-status');
    score.textContent = block.subjects.length ? `${fmt(summary.earnedCreditPoints)} / ${fmt(summary.thresholdPoints)}` : '—';
    const creditsText = `${t(41)}: ${fmt(summary.totalCredits, 0)}`;
    if (!block.subjects.length) {
      status.textContent = t(129);
    } else if (summary.invalidCount > 0) {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(130)}`;
    } else if (!summary.complete) {
      const need = summary.requiredRemainingAverage;
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${need === null ? t(180) : need > 20 ? t(183) : `${t(191)} ${fmt(need)} /20`}`;
    } else if (summary.passing) {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(137)}`;
    } else {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(192)} ${fmt(summary.deficit)} ${t(193)}`;
    }
    status.dataset.state = summary.invalidCount ? 'warning' : !summary.complete ? '' : summary.passing ? 'good' : 'warning';

    const rows = [...(card.children[2]?.children || [])];
    rows.forEach((row, index) => {
      const subject = block.subjects[index];
      const indicator = row.querySelector('.gradebook-pass-status');
      if (!indicator) return;
      const standing = gradebookCore.assessWeightedSubject(subject, summary);
      const subjectResult = gradebookCore.summarizeWeightedSubject(subject);
      const resultText = row.querySelector('.gradebook-subject-weighted-result');
      if (resultText) resultText.textContent = subjectResult.complete
        ? `${t(197)}: ${fmt(subjectResult.finalGrade)} /20 · ${fmt(subjectResult.earnedCreditPoints)} ${t(194)}` : '';
      if (standing.status === 'incomplete') {
        indicator.textContent = '';
        indicator.hidden = true;
        indicator.dataset.state = '';
      } else {
        indicator.hidden = false;
        if (standing.status === 'passed') {
          indicator.textContent = `${t(178)} · ${fmt(subjectResult.finalGrade)} / 20`;
          indicator.dataset.state = 'good';
        } else if (standing.status === 'compensated') {
          indicator.textContent = `${t(179)} · ${fmt(subjectResult.finalGrade)} / 20`;
          indicator.dataset.state = 'good';
        } else if (standing.status === 'pending') {
          const need = summary.requiredRemainingAverage;
          indicator.textContent = need !== null && need <= 20
            ? `${t(180)} · ${t(191)} ${fmt(need)} /20`
            : `${t(180)} · ${t(184)}`;
          indicator.dataset.state = 'warning';
        } else if (standing.status === 'below') {
          indicator.textContent = `${t(181)} ${fmt(standing.requiredGrade)} ${t(182)}`;
          indicator.dataset.state = 'warning';
        } else {
          indicator.textContent = t(183);
          indicator.dataset.state = 'warning';
        }
      }
    });
  }

  // The home screen presents the same completed-course GPA without duplicating calculations.
  const homeAverage = $('home-overall-average');
  if (homeAverage) homeAverage.textContent = allSummary.average === null ? '—' : fmt(allSummary.average);
  const homeCredits = $('home-total-credits');
  if (homeCredits) homeCredits.textContent = fmt(allSummary.totalCredits, 0);
  const homeSubjects = $('home-subject-count');
  if (homeSubjects) homeSubjects.textContent = String(allSummary.validCount);
  const homePassed = $('home-passed-count');
  if (homePassed) {
    let passedCount = 0;
    for (let year = 1; year <= 6; year += 1) {
      for (const block of gradebookBlocks(year)) {
        const summary = gradebookBlockSummary(block.subjects);
        passedCount += block.subjects.filter(subject =>
          ['passed', 'compensated'].includes(gradebookCore.assessWeightedSubject(subject, summary).status)).length;
      }
    }
    homePassed.textContent = String(passedCount);
  }
  if (typeof renderWorkbookHome === 'function') renderWorkbookHome();
}

function renderGradebookTabs() {
  const tabs = $('course-tabs');
  tabs.replaceChildren();
  const selectYear = year => {
    selectedGradebookYear = year;
    set(gradebookSelectedYearKey, String(year));
    renderGradebook();
    tabs.children[year - 1].focus();
  };
  for (let year = 1; year <= 6; year += 1) {
    const current = year === selectedGradebookYear;
    const tab = button(t(97 + year), () => selectYear(year));
    tab.onkeydown = event => {
      const next = {ArrowLeft: (year + 4) % 6 + 1, ArrowRight: year % 6 + 1, Home: 1, End: 6}[event.key];
      if (!next) return;
      event.preventDefault();
      selectYear(next);
    };
    tab.tabIndex = current ? 0 : -1;
    tab.classList.add('course-tab');
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(current));
    tab.setAttribute('aria-controls', 'gradebook-year-panel');
    tab.id = `gradebook-tab-${year}`;
    tabs.append(tab);
  }
  tabs.setAttribute('aria-label', t(97));
  const panel = $('gradebook-year-panel') || $('gradebook-blocks');
  panel.setAttribute('aria-labelledby', `gradebook-tab-${selectedGradebookYear}`);
}

function renderWorkbookChoice() {
  const workbook = $('gradebook-workbook');
  if (!workbook) return;
  const hasWorkbook = selectedGradebookFacultyId === 'informatics' && selectedGradebookYear === 1;
  const showingWorkbook = hasWorkbook && !showDetailedWorkbook;
  $('gradebook').classList.toggle('show-workbook', showingWorkbook);
  workbook.hidden = !showingWorkbook;
  $('gradebook-detailed').hidden = showingWorkbook;
  const toggle = $('workbook-view-toggle');
  toggle.hidden = !hasWorkbook;
  toggle.textContent = t(showingWorkbook ? 203 : 204);
  toggle.onclick = () => {
    showDetailedWorkbook = !showDetailedWorkbook;
    renderWorkbookChoice();
    updateGradebookOutputs();
  };
}

function renderGradebook() {
  renderGradebookFacultySelect();
  $('selected-year-name').textContent = `${localizedGradebookName(selectedFaculty().names)} · ${t(97 + selectedGradebookYear)}`;
  renderGradebookTabs();
  renderWorkbookChoice();
  $('gradebook-blocks').replaceChildren();
  gradebookBlocks().forEach((block, index) => {
    const rendered = createGradebookBlockCard(block, index);
    $('gradebook-blocks').append(rendered.card);
  });
  updateGradebookOutputs();
}

function translateMultiYearGpa() {
  renderGradebook();
}

$('add-gradebook-block').onclick = () => {
  gradebookBlocks().push(createGradebookBlock());
  saveGradebook();
  renderGradebook();
  const blocks = $('gradebook-blocks').children;
  blocks[blocks.length - 1]?.querySelector('.gradebook-block-title select')?.focus();
};

renderGradebook();
