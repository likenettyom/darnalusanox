const locales = ['en', 'hy', 'ru', 'fr'];
const $ = id => document.getElementById(id);

function pref(key, fallback) {
  try { return localStorage.getItem(key) || fallback; }
  catch { return fallback; }
}

function set(key, value) {
  try { localStorage.setItem(key, value); }
  catch { /* The calculator also works without persistent storage. */ }
}

let lang = Number(pref('ufar-lang', '1'));
if (!locales[lang]) lang = 1;
const t = key => strings[key][lang];

function num(id) {
  const input = $(id);
  return input.validity.valid && input.value.trim() !== '' ? Number(input.value) : NaN;
}

function fmt(value, digits = 2) {
  if (value === null) return '—';
  return value.toLocaleString(locales[lang], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function node(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function button(text, action) {
  const element = node('button', text, 'secondary');
  element.type = 'button';
  element.onclick = action;
  return element;
}

function updateTheme() {
  const theme = $('theme');
  theme.setAttribute('aria-label', t(48));
  theme.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
}

