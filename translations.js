const strings = {"0": ["Student toolkit", "Ուսանողի գործիքներ", "Инструменты студента", "Outils étudiants"], "1": ["Grade calculator", "Գնահատականների հաշվիչ", "Калькулятор оценок", "Calculateur de notes"], "2": ["Know your grades. Plan your success.", "Իմացիր արդյունքներդ, պլանավորիր հաջողությունդ։", "Узнай свои оценки. Планируй успех.", "Comprenez vos notes. Planifiez votre réussite."], "3": ["Simple average", "Սովորական միջին", "Средний балл", "Moyenne simple"], "4": ["Weighted average", "Կշռված միջին", "Взвешенный балл", "Moyenne pondérée"], "5": ["Assessments", "Գնահատականներ", "Оценки", "Évaluations"], "6": ["Add assessment", "Ավելացնել գնահատական", "Добавить оценку", "Ajouter une note"], "7": ["Subject", "Առարկա", "Предмет", "Matière"], "8": ["Grade / 20", "Գնահատական / 20", "Оценка / 20", "Note / 20"], "9": ["Coefficient", "Գործակից", "Коэффициент", "Coefficient"], "10": ["Add grade", "Ավելացնել", "Добавить", "Ajouter"], "11": ["Your grades", "Քո գնահատականները", "Ваши оценки", "Vos notes"], "12": ["No grades yet", "Դեռ գնահատականներ չկան", "Пока нет оценок", "Aucune note"], "13": ["Edit", "Խմբագրել", "Изменить", "Modifier"], "14": ["Delete", "Հեռացնել", "Удалить", "Supprimer"], "15": ["Final exam planner", "Վերջնական քննության հաշվիչ", "Планирование экзамена", "Préparation de l’examen final"], "16": ["Exam weight (%)", "Քննության կշիռ (%)", "Вес экзамена (%)", "Poids de l’examen (%)"], "17": ["Target grade", "Նպատակային գնահատական", "Целевая оценка", "Note visée"], "18": ["Required exam grade", "Անհրաժեշտ գնահատական", "Необходимая оценка", "Note nécessaire"], "19": ["Pass threshold", "Անցողիկ շեմ", "Проходной балл", "Seuil de réussite"], "20": ["Current status", "Ընթացիկ արդյունք", "Текущий результат", "Résultat actuel"], "21": ["Passing", "Շեմը հաղթահարված է", "Порог достигнут", "Seuil atteint"], "22": ["Below threshold", "Շեմից ցածր", "Ниже порога", "Sous le seuil"], "23": ["Unreachable target", "Անհասանելի նպատակ", "Цель недостижима", "Objectif inaccessible"], "24": ["Target secured even with zero", "Նպատակը հասանելի է նույնիսկ 0-ով", "Цель достигнута даже при нуле", "Objectif assuré même avec zéro"], "25": ["Enter valid values", "Մուտքագրիր ճիշտ արժեքներ", "Введите допустимые значения", "Saisissez des valeurs valides"], "26": ["Grade overview", "Գնահատականների պատկեր", "Обзор оценок", "Aperçu des notes"], "27": ["Save changes", "Պահպանել փոփոխությունները", "Сохранить изменения", "Enregistrer"], "28": ["Cancel", "Չեղարկել", "Отмена", "Annuler"], "29": ["Export CSV", "Արտահանել CSV", "Экспорт CSV", "Exporter CSV"], "30": ["Independent student project · Results are estimates.", "Անկախ ուսանողական նախագիծ․ արդյունքները գնահատողական են։", "Независимый студенческий проект · результаты предварительные.", "Projet étudiant indépendant · résultats indicatifs."], "31": ["Theme", "Թեմա", "Тема", "Thème"], "32": ["Language", "Լեզու", "Язык", "Langue"], "33": ["Final project 2026", "Ավարտական նախագիծ 2026", "Итоговый проект 2026", "Projet final 2026"], "34": ["Data stays in this browser.", "Տվյալները պահվում են այս բրաուզերում։", "Данные хранятся в браузере.", "Les données restent dans ce navigateur."]};

