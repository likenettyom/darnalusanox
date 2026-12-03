function passes(current, threshold) {
  if (current === null || !Number.isFinite(threshold) || threshold < 0 || threshold > 20) return null;
  return current + 1e-9 >= threshold;
}

function renderPassStatus(current) {
  const threshold = num('threshold');
  const pass = passes(current, threshold);
  const status = $('status');
  status.textContent = !Number.isFinite(threshold) ? t(25) : pass === null ? t(12) : t(pass ? 21 : 22);
  status.dataset.state = pass === null ? '' : pass ? 'good' : 'bad';
}

function bindPassStatus() {
  $('threshold').oninput = () => renderPassStatus(weighted(grades));
}
