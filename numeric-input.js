function stepGrade(value, direction, minimum = 0, maximum = 20) {
  minimum = Math.ceil(minimum * 2) / 2;
  maximum = Math.floor(maximum * 2) / 2;
  const current = Number.isFinite(value) ? value : minimum;
  const position = current * 2;
  const next = direction > 0 ? Math.floor(position) + 1 : Math.ceil(position) - 1;
  return Math.min(maximum, Math.max(minimum, next / 2));
}

function isHalfGrade(value, minimum = 0, maximum = 20) {
  return Number.isFinite(value) && value >= minimum && value <= maximum && Number.isInteger(value * 2);
}

const stepperButtons = [];
const gradeMessages = new Map();
function resetGradeValidation(input) {
  const message = gradeMessages.get(input);
  if (!message) return;
  input.setCustomValidity('');
  input.removeAttribute('aria-invalid');
  message.hidden = true;
  message.textContent = '';
}

function validateGradeEntry(input) {
  const message = gradeMessages.get(input);
  const value = input.valueAsNumber;
  const minimum = Number(input.min);
  const maximum = Number(input.max);
  if ((input.value === '' && !input.validity.badInput) || isHalfGrade(value, minimum, maximum)) {
    resetGradeValidation(input);
    return;
  }
  const suggestion = Number.isFinite(value) && value >= minimum && value <= maximum
    ? Math.max(Math.ceil(minimum), Math.min(Math.floor(maximum), Math.round(value))) : null;
  const prompt = maximum === 20 ? t(87) : t(92);
  message.textContent = prompt + (suggestion === null ? '' : ` ${t(88)} ${suggestion}.`);
  input.setCustomValidity(message.textContent);
  input.setAttribute('aria-invalid', 'true');
  message.hidden = false;
}

for (const input of document.querySelectorAll('input[type="number"]')) {
  const label = input.closest('label');
  if (!label) continue;
  const adjust = direction => {
    input.value = String(stepGrade(input.valueAsNumber, direction, Number(input.min), Number(input.max)));
    input.dispatchEvent(new Event('input', {bubbles: true}));
  };
  const field = node('div', '', 'grade-step-field');
  const buttons = node('div', '', 'grade-step-buttons');
  const message = node('small', '', 'grade-entry-error');
  message.id = 'grade-error-' + gradeMessages.size;
  message.hidden = true;
  message.setAttribute('aria-live', 'polite');
  gradeMessages.set(input, message);
  input.setAttribute('aria-describedby', message.id);
  const increase = button('+', () => adjust(1));
  const decrease = button('−', () => adjust(-1));
  stepperButtons.push({increase, decrease});
  if (label.classList.contains('year-course')) field.classList.add('year-step-field');
  label.before(field);
  buttons.append(increase, decrease);
  field.append(label, buttons, message);
  input.addEventListener('input', () => validateGradeEntry(input), true);
  input.form?.addEventListener('reset', () => resetGradeValidation(input));
  input.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    adjust(event.key === 'ArrowUp' ? 1 : -1);
  });
}

function translateGradeSteppers() {
  for (const {increase, decrease} of stepperButtons) {
    increase.setAttribute('aria-label', t(85));
    decrease.setAttribute('aria-label', t(86));
  }
  for (const [input, message] of gradeMessages) {
    if (!message.hidden) validateGradeEntry(input);
  }
}