Object.assign(strings, {"2": ["Track your grades and see what you need on the final exam.", "Հետևիր գնահատականներիդ ու հաշվիր, թե որքան է պետք վերջնական քննությունից։", "Следите за оценками и рассчитайте, какой балл нужен на экзамене.", "Suivez vos notes et calculez la note à obtenir à l’examen."], "35": ["Goal", "Նպատակ", "Цель", "Objectif"], "36": ["Aim for 20/20", "Նպատակ դնել 20/20", "Цель 20/20", "Viser 20/20"], "37": ["Best possible final grade", "Առավելագույն հնարավոր վերջնական գնահատական", "Максимальный итоговый балл", "Meilleure note finale possible"], "38": ["Credit-weighted GPA", "Կրեդիտներով կշռված ՄՈԳ", "Средний балл по кредитам", "Moyenne pondérée par crédits"], "40": ["Year or semester (optional)", "Կուրս կամ կիսամյակ (ըստ ցանկության)", "Курс или семестр (необязательно)", "Année ou semestre (facultatif)"], "41": ["Credits", "Կրեդիտներ", "Кредиты", "Crédits"], "42": ["Add course", "Ավելացնել առարկա", "Добавить предмет", "Ajouter une matière"], "43": ["All periods", "Բոլոր ժամանակահատվածները", "Все периоды", "Toutes les périodes"], "44": ["Show results for", "Ցույց տալ արդյունքները ըստ", "Показать результаты за", "Afficher les résultats pour"], "45": ["No courses to show", "Ցուցադրվող առարկաներ չկան", "Нет предметов для показа", "Aucune matière à afficher"], "46": ["Estimated average", "Հաշվարկային միջին", "Расчётный средний балл", "Moyenne estimée"], "47": ["Uses the weighted average of the grades you entered.", "Հիմք է ընդունվում մուտքագրած գնահատականների կշռված միջինը։", "Используется взвешенный средний балл введённых оценок.", "Utilise la moyenne pondérée des notes saisies."], "48": ["Theme: dark", "Թեմա՝ մուգ", "Тема: тёмная", "Thème sombre"], "49": ["Academic-year GPA", "Կուրսային ՄՈԳ", "Средний балл за курс", "Moyenne annuelle"], "50": ["Block pass mark: 10/20", "Բլոկի շեմը՝ 10/20", "Порог блока: 10/20", "Seuil du bloc : 10/20"], "51": ["Annual average", "Տարեկան ՄՈԳ", "Средний балл за год", "Moyenne annuelle"], "52": ["Block", "Բլոկ", "Блок", "Bloc"], "53": ["Semester average", "Կիսամյակային ՄՈԳ", "Средний балл за семестр", "Moyenne semestrielle"], "54": ["Passed", "Ամփոփել է", "Зачтён", "Validé"], "55": ["Below 10 · Resit", "Չի ամփոփել · Լիկվիդ", "Ниже 10 · Пересдача", "Sous 10 · Rattrapage"], "56": ["Grades pending", "Գնահատականները լրացված չեն", "Ожидаются оценки", "Notes à compléter"], "57": ["Grade dashboard", "Գնահատականների վահանակ", "Панель оценок", "Tableau des notes"], "58": ["Source: supplied Year 1 workbook. A1 and A2 each have 30 ECTS.", "Տվյալները՝ ուղարկած առաջին կուրսի աղյուսակից։ A1 և A2 կիսամյակները 30-ական ECTS են։", "Источник: предоставленная таблица 1-го курса. В A1 и A2 по 30 ECTS.", "Source : tableau fourni pour la 1re année. A1 et A2 comptent chacun 30 ECTS."], "59": ["Minimum to pass", "Ամփոփելու համար նվազագույնը", "Минимум для зачёта", "Minimum pour valider"], "83": ["Target per remaining course", "Թիրախ՝ մնացածից յուրաքանչյուրը", "Цель по каждому оставшемуся предмету", "Objectif par matière restante"], "85": ["Increase by 0.5", "Ավելացնել 0,5-ով", "Прибавить 0,5", "Augmenter de 0,5"], "86": ["Decrease by 0.5", "Պակասեցնել 0,5-ով", "Убавить 0,5", "Diminuer de 0,5"], "87": ["Enter a whole or half-point grade from 0 to 20.", "Գրիր 0–20 ամբողջ կամ կես միավորով։", "Введите целую оценку или оценку с половиной от 0 до 20.", "Saisissez une note entière ou au demi-point de 0 à 20."], "88": ["Try", "Փորձիր՝", "Попробуйте", "Essayez"], "89": ["Previous entry", "Նախկին գրառում", "Прежняя запись", "Ancienne saisie"], "92": ["Use a whole or half number within the allowed range.", "Գրիր միջակայքի ամբողջ կամ կես թիվ։", "Введите целое число или число с половиной в допустимом диапазоне.", "Saisissez un nombre entier ou au demi-point dans l’intervalle."], "60": ["Grades and GPA", "Գնահատականներ և ՄՈԳ", "Оценки и средний балл", "Notes et moyennes"], "61": ["Choose a semester and a course, then enter each assessment and its share of the final grade.", "Ընտրիր կիսամյակն ու առարկան, ապա ավելացրու գնահատականը և նշիր, թե վերջնականի քանի տոկոսն է այն կազմում։", "Выберите семестр и предмет, затем добавьте оценку и её долю в итоговой оценке.", "Choisissez un semestre et une matière, puis ajoutez la note et sa part dans la note finale."], "62": ["Semester", "Կիսամյակ", "Семестр", "Semestre"], "63": ["Weight", "Կշիռ", "Вес", "Poids"], "64": ["Points earned", "Հավաքած միավորներ", "Набранные баллы", "Points acquis"], "65": ["Weight entered", "Լրացված կշիռ", "Учтённый вес", "Part renseignée"], "66": ["Remaining weight", "Մնացած կշիռ", "Оставшийся вес", "Part restante"], "67": ["Name (optional)", "Անուն (ըստ ցանկության)", "Название (необязательно)", "Nom (facultatif)"], "68": ["Total weight can’t exceed 100%.", "Գնահատականների ընդհանուր կշիռը չի կարող անցնել 100%-ը։", "Общий вес не может превышать 100%.", "Le poids total ne peut pas dépasser 100 %."], "69": ["Save final grade to GPA", "Վերջնականը կիրառել ՄՈԳ-ում", "Сохранить итоговую оценку", "Reporter la note finale dans la moyenne"], "70": ["Final grade saved to GPA", "Վերջնական գնահատականը կիրառվել է ՄՈԳ-ում։", "Итоговая оценка учтена в среднем балле.", "Note finale reportée dans la moyenne."], "71": ["Other grade tools", "Գնահատականների այլ գործիքներ", "Другие инструменты", "Autres outils"], "72": ["Choose a course", "Ընտրիր առարկան", "Выберите предмет", "Choisissez une matière"], "73": ["Select a weight", "Ընտրիր տոկոսը", "Выберите вес", "Choisissez le poids"], "74": ["Assessment", "Աշխատանք", "Работа", "Évaluation"], "75": ["Final exam grade", "Վերջնական քննության գնահատական", "Оценка за итоговый экзамен", "Note à l’examen final"], "76": ["Add final exam", "Ավելացնել քննությունը", "Добавить экзамен", "Ajouter l’examen"], "77": ["Final exam uses the remaining weight.", "Քննության գնահատականը հաշվարկվում է մնացած տոկոսով։", "Экзамен учитывается с оставшимся весом.", "L’examen utilise la part restante."], "78": ["Final grade", "Վերջնական գնահատական", "Итоговая оценка", "Note finale"], "79": ["Saved in GPA", "ՄՈԳ-ում գրանցված", "Учтено в среднем балле", "Enregistrée dans la moyenne"], "80": ["Save this new final grade in place of the grade already in GPA?", "Փոխարինե՞լ ՄՈԳ-ում գրանցված գնահատականը նորով։", "Заменить сохранённую итоговую оценку?", "Remplacer la note finale déjà enregistrée ?"], "81": ["Choose semester", "Ընտրիր կիսամյակը", "Выберите семестр", "Choisir le semestre"], "82": ["Year 1 · A1 & A2", "Առաջին կուրս · A1 և A2", "1-й курс · A1 и A2", "1re année · A1 et A2"]});

