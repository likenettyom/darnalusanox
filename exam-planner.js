function requiredGrade(current, weight, target) {
  if ((current === null && weight !== 100) || !Number.isFinite(weight) || weight < 1 || weight > 100
    || !Number.isFinite(target) || target < 0 || target > 20) return null;
  const examShare = weight / 100;
  return (target - current * (1 - examShare)) / examShare;
}

function updatePlanner(current) {
  const weight = num('weight');
  const target = num('target');
  const validWeight = Number.isFinite(weight);
  const hasBaseline = current !== null || weight === 100;
  const required = requiredGrade(current, weight, target);
  const best = validWeight && hasBaseline ? (current ?? 0) * (1 - weight / 100) + 20 * weight / 100 : null;
  const reachable = required !== null && required <= 20 + 1e-9;
  const displayed = reachable ? Math.max(0, Math.ceil(required * 2 - 1e-9) / 2) : null;
  $('required').textContent = displayed === null ? '—' : `${fmt(displayed)} / 20`;
  $('exam-best').textContent = best === null ? '' : `${t(37)} · ${fmt(best)} / 20`;
  $('exam-note').textContent = !validWeight || !Number.isFinite(target) ? t(25)
    : !hasBaseline ? t(12) : !reachable ? t(23) : required <= 0 ? t(24) : '';
}

function bindExamPlanner() {
  const weightSelect = $('weight');
  weightSelect.replaceChildren(...gradebookCore.examWeights.map(weight => new Option(`${weight}%`, String(weight))));
  weightSelect.value = '40';
  weightSelect.onchange = () => updatePlanner(weighted(grades));
  $('target').oninput = () => updatePlanner(weighted(grades));
  $('aim').onclick = () => {
    $('target').value = '20';
    resetGradeValidation($('target'));
    updatePlanner(weighted(grades));
  };
}
