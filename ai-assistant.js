(() => {
  const $ = id => document.getElementById(id);
  const langText = (en, hy, ru, fr) => [en, hy, ru, fr][(typeof lang !== 'undefined' ? lang : 1)];
  const safeRead = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key) ?? JSON.stringify(fallback)); return v ?? fallback; } catch { return fallback; } };
  const readData = () => ({
    grades: safeRead('ufar-grades', []), courses: safeRead('ufar-courses-v1', []),
    year: safeRead('ufar-year-one-v1', {}), plans: safeRead('ufar-assessments-v1', {}),
    tasks: safeRead('ufar-study-tasks-v1', [])
  });
  const fmt = n => Number(n).toLocaleString(['en','hy','ru','fr'][(typeof lang !== 'undefined' ? lang : 1)], {maximumFractionDigits:2});
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const average = rows => { const valid=rows.filter(x=>Number.isFinite(Number(x.value)) && Number.isFinite(Number(x.coefficient)) && Number(x.coefficient)>0); const w=valid.reduce((a,x)=>a+Number(x.coefficient),0); return w ? valid.reduce((a,x)=>a+Number(x.value)*Number(x.coefficient),0)/w : null; };
  function analyze() {
    const d=readData(), groups=new Map();
    (Array.isArray(d.grades)?d.grades:[]).forEach(g=>{ if(!g||typeof g.name!=='string')return; const k=g.name; if(!groups.has(k))groups.set(k,[]); groups.get(k).push(g); });
    (Array.isArray(d.courses)?d.courses:[]).forEach(c=>{ if(!c||typeof c.name!=='string')return; if(!groups.has(c.name))groups.set(c.name,[]); groups.get(c.name).push({value:c.value,coefficient:c.coefficient}); });
    const subjects=[...groups].map(([name,rows])=>({name,avg:average(rows),count:rows.length})).filter(x=>x.avg!==null).sort((a,b)=>a.avg-b.avg);
    const pending=(Array.isArray(d.tasks)?d.tasks:[]).filter(x=>x&&!x.done);
    const today=new Date(); today.setHours(0,0,0,0);
    const overdue=pending.filter(x=>x.due && new Date(x.due+'T00:00:00')<today);
    const dueSoon=pending.filter(x=>x.due && (new Date(x.due+'T00:00:00')-today)/86400000>=0 && (new Date(x.due+'T00:00:00')-today)/86400000<=3);
    const planRisks=[];
    Object.entries(d.plans && typeof d.plans==='object'?d.plans:{}).forEach(([row,items])=>{
      if(!Array.isArray(items)||!items.length)return;
      const valid=items.filter(x=>Number.isFinite(Number(x.grade))&&Number.isFinite(Number(x.weight)));
      const weight=valid.reduce((a,x)=>a+Number(x.weight),0), earned=valid.reduce((a,x)=>a+Number(x.grade)*Number(x.weight),0);
      const name=valid.map(x=>x.name).find(Boolean)||langText('Course','Առարկա','Предмет','Matière');
      if(weight>=100){const final=earned/100;if(final<10)planRisks.push({name,kind:'failed',needed:null,final});}
      else {const need=(1000-earned)/(100-weight); if(need>20)planRisks.push({name,kind:'impossible',needed:need}); else if(need>15)planRisks.push({name,kind:'high',needed:need}); else if(need>10)planRisks.push({name,kind:'watch',needed:need});}
    });
    const yearVals=Object.values(d.year||{}).map(Number).filter(x=>Number.isFinite(x)&&x>=0&&x<=20);
    return {d,subjects,pending,overdue,dueSoon,planRisks,yearVals,overall:average(d.grades||[])};
  }
  const translations={
    summary:[
      a=>`I found ${a.subjects.length} subject result group(s), ${a.pending.length} unfinished task(s), and ${a.planRisks.length} course plan warning(s).`,
      a=>`Գտա ${a.subjects.length} առարկայի արդյունք, ${a.pending.length} չավարտված առաջադրանք և ${a.planRisks.length} ռիսկային պլան։`,
      a=>`Найдено групп результатов: ${a.subjects.length}, незавершённых задач: ${a.pending.length}, предупреждений по предметам: ${a.planRisks.length}.`,
      a=>`J’ai trouvé ${a.subjects.length} matière(s), ${a.pending.length} tâche(s) en attente et ${a.planRisks.length} alerte(s).`
    ],
    empty:["Add some grades, course results or tasks first, and I’ll be able to analyze them.","Սկզբում ավելացրու գնահատականներ, առարկաների արդյունքներ կամ առաջադրանքներ, որպեսզի կարողանամ վերլուծել։","Сначала добавьте оценки, результаты предметов или задачи, чтобы я мог провести анализ.","Ajoutez d’abord des notes, des résultats ou des tâches pour que je puisse les analyser."],
    noRisk:["No liquidation warning is visible in the course plans you entered. This is not an official pass confirmation.","Մուտքագրած պլաններում լիկվիդի ակնհայտ վտանգ չեմ տեսնում։ Սա պաշտոնական ամփոփման հաստատում չէ։","В введённых планах явного риска пересдачи не видно. Это не официальное подтверждение зачёта.","Aucun risque évident n’apparaît dans les plans saisis. Ce n’est pas une confirmation officielle de validation."],
    risk:["Highest priority: review these course plans: ","Առաջնահերթ ստուգիր այս առարկաները՝ ","В первую очередь проверьте эти предметы: ","Priorité : vérifiez ces matières : "],
    focus:["Start with the lowest current subject average: ","Սկսիր ամենացածր ընթացիկ միջին ունեցող առարկայից՝ ","Начните с предмета с самым низким текущим средним баллом: ","Commencez par la matière avec la moyenne la plus basse : "],
    noGrades:["I don’t have enough grade data yet. Add your results to get a useful recommendation.","Գնահատականների տվյալները դեռ բավարար չեն։ Ավելացրու արդյունքներդ՝ օգտակար խորհուրդ ստանալու համար։","Пока недостаточно оценок. Добавьте результаты, чтобы получить полезную рекомендацию.","Je n’ai pas encore assez de notes. Ajoutez vos résultats pour obtenir un conseil utile."],
    plan:["Your next 7 days: ","Առաջիկա 7 օրվա պլանը՝ ","План на ближайшие 7 дней: ","Votre plan pour les 7 prochains jours : "],
    overdue:["Overdue tasks: ","Ժամկետանց առաջադրանքներ՝ ","Просроченные задачи: ","Tâches en retard : "],
    due:["Due within 3 days: ","Մոտակա 3 օրում վերջնաժամկետ ունեցողները՝ ","Срок в ближайшие 3 дня: ","À rendre dans les 3 jours : "],
    grades:["Your entered subject results (lowest first): ","Մուտքագրած արդյունքներդ՝ ցածրից բարձր՝ ","Введённые результаты (от низкого к высокому): ","Vos résultats saisis (du plus faible au plus élevé) : "],
    general:["I can help with liquidation risk, which subject to prioritize, grade analysis, and a weekly study plan. Try one of the quick questions above.","Կարող եմ օգնել լիկվիդի ռիսկի, առաջնահերթ առարկայի ընտրության, գնահատականների վերլուծության և շաբաթական պլանի հարցերում։ Փորձիր վերևի հարցերից մեկը։","Я могу помочь с риском пересдачи, выбором приоритетного предмета, анализом оценок и планом на неделю. Попробуйте один из вопросов выше.","Je peux aider à évaluer le risque de rattrapage, choisir une matière prioritaire, analyser les notes et planifier la semaine. Essayez une question ci-dessus."]
  };
  const t=k=>translations[k][(typeof lang !== 'undefined' ? lang : 1)];
  function answer(type) {
    const a=analyze(), l=(typeof lang !== 'undefined' ? lang : 1);
    if(!a.subjects.length&&!a.planRisks.length&&!a.pending.length) return t('empty');
    if(type==='risk') return a.planRisks.length ? t('risk')+a.planRisks.map(x=>`${x.name} (${x.kind==='failed'?'below 10':`need ${fmt(x.needed)}/20`})`).join('; ')+'. '+(l===1?'Ստուգիր առարկայի պաշտոնական կանոնները։':'Check the official course rules.') : t('noRisk');
    if(type==='focus') return a.subjects.length ? t('focus')+`${a.subjects[0].name} (${fmt(a.subjects[0].avg)}/20). `+(l===1?'Հատկացրու լրացուցիչ ժամանակ և հաջորդ գնահատականից հետո նորից ստուգիր։':'Give it extra study time and reassess after the next grade.') : t('noGrades');
    if(type==='grades') return a.subjects.length ? t('grades')+a.subjects.map(x=>`${x.name}: ${fmt(x.avg)}/20`).join(' · ')+'. '+(l===1?'Միջինները հաշվարկված են միայն քո մուտքագրած գնահատականներից։':'Averages use only the grades you entered.') : t('noGrades');
    if(type==='plan') { const bits=[]; if(a.overdue.length)bits.push(t('overdue')+a.overdue.map(x=>x.title).join(', ')); if(a.dueSoon.length)bits.push(t('due')+a.dueSoon.map(x=>x.title).join(', ')); if(a.subjects.length)bits.push(`${l===1?'Ամեն օր 30–45 րոպե տրամադրիր':'Study 30–45 minutes daily'} ${a.subjects[0].name}.`); if(!bits.length)bits.push(l===1?'Ավելացրու առաջադրանքներ և վերջնաժամկետներ, որպեսզի պլանը լինի ավելի ճշգրիտ։':'Add tasks and due dates to make this plan more precise.'); return t('plan')+bits.join(' '); }
    return t('general');
  }
  function addMessage(text, who='assistant') { const box=$('ai-chat'); if(!box)return; const item=document.createElement('div'); item.className='ai-message '+who; item.textContent=text; box.append(item); box.scrollTop=box.scrollHeight; }
  function renderSummary() { const a=analyze(), root=$('ai-summary'); if(!root)return; root.replaceChildren(); const stats=[ [a.subjects.length,langText('Subjects','Առարկաներ','Предметы','Matières')], [a.pending.length,langText('Open tasks','Բաց առաջադրանքներ','Открытые задачи','Tâches ouvertes')], [a.planRisks.length,langText('Plan alerts','Ռիսկի ազդակներ','Риски','Alertes')]]; stats.forEach(([n,label])=>{const box=document.createElement('div');box.className='ai-stat';const strong=document.createElement('strong');strong.textContent=n;const small=document.createElement('small');small.textContent=label;box.append(strong,small);root.append(box);}); $('ai-subtitle').textContent=langText('Personal recommendations from your saved grades and tasks','Քո պահպանված գնահատականների և առաջադրանքների հիման վրա անհատական խորհուրդներ','Персональные советы на основе сохранённых оценок и задач','Conseils personnalisés à partir de vos notes et tâches enregistrées'); }
  function submit(type, text) { const q=text||({risk:langText('Do I have liquidation risk?','Լիկվիդի ռիսկ ունե՞մ','Есть ли риск пересдачи?','Ai-je un risque de rattrapage ?'),focus:langText('Which subject should I focus on?','Ո՞ր առարկայի վրա կենտրոնանամ','На каком предмете сосредоточиться?','Sur quelle matière me concentrer ?'),plan:langText('Make my study plan','Կազմիր իմ ուսումնական պլանը','Составь учебный план','Fais mon planning'),grades:langText('Analyze my grades','Վերլուծիր գնահատականներս','Проанализируй мои оценки','Analyse mes notes')}[type]||''); if(q)addMessage(q,'user'); addMessage(answer(type||detect(q))); }
  function detect(q) { const s=q.toLowerCase(); if(/ликвид|լիկվիդ|пересдач|rattrapage|risk|ռիսկ/.test(s))return'risk'; if(/какой предмет|ինչ առարկ|կենտրոնանամ|focus|priorit|предмет/.test(s))return'focus'; if(/план|շաբաթ|օրերի|week|plan|planning/.test(s))return'plan'; if(/оцен|գնահատ|grade|note|moyenne/.test(s))return'grades'; return'general'; }
  $('ai-form')?.addEventListener('submit',e=>{e.preventDefault();const input=$('ai-question'),q=input.value.trim();if(!q)return;submit(detect(q),q);input.value='';});
  document.querySelectorAll('[data-ai-prompt]').forEach(b=>b.addEventListener('click',()=>submit(b.dataset.aiPrompt)));
  if (typeof window !== 'undefined') window.refreshAIAssistant=renderSummary;
  renderSummary();
  addMessage(langText('Hello! I’m your UFAR study assistant. Ask me about your grades, liquidation risk or study plan.','Բարև։ Ես քո UFAR ուսումնական օգնականն եմ։ Հարցրու գնահատականներիդ, լիկվիդի ռիսկի կամ ուսումնական պլանի մասին։','Здравствуйте! Я ваш учебный помощник UFAR. Спросите об оценках, риске пересдачи или плане учёбы.','Bonjour ! Je suis votre assistant d’études UFAR. Posez vos questions sur les notes, le risque de rattrapage ou le planning.'));
})();