Object.assign(strings, {
  "93": ["Skip to content", "Անցնել բովանդակությանը", "Перейти к содержимому", "Aller au contenu"],
  "95": ["Quick navigation", "Արագ նավիգացիա", "Быстрая навигация", "Navigation rapide"],
  "96": ["Go to the grade calculator", "Անցնել գնահատականների հաշվիչին", "Перейти к калькулятору оценок", "Aller au calculateur de notes"]
});


Object.assign(strings, {
  "97": ["Academic year", "Կուրս", "Курс", "Année d’études"],
  "98": ["Year 1", "1-ին կուրս", "1-й курс", "1re année"],
  "99": ["Year 2", "2-րդ կուրս", "2-й курс", "2e année"],
  "100": ["Year 3", "3-րդ կուրս", "3-й курс", "3e année"],
  "101": ["Year 4", "4-րդ կուրս", "4-й курс", "4e année"],
  "102": ["Year 5", "5-րդ կուրս", "5-й курс", "5e année"],
  "103": ["Year 6", "6-րդ կուրս", "6-й курс", "6e année"],
  "104": ["For years 2–6, add the subjects and ECTS credits from your own study plan. The app does not assume or invent course lists. Only grades you enter are included in the estimate.", "2–6-րդ կուրսերի համար ավելացրու քո ուսումնական պլանի առարկաներն ու ECTS կրեդիտները։ Հավելվածը չի հորինում առարկաների ցանկեր․ հաշվարկում ներառվում են միայն քո լրացրած գնահատականները։", "Для 2–6-го курсов добавьте предметы и кредиты ECTS из своего учебного плана. Приложение не придумывает список предметов; в расчёт входят только введённые оценки.", "Pour les années 2 à 6, ajoutez les matières et crédits ECTS de votre programme. L’application n’invente pas de liste de cours ; seules les notes saisies sont prises en compte."],
  "105": ["Semester 1 average", "1-ին կիսամյակի ՄՈԳ", "Средний балл за 1-й семестр", "Moyenne du semestre 1"],
  "106": ["Semester 2 average", "2-րդ կիսամյակի ՄՈԳ", "Средний балл за 2-րդ семестр", "Moyenne du semestre 2"],
  "107": ["Semester 1", "1-ին կիսամյակ", "1-й семестр", "Semestre 1"],
  "108": ["Semester 2", "2-րդ կիսամյակ", "2-й семестр", "Semestre 2"],
  "110": ["Courses entered for this year", "Այս կուրսի ավելացված առարկաները", "Добавленные предметы этого курса", "Matières ajoutées pour cette année"],
  "111": ["The averages are weighted by ECTS credits and use only the courses entered above.", "Միջինները հաշվարկվում են ECTS կրեդիտներով կշռված՝ հաշվի առնելով միայն վերևում ավելացված առարկաները։", "Средние значения взвешены по кредитам ECTS и учитывают только добавленные выше предметы.", "Les moyennes sont pondérées par les crédits ECTS et ne tiennent compte que des matières ajoutées ci-dessus."],
  "112": ["Enter a subject, semester, grade from 0 to 20, and ECTS credits.", "Լրացրու առարկան, կիսամյակը, 0–20 գնահատականը և ECTS կրեդիտները։", "Укажите предмет, семестр, оценку от 0 до 20 и кредиты ECTS.", "Saisissez la matière, le semestre, une note de 0 à 20 et les crédits ECTS."],
  "113": ["No courses have been added for this year yet.", "Այս կուրսի համար դեռ առարկաներ չկան։", "Для этого курса пока не добавлены предметы.", "Aucune matière n’a encore été ajoutée pour cette année."],
  "114": ["Save course", "Պահպանել առարկան", "Сохранить предмет", "Enregistrer la matière"]
});

