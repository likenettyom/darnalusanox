const courseStorageKey = 'ufar-courses-v1';
let courses = [];
let courseEditing = -1;
function validCourse(course) {
  return course && typeof course.name === 'string' && !!course.name.trim()
    && typeof course.period === 'string' && Number.isFinite(course.value) && course.value >= 0 && course.value <= 20
    && Number.isFinite(course.coefficient) && course.coefficient >= .01 && course.coefficient <= 100;
}
try {
  const savedCourses = JSON.parse(pref(courseStorageKey, '[]'));
  if (Array.isArray(savedCourses)) courses = savedCourses.filter(validCourse);
} catch {
  // Treat unavailable or invalid storage as an empty course list.
}

function resetCourse() {
  courseEditing = -1;
  $('course-form').reset();
  $('course-period').value = '';
  $('course-name').value = '';
  $('course-credits').value = '';
  renderGpaSelects();
  $('course-submit').textContent = t(42);
  $('course-cancel').hidden = true;
  $('course-note').hidden = true;
}

function renderGpaSelects(selection = null) {
  const previous = courses[courseEditing];
  const legacyName = previous && !findCurriculumCourse(previous.period, previous.row) ? previous.name : '';
  const selected = selection && (legacyName
    ? {semester: 'previous', row: 'previous'}
    : {semester: selection.period, row: selection.row});
  renderCoursePickers($('course-period'), $('course-name'), legacyName, selected);
}

function renderCourses() {
  renderGpaSelects();
  const filter = $('course-filter');
  const selected = filter.value;
  const periods = [...new Set(courses.map(course => course.period).filter(Boolean))].sort();
  filter.replaceChildren(new Option(t(43), ''), ...periods.map(period => new Option(period, period)));
  filter.value = periods.includes(selected) ? selected : '';
  const visible = courses.map((course, index) => ({ course, index }))
    .filter(({course}) => !filter.value || course.period === filter.value);
  const gpa = weighted(visible.map(({course}) => course));
  $('gpa').textContent = gpa === null ? '—' : `${fmt(gpa)} / 20`;
  const list = $('course-list');
  list.replaceChildren();
  if (!visible.length) list.append(node('p', t(45), 'muted empty'));
  for (const {course, index} of visible) {
    const row = node('div', '', 'grade-row');
    const info = node('div', '');
    const meta = [`${fmt(course.value)} / 20`, `${t(41)} · ${fmt(course.coefficient)}`, course.period];
    const title = findCurriculumCourse(course.period, course.row)?.names[lang] ?? course.name;
    info.append(node('b', title), node('small', meta.filter(Boolean).join(' · ')));
    const actions = node('div', '', 'actions');
    const edit = button(t(13), () => {
      courseEditing = index;
      renderGpaSelects(course);
      $('course-grade').value = course.value;
      resetGradeValidation($('course-grade'));
      $('course-credits').value = course.coefficient;
      $('course-submit').textContent = t(27);
      $('course-cancel').hidden = false;
      $('course-note').hidden = true;
      $('course-grade').focus();
    });
    const remove = button(t(14), () => {
      courses.splice(index, 1);
      resetCourse();
      set(courseStorageKey, JSON.stringify(courses));
      renderCourses();
      $('course-period').focus();
    });
    edit.setAttribute('aria-label', `${t(13)} · ${title}`);
    remove.setAttribute('aria-label', `${t(14)} · ${title}`);
    actions.append(edit, remove);
    row.append(info, actions);
    list.append(row);
  }
  $('course-submit').textContent = t(courseEditing < 0 ? 42 : 27);
  $('course-note').textContent = t(25);
}

$('course-filter').onchange = renderCourses;
$('course-period').onchange = () => {
  $('course-name').value = '';
  $('course-credits').value = '';
  renderGpaSelects();
  if (!$('course-name').disabled) $('course-name').focus();
};
$('course-name').onchange = () => {
  const chosen = findCurriculumCourse($('course-period').value, $('course-name').value);
  const previous = $('course-name').value === 'previous' ? courses[courseEditing] : null;
  $('course-credits').value = String(chosen?.credits ?? previous?.coefficient ?? '');
};
$('course-cancel').onclick = () => {
  resetCourse();
  $('course-period').focus();
};
$('course-form').onsubmit = event => {
  event.preventDefault();
  const semester = $('course-period').value;
  const chosen = findCurriculumCourse(semester, $('course-name').value);
  const previous = semester === 'previous' && $('course-name').value === 'previous' ? courses[courseEditing] : null;
  const identity = chosen ? {name: chosen.names[1], period: semester, row: chosen.row} : previous;
  const course = {
    ...identity,
    value: num('course-grade'),
    coefficient: num('course-credits')
  };
  if (!validCourse(course)) {
    $('course-note').hidden = false;
    $('course-name').focus();
    return;
  }
  if (courseEditing < 0) courses.push(course);
  else courses[courseEditing] = course;
  set(courseStorageKey, JSON.stringify(courses));
  resetCourse();
  renderCourses();
  $('course-period').focus();
};
