function renderGradeChart() {
  const chart = $('chart');
  chart.replaceChildren();
  $('export').disabled = !grades.length;
  if (!grades.length) chart.append(node('p', t(12), 'muted empty'));

  for (const grade of grades) {
    const bar = node('div', '', 'bar-row');
    const label = node('div', `${assessmentTitle(grade)} · ${fmt(grade.value)}`);
    const track = node('div', '', 'track');
    const fill = node('div', '', 'fill');
    fill.style.width = `${grade.value * 5}%`;
    track.setAttribute('aria-hidden', 'true');
    track.append(fill);
    bar.append(label, track);
    chart.append(bar);
  }
}

$('export').onclick = () => {
  const quote = value => '"' + String(value).replace(/^\s*[=+@-]/, "'$&").replaceAll('"', '""') + '"';
  const rows = [[t(7), t(8), t(9)], ...grades.map(grade => [assessmentTitle(grade), grade.value, grade.coefficient])];
  const csv = '\uFEFF' + rows.map(row => row.map(quote).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'ufar-grades.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