Object.assign(strings, {
  "115": ["Six-year gradebook", "Վեց կուրսի գնահատականների մատյան", "Журнал оценок на шесть курсов", "Carnet de notes sur six années"],
  "116": ["Choose a year, add one or more blocks (semesters or modules), then add subjects to each block.", "Ընտրիր կուրսը, ավելացրու մեկ կամ մի քանի բլոկ (կիսամյակ կամ մոդուլ), ապա յուրաքանչյուր բլոկում ավելացրու առարկաներ։", "Выберите курс, добавьте один или несколько блоков (семестров или модулей), а затем предметы в каждый блок.", "Choisissez une année, ajoutez un ou plusieurs blocs (semestres ou modules), puis des matières dans chaque bloc."],
  "117": ["Overall weighted average", "Ընդհանուր կշռված միջին", "Общий взвешенный средний результат", "Moyenne pondérée générale"],
  "118": ["You can create or delete blocks at any time. Each block has its own weighted average.", "Կարող ես ցանկացած պահի ստեղծել կամ ջնջել բլոկներ։ Յուրաքանչյուր բլոկ ունի իր կշռված միջինը։", "Вы можете в любой момент создавать и удалять блоки. У каждого блока есть собственный взвешенный средний результат.", "Vous pouvez créer ou supprimer des blocs à tout moment. Chaque bloc possède sa propre moyenne pondérée."],
  "119": ["Year weighted average", "Կուրսի կշռված միջին", "Взвешенный средний результат за курс", "Moyenne pondérée de l’année"],
  "120": ["+ Add block", "+ Ավելացնել բլոկ", "+ Добавить блок", "+ Ajouter un bloc"],
  "121": ["A subject is included when its name, credits (1–10), and exam result (0–100%) are valid. Results update automatically and are saved in this browser.", "Առարկան հաշվարկվում է, երբ անվանումը, կրեդիտները (1–10) և քննության արդյունքը (0–100%) ճիշտ են լրացված։ Արդյունքները թարմացվում են ինքնաբերաբար և պահպանվում այս բրաուզերում։", "Предмет учитывается, если правильно указаны название, кредиты (1–10) и результат экзамена (0–100%). Результаты обновляются автоматически и сохраняются в этом браузере.", "Une matière est prise en compte lorsque son nom, ses crédits (1–10) et son résultat d’examen (0–100 %) sont valides. Les résultats sont mis à jour automatiquement et enregistrés dans ce navigateur."],
  "122": ["Subject name", "Առարկայի անվանում", "Название предмета", "Nom de la matière"],
  "123": ["Exam result (%)", "Քննության արդյունք (%)", "Результат экзамена (%)", "Résultat d’examen (%)"],
  "124": ["Complete all fields. Credits must be a whole number from 1 to 10 and the exam result must be from 0 to 100%.", "Լրացրու բոլոր դաշտերը։ Կրեդիտները պետք է լինեն 1–10 ամբողջ թիվ, իսկ քննության արդյունքը՝ 0–100%։", "Заполните все поля. Количество кредитов должно быть целым числом от 1 до 10, результат экзамена — от 0 до 100%.", "Remplissez tous les champs. Les crédits doivent être un nombre entier de 1 à 10 et le résultat d’examen doit être compris entre 0 et 100 %."],
  "125": ["Block / semester / module", "Բլոկ / կիսամյակ / մոդուլ", "Блок / семестр / модуль", "Bloc / semestre / module"],
  "126": ["Delete block", "Ջնջել բլոկը", "Удалить блок", "Supprimer le bloc"],
  "127": ["Block weighted average", "Բլոկի կշռված միջին", "Взвешенный средний результат блока", "Moyenne pondérée du bloc"],
  "128": ["+ Add subject", "+ Ավելացնել առարկա", "+ Добавить предмет", "+ Ajouter une matière"],
  "129": ["No subjects yet. Add a subject to calculate this block.", "Առարկաներ դեռ չկան։ Բլոկի միջինը հաշվարկելու համար ավելացրու առարկա։", "Пока нет предметов. Добавьте предмет, чтобы рассчитать результат блока.", "Aucune matière pour le moment. Ajoutez une matière pour calculer la moyenne du bloc."],
  "130": ["Incomplete or invalid subjects are not included in averages.", "Թերի կամ սխալ լրացված առարկաները միջինների հաշվարկում չեն ներառվում։", "Незаполненные или некорректные предметы не включаются в расчёт среднего.", "Les matières incomplètes ou invalides ne sont pas prises en compte dans les moyennes."]
});


