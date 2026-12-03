(() => {
  const TASK_KEY = 'ufar-study-tasks-v1';
  const $ = id => document.getElementById(id);
  const tr = (hy, en, ru, fr) => [en, hy, ru, fr][lang];
  const readTasks = () => { try { const v = JSON.parse(localStorage.getItem(TASK_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  const saveTasks = tasks => { try { localStorage.setItem(TASK_KEY, JSON.stringify(tasks)); } catch {} };
  const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function renderTasks() {
    const root = $('study-task-list'); if (!root) return;
    const tasks = readTasks().sort((a,b) => Number(a.done)-Number(b.done) || (a.due || '9999').localeCompare(b.due || '9999'));
    root.replaceChildren();
    if (!tasks.length) { root.textContent = tr('Առաջադրանքներ դեռ չկան։','No tasks yet.','Задач пока нет.','Aucune tâche pour le moment.'); return; }
    tasks.forEach(task => {
      const row = document.createElement('article'); row.className = 'study-task' + (task.done ? ' is-done' : '');
      const info = document.createElement('div'); info.className = 'study-task-info';
      const title = document.createElement('strong'); title.textContent = task.title;
      const meta = document.createElement('small'); meta.textContent = [task.course, task.due].filter(Boolean).join(' · ');
      info.append(title, meta);
      const actions = document.createElement('div'); actions.className = 'actions';
      const toggle = document.createElement('button'); toggle.type='button'; toggle.className='secondary'; toggle.textContent = task.done ? tr('Չեղարկել','Undo','Отменить','Annuler') : tr('Կատարել','Done','Готово','Terminé');
      toggle.onclick = () => { saveTasks(readTasks().map(x => x.id === task.id ? {...x, done: !x.done} : x)); renderTasks(); };
      const del = document.createElement('button'); del.type='button'; del.className='secondary'; del.textContent = tr('Ջնջել','Delete','Удалить','Supprimer');
      del.onclick = () => { saveTasks(readTasks().filter(x => x.id !== task.id)); renderTasks(); };
      actions.append(toggle, del); row.append(info, actions); root.append(row);
    });
    const pending = tasks.filter(x=>!x.done).length;
    $('study-task-summary').textContent = tr(`Մնացել է ${pending} առաջադրանք`,` ${pending} task(s) remaining`, `Осталось задач: ${pending}`, `${pending} tâche(s) restante(s)`);
    if (typeof window !== 'undefined') window.refreshAIAssistant?.();
  }
  $('study-task-form')?.addEventListener('submit', event => {
    event.preventDefault(); const title=$('study-task-title').value.trim(); if(!title) return;
    const tasks=readTasks(); tasks.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2),title,course:$('study-task-course').value.trim(),due:$('study-task-due').value,done:false});
    saveTasks(tasks); $('study-task-form').reset(); renderTasks();
  });
  $('attendance-calc')?.addEventListener('click', () => {
    const abs=Number($('absence-count').value), max=Number($('absence-limit').value), out=$('attendance-result');
    if(!Number.isFinite(abs)||!Number.isFinite(max)||abs<0||max<0||abs>max){out.textContent=tr('Մուտքագրիր ճիշտ թվեր։','Enter valid numbers.','Введите корректные числа.','Saisissez des nombres valides.');return;}
    const left=max-abs;
    out.textContent=left===0?tr('Սահմանաչափը լրացել է։','You have reached the limit.','Лимит достигнут.','La limite est atteinte.'):
      tr(`Կարող ես բացակայել ևս ${left} անգամ։`,`You can miss ${left} more class(es).`,`Можно пропустить ещё ${left} занятие(й).`,`Vous pouvez encore manquer ${left} cours.`);
  });
  const KEYS=['ufar-grades','ufar-courses-v1','ufar-year-one-v1','ufar-assessments-v1',TASK_KEY];
  $('backup-export')?.addEventListener('click',()=>{
    const data={app:'UFAR Student Toolkit',version:1,createdAt:new Date().toISOString(),data:{}};
    KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data.data[k]=v;});
    const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='ufar-student-backup.json';a.click();URL.revokeObjectURL(url);
  });
  $('backup-import')?.addEventListener('change', async event=>{
    const file=event.target.files?.[0]; if(!file)return;
    try {
      const data=JSON.parse(await file.text()); if(data.app!=='UFAR Student Toolkit'||!data.data||typeof data.data!=='object')throw new Error('invalid');
      if(!confirm(tr('Վերականգնե՞լ պահուստային տվյալները։ Նույն բաժինների տվյալները կփոխարինվեն։','Restore this backup? Matching data sections will be replaced.','Восстановить резервную копию? Данные совпадающих разделов будут заменены.','Restaurer cette sauvegarde ? Les sections correspondantes seront remplacées.')))return;
      KEYS.forEach(k=>{if(typeof data.data[k]==='string')localStorage.setItem(k,data.data[k]);});
      alert(tr('Տվյալները վերականգնվեցին։ Էջը կթարմացվի։','Backup restored. The page will reload.','Резервная копия восстановлена. Страница перезагрузится.','Sauvegarde restaurée. La page va se recharger.')); location.reload();
    } catch { alert(tr('Ֆայլը վավեր UFAR պահուստային պատճեն չէ։','This is not a valid UFAR backup file.','Это недействительный файл резервной копии UFAR.','Ce fichier de sauvegarde UFAR est invalide.')); }
    event.target.value='';
  });
  if (typeof window !== 'undefined') window.renderStudentTools=renderTasks;
  renderTasks();
})();