Object.assign(strings, {
  "131": ["Faculty / programme", "Ֆակուլտետ / կրթական ծրագիր", "Факультет / программа", "Faculté / programme"],
  "132": ["Choose a subject from the list", "Ընտրիր առարկան ցանկից", "Выберите предмет из списка", "Choisir une matière dans la liste"],
  "133": ["No catalogue for this block yet — enter the subject manually", "Այս բլոկի ցանկը դեռ չկա․ առարկան լրացրու ձեռքով", "Для этого блока пока нет списка — введите предмет вручную", "Aucun catalogue pour ce bloc — saisissez la matière manuellement"],
  "134": ["Subject catalogue (choosing a subject fills in its ECTS credits)", "Առարկաների ցանկ (ընտրելիս ECTS կրեդիտները լրացվում են ինքնաշխատ)", "Каталог предметов (при выборе автоматически заполняются ECTS-кредиты)", "Catalogue des matières (les crédits ECTS se remplissent automatiquement)"],
  "135": ["Choose a block / semester / module", "Ընտրիր բլոկը / կիսամյակը / մոդուլը", "Выберите блок / семестр / модуль", "Choisir un bloc / semestre / module"],
  "136": ["", "", "", ""],
  "137": ["Passed · 10/20 or higher", "Անցողիկ է · 10/20 կամ ավելի", "Зачтено · 10/20 или выше", "Validé · 10/20 ou plus"],
  "138": ["Below passing mark · under 10/20", "Չի հաղթահարել շեմը · 10/20-ից ցածր", "Ниже проходного балла · меньше 10/20", "Sous le seuil · moins de 10/20"],
  "139": ["Passing threshold: 10/20, equivalent to 50.00% on this 0–100% scale.", "Անցողիկ շեմը՝ 10/20, որը 0–100% սանդղակով համարժեք է 50.00%-ի։", "Проходной порог: 10/20, что соответствует 50,00% по шкале 0–100%.", "Seuil de réussite : 10/20, soit 50,00 % sur l’échelle 0–100 %."],
  "140": ["No valid result yet", "Վավեր արդյունք դեռ չկա", "Пока нет корректного результата", "Aucun résultat valide pour le moment"],
  "141": ["The preloaded subjects and ECTS follow the published 2026–2027 study plans.", "Նախապես լրացված առարկաներն ու ECTS կրեդիտները վերցված են 2026–2027 թթ. հրապարակված ուսումնական պլաններից։", "Предметы и кредиты ECTS взяты из опубликованных учебных планов на 2026–2027 год.", "Les matières et les crédits ECTS préremplis proviennent des plans d’études publiés pour 2026–2027."],
  "142": ["The 40% / 60% weights are examples. Use the weights in your course syllabus.", "40% / 60% կշիռներն օրինակ են։ Օգտագործիր առարկայի սիլաբուսում նշված կշիռները։", "Веса 40% / 60% приведены для примера. Используйте веса из программы предмета.", "Les pondérations 40 % / 60 % sont des exemples. Utilisez celles de votre syllabus."]
});

Object.assign(strings, {
  "143": ["For elective groups, add only the subject(s) actually assigned to you in your personal study plan — not every alternative shown.", "Կամընտրական խմբերից ավելացրու միայն քո անհատական ուսումնական պլանով իրականում ընտրված առարկան(երը), ոչ թե ցանկի բոլոր տարբերակները։", "В блоках по выбору добавляйте только те предметы, которые действительно назначены вам индивидуальным учебным планом, а не все варианты списка.", "Pour les options, ajoutez uniquement la ou les matières réellement prévues dans votre programme individuel, et non toutes les alternatives proposées."]
});

Object.assign(strings, {
  "144": ["Home", "Գլխավոր", "Главная", "Accueil"],
  "145": ["Gradebook", "Գնահատականներ", "Оценки", "Notes"],
  "146": ["Exam planner", "Քննության պլանավորում", "Планирование экзамена", "Planificateur d’examen"],
  "147": ["Tools", "Գործիքներ", "Инструменты", "Outils"],
  "149": ["Grades, averages and goals", "Գնահատականներ, միջիններ և նպատակներ", "Оценки, средние баллы и цели", "Notes, moyennes et objectifs"],
  "150": ["YOUR OVERVIEW", "ՔՈ ԱՄՓՈՓ ՊԱՏԿԵՐԸ", "ВАШ ОБЗОР", "VOTRE APERÇU"],
  "151": ["Progress dashboard", "Առաջընթացի վահանակ", "Панель прогресса", "Tableau de progression"],
  "152": ["Updates as you enter your subjects and results.", "Թարմացվում է, երբ լրացնում ես առարկաներդ։", "Обновляется по мере ввода предметов и результатов.", "Se met à jour lorsque vous saisissez vos matières et résultats."],
  "153": ["Overall credit-weighted average", "Ընդհանուր կշռված միջին", "Общий средний балл по кредитам", "Moyenne générale pondérée par crédits"],
  "154": ["Subjects entered", "Լրացված առարկաներ", "Добавленные предметы", "Matières saisies"],
  "155": ["valid entries", "վավեր գրառում", "верных записей", "entrées valides"],
  "156": ["Subjects passed", "Անցողիկ առարկաներ", "Зачтённые предметы", "Matières validées"],
  "157": ["10/20 or compensated", "10/20 կամ կոմպենսացված", "10/20 или компенсировано", "10/20 ou compensée"],
  "158": ["GET STARTED", "ՍԿՍԻՐ ԱՅՍՏԵՂԻՑ", "НАЧНИТЕ ЗДЕСЬ", "COMMENCEZ ICI"],
  "159": ["Choose what you want to do", "Ընտրիր ինչ ես ուզում անել", "Выберите действие", "Choisissez une action"],
  "160": ["Years, blocks, subjects and GPA", "Կուրսեր, բլոկներ, առարկաներ և ՄՈԳ", "Курсы, блоки, предметы и средний балл", "Années, blocs, matières et moyenne"],
  "161": ["Calculate the score needed on the final", "Հաշվիր, թե ինչ միավոր է պետք եզրափակչից", "Рассчитайте необходимый балл на экзамене", "Calculez la note nécessaire à l’examen final"],
  "162": ["Averages, credits and charts", "Միջիններ, կրեդիտներ և գրաֆիկներ", "Средние баллы, кредиты и графики", "Moyennes, crédits et graphiques"],
  "163": ["Course results", "Կուրսերի գնահատականներ", "Результаты по курсам", "Résultats par année"],
  "164": ["Manage your subjects and see which ones have passed.", "Կառավարիր առարկաներդ և հետևիր՝ որ առարկաներն են փակված։", "Управляйте предметами и отслеживайте зачтённые дисциплины.", "Gérez vos matières et suivez celles qui sont validées."],
  "165": ["PASS MARK", "ԱՆՑՈՂԻԿ ՇԵՄ", "ПРОХОДНОЙ ПОРОГ", "SEUIL DE RÉUSSITE"],
  "166": ["Final exam score planner", "Քննությունից անհրաժեշտ միավոր", "Расчёт балла на итоговом экзамене", "Calcul de la note à l’examen final"],
  "167": ["Open gradebook", "Բացել գնահատականները", "Открыть оценки", "Ouvrir les notes"],
  "168": ["Calculate exam score", "Հաշվել քննության միավորը", "Рассчитать балл экзамена", "Calculer la note d’examen"],
  "169": ["Use focused tools without crowding your main dashboard.", "Օգտագործիր առանձին գործիքները՝ առանց հիմնական վահանակը ծանրաբեռնելու։", "Используйте отдельные инструменты, не перегружая главную панель.", "Utilisez les outils séparément, sans surcharger le tableau de bord."],
  "170": ["Calculate what you need on the final exam", "Հաշվել՝ քննությունից քանի՞ միավոր է պետք", "Рассчитать необходимый балл на экзамене", "Calculer la note nécessaire à l’examen final"],
  "171": ["Current coursework grade /20", "Ընթացիկ միավոր՝ մինչև քննությունը /20", "Текущий балл до экзамена /20", "Note actuelle avant l’examen /20"],
  "172": ["Final exam weight (%)", "Եզրափակիչ քննության կշիռը (%)", "Вес итогового экзамена (%)", "Pondération de l’examen final (%)"],
  "173": ["Enter the current grade and final exam weight to calculate the score needed for 10/20.", "Մուտքագրիր ընթացիկ միավորն ու քննության կշիռը՝ 10/20 ստանալու համար անհրաժեշտ գնահատականը հաշվելու նպատակով։", "Введите текущий балл и вес экзамена, чтобы узнать, сколько нужно для 10/20.", "Saisissez la note actuelle et le poids de l’examen pour calculer la note nécessaire pour obtenir 10/20."],
  "174": ["Already secured: even 0/20 on the final keeps the course at 10/20 or above.", "Շեմն արդեն ապահովված է․ նույնիսկ քննությունից 0/20 ստանալու դեպքում վերջնականը կլինի առնվազն 10/20։", "Порог уже обеспечен: даже 0/20 на экзамене оставит итог не ниже 10/20.", "Le seuil est déjà assuré : même avec 0/20 à l’examen, la note finale restera au moins à 10/20."],
  "175": ["You need at least", "Պետք է ստանալ առնվազն", "Необходимо получить не менее", "Vous devez obtenir au moins"],
  "176": ["/20 on the final exam to reach 10/20.", "/20 եզրափակիչ քննությունից՝ 10/20 վերջնական արդյունքի հասնելու համար։", "/20 à l’examen final pour atteindre 10/20.", "/20 à l’examen final pour atteindre 10/20."],
  "177": ["Even 20/20 on the final will not be enough. More coursework points or a different assessment weight are needed.", "Նույնիսկ քննությունից 20/20-ը բավարար չէ․ անհրաժեշտ են ավելի բարձր ընթացիկ միավորներ կամ գնահատման այլ կշիռ։", "Даже 20/20 на экзамене недостаточно. Нужны дополнительные баллы за текущую работу или другой вес экзамена.", "Même 20/20 à l’examen ne suffira pas. Il faut davantage de points en contrôle continu ou une autre pondération."],
  "178": ["Individual pass", "Անհատական անցողիկ", "Индивидуально зачтено", "Validée individuellement"],
  "179": ["Compensated by the surplus in this block", "Փակվում է այս բլոկի այլ առարկաների ավելցուկով", "Компенсировано баллами других предметов этого блока", "Compensée par les points excédentaires de ce bloc"],
  "180": ["Still below 10/20", "Դեռ 10/20-ից ցածր է", "Пока ниже 10/20", "Encore sous 10/20"],
  "181": ["To bring this block to 10/20, this subject needs at least", "Այս բլոկը 10/20 հասցնելու համար այս առարկայից պետք է առնվազն", "Чтобы довести блок до 10/20, по этому предмету нужно не менее", "Pour amener ce bloc à 10/20, cette matière doit obtenir au moins"],
  "182": ["/20 if other results stay unchanged.", "/20, եթե մյուս արդյունքները չփոխվեն։", "/20, si les autres résultats restent inchangés.", "/20 si les autres résultats restent inchangés."],
  "183": ["This subject alone cannot bring the block to 10/20. Other subject results must also improve.", "Միայն այս առարկայի գնահատականը բարձրացնելը բավարար չէ․ պետք է բարելավվեն նաև այլ առարկաների արդյունքները։", "Повышения оценки только по этому предмету недостаточно. Нужно улучшить и другие результаты.", "L’amélioration de cette seule matière ne suffit pas. D’autres résultats doivent également progresser."],
  "184": ["Complete all subjects to check whether the block surplus can compensate this result.", "Լրացրու բլոկի բոլոր առարկաները՝ տեսնելու համար՝ արդյոք մյուսների ավելցուկը կարող է փոխհատուցել այս արդյունքը։", "Заполните все предметы, чтобы проверить, может ли запас баллов компенсировать этот результат.", "Complétez toutes les matières pour vérifier si les points excédentaires peuvent compenser ce résultat."],
  "185": ["Compensation is estimated within the same block using its credit-weighted average. Confirm that this rule applies to your official programme.", "Կոմպենսացիան գնահատվում է նույն բլոկի կրեդիտներով կշռված միջինով։ Պաշտոնական կարգի համապատասխանությունը ճշտիր քո կրթական ծրագրում։", "Компенсация оценивается по среднему с учётом кредитов внутри одного блока. Уточните, действует ли это правило в вашей программе.", "La compensation est estimée dans le même bloc selon la moyenne pondérée par crédits. Vérifiez que cette règle s’applique à votre programme officiel."],
  "186": ["Individual exam target", "Առարկայի քննության թիրախ", "Цель по экзамену для предмета", "Objectif d’examen par matière"],
  "187": ["Exam target", "Քննության թիրախ", "Цель экзамена", "Objectif d’examen"],
  "188": ["Not enough data yet", "Տվյալները դեռ բավարար չեն", "Пока недостаточно данных", "Données encore insuffisantes"]
});


// Weighted gradebook: component grades are entered on the 0–20 scale.
Object.assign(strings, {
  "121": [
    "Choose the subject, then enter each assessment grade (/20). Assessment weights are defined in js/curriculum.js; results are saved in this browser.",
    "Ընտրիր առարկան, ապա լրացրու յուրաքանչյուր գնահատման միավորը (/20)։ Գնահատումների կշիռները սահմանվում են js/curriculum.js ֆայլում, իսկ արդյունքները պահվում են այս բրաուզերում։",
    "Выберите предмет, затем введите балл за каждую оценку (/20). Веса указаны в js/curriculum.js; результаты сохраняются в этом браузере.",
    "Choisissez la matière, puis saisissez chaque note (/20). Les pondérations sont définies dans js/curriculum.js ; les résultats sont enregistrés dans ce navigateur."
  ],
  "123": ["Assessment grade (/20)", "Գնահատման միավոր (/20)", "Оценка (/20)", "Note d’évaluation (/20)"],
  "124": [
    "Enter a valid subject, 1–10 ECTS credits, and assessment grades from 0 to 20. All assessment weights must total 100%.",
    "Լրացրու առարկան, 1–10 ECTS կրեդիտը և 0–20 միջակայքի գնահատականները։ Գնահատումների կշիռների գումարը պետք է լինի 100%։",
    "Укажите предмет, от 1 до 10 кредитов ECTS и оценки от 0 до 20. Сумма весов всех оценок должна составлять 100%.",
    "Saisissez une matière, de 1 à 10 crédits ECTS et des notes de 0 à 20. La somme des pondérations doit être égale à 100 %."
  ],
  "127": ["Block credit-points / pass target", "Բլոկի կրեդիտային միավորներ / անցողիկ շեմ", "Кредитные баллы блока / проходной порог", "Points-crédits du bloc / seuil de réussite"],
  "134": ["Choose a subject (credits and assessment weights are filled automatically)", "Ընտրիր առարկան (կրեդիտներն ու գնահատումների կշիռներն ինքնաշխատ կլրացվեն)", "Выберите предмет (кредиты и веса оценок заполняются автоматически)", "Choisissez une matière (crédits et pondérations remplis automatiquement)"],
  "139": [
    "Pass target: 10/20. A block needs total ECTS credits × 10 credit-points to pass.",
    "Անցողիկ շեմը՝ 10/20։ Բլոկն անցնելու համար անհրաժեշտ է բլոկի ընդհանուր ECTS կրեդիտները բազմապատկել 10-ով։",
    "Проходной порог: 10/20. Для зачёта блока нужно общее число кредитов ECTS × 10 кредитных баллов.",
    "Seuil de réussite : 10/20. Le bloc doit atteindre le total des crédits ECTS × 10 points-crédits."
  ],
  "142": ["The 40% / 60% weights are examples. Use the weights in your course syllabus.", "40% / 60% կշիռներն օրինակ են։ Օգտագործիր առարկայի սիլաբուսում նշված կշիռները։", "Веса 40% / 60% приведены для примера. Используйте веса из программы предмета.", "Les pondérations 40 % / 60 % sont des exemples. Utilisez celles de votre syllabus."],
  "185": [
    "A subject below 10/20 can be compensated by surplus credit-points from another subject in the same completed block, if the official programme permits it.",
    "10/20-ից ցածր առարկան կարող է փակվել նույն ավարտված բլոկի մեկ այլ առարկայի ավելցուկային կրեդիտային միավորներով, եթե դա թույլատրվում է պաշտոնական ծրագրով։",
    "Предмет с результатом ниже 10/20 может быть компенсирован излишком кредитных баллов другого предмета в том же заполненном блоке, если это разрешено официальной программой.",
    "Une matière sous 10/20 peut être compensée par l’excédent de points-crédits d’une autre matière du même bloc complet, si le programme officiel l’autorise."
  ],
  "187": ["Assessment grades", "Գնահատումների գնահատականներ", "Оценки по компонентам", "Notes des évaluations"],
  "189": ["Coursework / midterm", "Ընթացիկ / միջանկյալ գնահատում", "Текущая работа / промежуточный контроль", "Contrôle continu / mi-semestre"],
  "190": ["Final exam", "Եզրափակիչ քննություն", "Итоговый экзамен", "Examen final"],
  "191": ["Average needed across remaining assessments:", "Մնացած գնահատումներից անհրաժեշտ միջինը՝", "Необходимый средний балл по оставшимся оценкам:", "Moyenne nécessaire sur les évaluations restantes :"],
  "192": ["Not passed — short by", "Չի անցել․ պակասում է", "Не пройдено — не хватает", "Non validé — il manque"],
  "193": ["credit-points.", "կրեդիտային միավոր։", "кредитных баллов.", "points-crédits."],
  "194": ["Credit-points earned", "Հավաքած կրեդիտային միավորներ", "Набранные кредитные баллы", "Points-crédits obtenus"],
  "195": ["Weight", "Կշիռ", "Вес", "Pondération"],
  "196": ["Choose a subject or select manual entry", "Ընտրիր առարկան կամ ընտրիր ձեռքով լրացումը", "Выберите предмет или ручной ввод", "Choisissez une matière ou la saisie manuelle"],
  "197": ["/20 weighted subject result", "/20 առարկայի կշռված արդյունք", "/20 взвешенный результат по предмету", "/20 résultat pondéré de la matière"],
  "198": ["Points needed on remaining assessments", "Մնացած գնահատումներից անհրաժեշտ միավորներ", "Баллы, необходимые за оставшиеся оценки", "Points nécessaires sur les évaluations restantes"],
  "199": ["Current average", "Ընթացիկ միջին", "Текущий средний балл", "Moyenne actuelle"],
  "200": ["Weighted average needed on the remaining work to reach 10/20.", "Մնացած գնահատումներից անհրաժեշտ կշռված միջինը՝ 10/20-ի համար։", "Средневзвешенный балл за оставшиеся оценки для результата 10/20.", "Moyenne pondérée à obtenir sur les épreuves restantes pour atteindre 10/20."],
  "201": ["Needed on the remaining work", "Մնացածից անհրաժեշտ միավոր", "Нужно за оставшиеся оценки", "Note nécessaire sur le reste"],
  "203": ["By assessment", "Ըստ գնահատումների", "По оценкам", "Par évaluation"],
  "204": ["GPA from final grades", "ՄՈԳ՝ ըստ վերջնականների", "Средний балл по итоговым оценкам", "Moyenne des notes finales"]
});
