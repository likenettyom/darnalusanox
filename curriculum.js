const curriculum = [
  {
    "id": "A1",
    "blocks": [
      {
        "id": 1,
        "courses": [
          {
            "row": 4,
            "names": [
              "Mathematics 1",
              "Մաթեմատիկա 1",
              "Математика 1",
              "Mathématiques 1"
            ],
            "credits": 6
          },
          {
            "row": 5,
            "names": [
              "Analytic geometry and algebra",
              "Անալիտիկ երկրաչափություն և հանրահաշիվ",
              "Аналитическая геометрия и алгебра",
              "Géométrie analytique et algèbre"
            ],
            "credits": 4
          },
          {
            "row": 6,
            "names": [
              "Descriptive statistics",
              "Նկարագրական վիճակագրություն",
              "Описательная статистика",
              "Statistique descriptive"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 2,
        "courses": [
          {
            "row": 7,
            "names": [
              "Computer science reinforcement",
              "Ամրապնդված ինֆորմատիկա",
              "Углублённая информатика",
              "Renforcement en informatique"
            ],
            "credits": 4
          },
          {
            "row": 8,
            "names": [
              "Generative AI: Creativity and Practical Tools",
              "Գեներատիվ AI. Ստեղծագործություն և Գործնական Գործիքներ",
              "Генеративный ИИ: творчество и практические инструменты",
              "IA générative : créativité et outils pratiques"
            ],
            "credits": 1
          },
          {
            "row": 9,
            "names": [
              "Becoming a student",
              "Դառնալ ուսանող",
              "Стать студентом",
              "Devenir étudiant"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 3,
        "courses": [
          {
            "row": 10,
            "names": [
              "French",
              "Ֆրանսերեն",
              "Французский",
              "Français"
            ],
            "credits": 5
          }
        ]
      },
      {
        "id": 4,
        "courses": [
          {
            "row": 11,
            "names": [
              "English",
              "Անգլերեն",
              "Английский",
              "Anglais"
            ],
            "credits": 3
          },
          {
            "row": 12,
            "names": [
              "Elective",
              "Կամընտրական",
              "Предмет по выбору",
              "Option"
            ],
            "credits": 1
          }
        ]
      }
    ]
  },
  {
    "id": "A2",
    "blocks": [
      {
        "id": 5,
        "courses": [
          {
            "row": 16,
            "names": [
              "Mathematics 2",
              "Մաթեմատիկա 2",
              "Математика 2",
              "Mathématiques 2"
            ],
            "credits": 6
          },
          {
            "row": 17,
            "names": [
              "Probability theory",
              "Հավանականության տեսություն",
              "Теория вероятностей",
              "Théorie des probabilités"
            ],
            "credits": 3
          },
          {
            "row": 18,
            "names": [
              "Discrete mathematics tools",
              "Դիսկրետ մաթեմատիկայի գործիքներ",
              "Инструменты дискретной математики",
              "Outils de mathématiques discrètes"
            ],
            "credits": 4
          }
        ]
      },
      {
        "id": 6,
        "courses": [
          {
            "row": 19,
            "names": [
              "Computer science reinforcement (Python)",
              "Ամրապնդված ինֆորմատիկա (Python)",
              "Углублённая информатика (Python)",
              "Renforcement en informatique (Python)"
            ],
            "credits": 4
          },
          {
            "row": 20,
            "names": [
              "Introduction to Low-Code/No-Code programming",
              "Ներածություն Low-Code/No-Code ծրագրավորում",
              "Введение в программирование Low-Code/No-Code",
              "Introduction à la programmation Low-Code/No-Code"
            ],
            "credits": 1
          },
          {
            "row": 21,
            "names": [
              "SA project and introduction to the company",
              "Նախագիծ SA և ծանոթություն ձեռնարկության հետ",
              "Проект SA и знакомство с предприятием",
              "Projet SA et découverte de l’entreprise"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 7,
        "courses": [
          {
            "row": 22,
            "names": [
              "French",
              "Ֆրանսերեն",
              "Французский",
              "Français"
            ],
            "credits": 5
          }
        ]
      },
      {
        "id": 8,
        "courses": [
          {
            "row": 23,
            "names": [
              "English",
              "Անգլերեն",
              "Английский",
              "Anglais"
            ],
            "credits": 3
          },
          {
            "row": 24,
            "names": [
              "Elective",
              "Կամընտրական",
              "Предмет по выбору",
              "Option"
            ],
            "credits": 1
          }
        ]
      }
    ]
  }
];

/*
 * Gradebook catalogue (2026–2027 public UFAR bachelor's study plans).
 * The official faculty/programme list is public. Years 1–4 are seeded for Law,
 * Finance, Management and Marketing from their 2026–2027 public study plans.
 * Informatics years 2–4 and all programmes' years 5–6 remain manual because
 * equivalent current-year public curricula were not verified.
 * `assessmentWeight` is intentionally omitted: the published study plans show
 * ECTS credits, not exam-component percentages.
 */
const gradebookFacultyCatalog = [
  {
    id: 'informatics',
    names: ['Informatics & Applied Mathematics', 'Ինֆորմատիկայի և կիրառական մաթեմատիկայի ֆակուլտետ', 'Информатика и прикладная математика', 'Informatique et mathématiques appliquées'],
    years: { 1: [
      { id: 'it-a1-block-1', names: ['A1 · Module 1', 'A1 · Մոդուլ 1', 'A1 · Модуль 1', 'A1 · Module 1'], courses: [
        { id: 'it-a1-101', names: ['Calculus 1', 'Մաթեմատիկա 1', 'Математика 1', 'Mathématiques 1'], credits: 6 },
        { id: 'it-a1-102', names: ['Analytic Geometry & Algebra', 'Անալիտիկ երկրաչափություն և հանրահաշիվ', 'Аналитическая геометрия и алгебра', 'Géométrie analytique et algèbre'], credits: 4 },
        { id: 'it-a1-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 3 }
      ]},
      { id: 'it-a1-block-2', names: ['A1 · Module 2', 'A1 · Մոդուլ 2', 'A1 · Модуль 2', 'A1 · Module 2'], courses: [
        { id: 'it-a1-201', names: ['Reinforced CS 1 (Introduction to Algorithms)', 'Ամրապնդված ինֆորմատիկա 1 (Ալգորիթմների ներածություն)', 'Углублённая информатика 1 (Введение в алгоритмы)', 'Informatique renforcée 1 (Introduction aux algorithmes)'], credits: 4 },
        { id: 'it-a1-202', names: ['Generative AI: Creativity & Practical Tools', 'Գեներատիվ AI․ ստեղծագործություն և գործնական գործիքներ', 'Генеративный ИИ: творчество и практические инструменты', 'IA générative : créativité et outils pratiques'], credits: 1 },
        { id: 'it-a1-203', names: ['Become a Student', 'Դառնալ ուսանող', 'Стать студентом', 'Devenir étudiant'], credits: 3 }
      ]},
      { id: 'it-a1-block-3', names: ['A1 · Module 3', 'A1 · Մոդուլ 3', 'A1 · Модуль 3', 'A1 · Module 3'], courses: [
        { id: 'it-a1-301', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'it-a1-block-4', names: ['A1 · Module 4', 'A1 · Մոդուլ 4', 'A1 · Модуль 4', 'A1 · Module 4'], courses: [
        { id: 'it-a1-401', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'it-a1-402', names: ['Formal Logic (elective)', 'Ձևական տրամաբանություն (կամընտրական)', 'Формальная логика (по выбору)', 'Logique formelle (option)'], credits: 1 },
        { id: 'it-a1-403', names: ['Ethics (elective)', 'Էթիկա (կամընտրական)', 'Этика (по выбору)', 'Éthique (option)'], credits: 1 },
        { id: 'it-a1-404', names: ['Armenian Civilization (elective)', 'Հայ քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'it-a1-405', names: ['Responsible AI & Innovation (elective)', 'Պատասխանատու արհեստական բանականություն և նորարարություն (կամընտրական)', 'Ответственный ИИ и инновации (по выбору)', 'IA responsable et innovation (option)'], credits: 1 },
        { id: 'it-a1-406', names: ['Impact of AI on Society (elective)', 'Արհեստական բանականության ազդեցությունը հասարակության վրա (կամընտրական)', 'Влияние ИИ на общество (по выбору)', 'Impact de l’IA sur la société (option)'], credits: 1 },
        { id: 'it-a1-407', names: ['Armenian (elective)', 'Հայերեն (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'it-a1-408', names: ['Sport (elective)', 'Ֆիզկուլտուրա (կամընտրական)', 'Физкультура (по выбору)', 'Sport (option)'], credits: 1 }
      ]},
      { id: 'it-a2-block-5', names: ['A2 · Module 5', 'A2 · Մոդուլ 5', 'A2 · Модуль 5', 'A2 · Module 5'], courses: [
        { id: 'it-a2-501', names: ['Calculus 2', 'Մաթեմատիկա 2', 'Математика 2', 'Mathématiques 2'], credits: 6 },
        { id: 'it-a2-502', names: ['Probability Theory', 'Հավանականության տեսություն', 'Теория вероятностей', 'Théorie des probabilités'], credits: 3 },
        { id: 'it-a2-503', names: ['Tools of Discrete Mathematics', 'Դիսկրետ մաթեմատիկայի գործիքներ', 'Инструменты дискретной математики', 'Outils des mathématiques discrètes'], credits: 4 }
      ]},
      { id: 'it-a2-block-6', names: ['A2 · Module 6', 'A2 · Մոդուլ 6', 'A2 · Модуль 6', 'A2 · Module 6'], courses: [
        { id: 'it-a2-601', names: ['Reinforced CS 2 (Coding in Python)', 'Ամրապնդված ինֆորմատիկա 2 (Python ծրագրավորում)', 'Углублённая информатика 2 (программирование на Python)', 'Informatique renforcée 2 (programmation Python)'], credits: 4 },
        { id: 'it-a2-602', names: ['Introduction to Low-Code / No-Code Development', 'Ներածություն Low-Code / No-Code ծրագրավորմանը', 'Введение в разработку Low-Code / No-Code', 'Introduction au développement Low-Code / No-Code'], credits: 1 },
        { id: 'it-a2-603', names: ['Project SA & Knowledge of the Enterprise', 'SA նախագիծ և ծանոթություն ձեռնարկությանը', 'Проект SA и знакомство с предприятием', 'Projet SA et connaissance de l’entreprise'], credits: 3 }
      ]},
      { id: 'it-a2-block-7', names: ['A2 · Module 7', 'A2 · Մոդուլ 7', 'A2 · Модуль 7', 'A2 · Module 7'], courses: [
        { id: 'it-a2-701', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'it-a2-block-8', names: ['A2 · Module 8', 'A2 · Մոդուլ 8', 'A2 · Модуль 8', 'A2 · Module 8'], courses: [
        { id: 'it-a2-801', names: ['English (B1)', 'Անգլերեն (B1)', 'Английский (B1)', 'Anglais (B1)'], credits: 3 },
        { id: 'it-a2-802', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'it-a2-803', names: ['Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 'Лидерство (по выбору)', 'Leadership (option)'], credits: 1 },
        { id: 'it-a2-804', names: ['Physics: Introduction (elective)', 'Ֆիզիկա․ ներածություն (կամընտրական)', 'Физика: введение (по выбору)', 'Physique : introduction (option)'], credits: 1 },
        { id: 'it-a2-805', names: ['Problem-Solving, Social Impact & Tech Ventures (elective)', 'Խնդիրների լուծում, սոցիալական ազդեցություն և տեխնոլոգիական ձեռնարկություններ (կամընտրական)', 'Решение проблем, социальное влияние и технологическое предпринимательство (по выбору)', 'Résolution de problèmes, impact social et entreprises technologiques (option)'], credits: 1 },
        { id: 'it-a2-806', names: ['Armenian (elective)', 'Հայերեն (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'it-a2-807', names: ['Civil Defence & First Medical Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին բուժօգնություն (կամընտրական)', 'Гражданская оборона и первая медицинская помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'it-a2-808', names: ['Sport (elective)', 'Ֆիզկուլտուրա (կամընտրական)', 'Физкультура (по выбору)', 'Sport (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'law',
    names: ['Law', 'Իրավագիտության ֆակուլտետ', 'Юридический факультет', 'Faculté de droit'],
    years: { 1: [
      { id: 'law-a1-m11', names: ['A1 · Module 1.1', 'A1 · Մոդուլ 1.1', 'A1 · Модуль 1.1', 'A1 · Module 1.1'], courses: [
        { id: 'law-a1-101', names: ['General Introduction to Law I', 'Իրավունքի հիմունքներ I', 'Введение в право I', 'Introduction générale au droit I'], credits: 6 },
        { id: 'law-a1-102', names: ['Constitutional Law I', 'Սահմանադրական իրավունք I', 'Конституционное право I', 'Droit constitutionnel I'], credits: 6 },
        { id: 'law-a1-103', names: ['History of Armenian Law', 'Հայաստանի իրավունքի պատմություն', 'История армянского права', 'Histoire du droit arménien'], credits: 5 }
      ]},
      { id: 'law-a1-m12', names: ['A1 · Module 1.2', 'A1 · Մոդուլ 1.2', 'A1 · Модуль 1.2', 'A1 · Module 1.2'], courses: [
        { id: 'law-a1-104', names: ['Advanced French', 'Ֆրանսերեն (առաջադեմ)', 'Французский (продвинутый)', 'Français avancé'], credits: 5 }
      ]},
      { id: 'law-a1-m13', names: ['A1 · Module 1.3', 'A1 · Մոդուլ 1.3', 'A1 · Модуль 1.3', 'A1 · Module 1.3'], courses: [
        { id: 'law-a1-105', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'law-a1-106', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 2 },
        { id: 'law-a1-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 1 },
        { id: 'law-a1-108', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'law-a1-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'law-a1-110', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'law-a1-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'law-a1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'law-a2-m14', names: ['A2 · Module 1.4', 'A2 · Մոդուլ 1.4', 'A2 · Модуль 1.4', 'A2 · Module 1.4'], courses: [
        { id: 'law-a2-101', names: ['Introduction to Law II', 'Իրավունքի հիմունքներ II', 'Введение в право II', 'Introduction au droit II'], credits: 4 },
        { id: 'law-a2-102', names: ['Constitutional Law II', 'Սահմանադրական իրավունք II', 'Конституционное право II', 'Droit constitutionnel II'], credits: 4 },
        { id: 'law-a2-103', names: ['Civil Law I', 'Քաղաքացիական իրավունք I', 'Гражданское право I', 'Droit civil I'], credits: 4 },
        { id: 'law-a2-104', names: ['History of Political and Legal Ideas', 'Քաղաքական և իրավական գաղափարների պատմություն', 'История политических и правовых идей', 'Histoire des idées politiques et juridiques'], credits: 3 }
      ]},
      { id: 'law-a2-m15', names: ['A2 · Module 1.5', 'A2 · Մոդուլ 1.5', 'A2 · Модуль 1.5', 'A2 · Module 1.5'], courses: [
        { id: 'law-a2-105', names: ['Advanced French', 'Ֆրանսերեն (առաջադեմ)', 'Французский (продвинутый)', 'Français avancé'], credits: 5 }
      ]},
      { id: 'law-a2-m16', names: ['A2 · Module 1.6', 'A2 · Մոդուլ 1.6', 'A2 · Модуль 1.6', 'A2 · Module 1.6'], courses: [
        { id: 'law-a2-106', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'law-a2-107', names: ['Informatics', 'Ինֆորմատիկա', 'Информатика', 'Informatique'], credits: 2 },
        { id: 'law-a2-108', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 2 },
        { id: 'law-a2-109', names: ['AI: Fundamental Concepts & Responsible Use', 'Արհեստական բանականություն․ հիմնարար հասկացություններ և պատասխանատու օգտագործում', 'ИИ: фундаментальные понятия и ответственное использование', 'IA : notions fondamentales et usage responsable'], credits: 1 },
        { id: 'law-a2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'law-a2-111', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'law-a2-112', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'law-a2-113', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'law-a2-114', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'law-a2-115', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'finance',
    names: ['Finance', 'Ֆինանսների ֆակուլտետ', 'Финансовый факультет', 'Faculté de finance'],
    years: { 1: [
      { id: 'finance-s1-m11', names: ['Semester 1 · Module 1.1', '1-ին կիսամյակ · Մոդուլ 1.1', 'Семестр 1 · Модуль 1.1', 'Semestre 1 · Module 1.1'], courses: [
        { id: 'finance-s1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'finance-s1-102', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 },
        { id: 'finance-s1-103', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 }
      ]},
      { id: 'finance-s1-m12', names: ['Semester 1 · Module 1.2', '1-ին կիսամյակ · Մոդուլ 1.2', 'Семестр 1 · Модуль 1.2', 'Semestre 1 · Module 1.2'], courses: [
        { id: 'finance-s1-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 5 }
      ]},
      { id: 'finance-s1-m13', names: ['Semester 1 · Module 1.3', '1-ին կիսամյակ · Մոդուլ 1.3', 'Семестр 1 · Модуль 1.3', 'Semestre 1 · Module 1.3'], courses: [
        { id: 'finance-s1-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'finance-s1-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'finance-s1-107', names: ['Informatics I', 'Ինֆորմատիկա I', 'Информатика I', 'Informatique I'], credits: 2 },
        { id: 'finance-s1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'finance-s1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'finance-s1-110', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'finance-s1-111', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'finance-s1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'finance-s2-m14', names: ['Semester 2 · Module 1.4', '2-րդ կիսամյակ · Մոդուլ 1.4', 'Семестр 2 · Модуль 1.4', 'Semestre 2 · Module 1.4'], courses: [
        { id: 'finance-s2-101', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'finance-s2-102', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 },
        { id: 'finance-s2-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 }
      ]},
      { id: 'finance-s2-m15', names: ['Semester 2 · Module 1.5', '2-րդ կիսամյակ · Մոդուլ 1.5', 'Семестр 2 · Модуль 1.5', 'Semestre 2 · Module 1.5'], courses: [
        { id: 'finance-s2-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 4 }
      ]},
      { id: 'finance-s2-m16', names: ['Semester 2 · Module 1.6', '2-րդ կիսամյակ · Մոդուլ 1.6', 'Семестр 2 · Модуль 1.6', 'Semestre 2 · Module 1.6'], courses: [
        { id: 'finance-s2-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'finance-s2-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'finance-s2-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'finance-s2-108', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'finance-s2-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'finance-s2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'finance-s2-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'finance-s2-112', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'finance-s2-113', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'finance-s2-114', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'management',
    names: ['Management', 'Կառավարման ֆակուլտետ', 'Факультет менеджмента', 'Faculté de gestion'],
    years: { 1: [
      { id: 'management-s1-m11', names: ['Semester 1 · Module 1.1', '1-ին կիսամյակ · Մոդուլ 1.1', 'Семестр 1 · Модуль 1.1', 'Semestre 1 · Module 1.1'], courses: [
        { id: 'management-s1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'management-s1-102', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 },
        { id: 'management-s1-103', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 }
      ]},
      { id: 'management-s1-m12', names: ['Semester 1 · Module 1.2', '1-ին կիսամյակ · Մոդուլ 1.2', 'Семестр 1 · Модуль 1.2', 'Semestre 1 · Module 1.2'], courses: [
        { id: 'management-s1-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 5 }
      ]},
      { id: 'management-s1-m13', names: ['Semester 1 · Module 1.3', '1-ին կիսամյակ · Մոդուլ 1.3', 'Семестр 1 · Модуль 1.3', 'Semestre 1 · Module 1.3'], courses: [
        { id: 'management-s1-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'management-s1-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'management-s1-107', names: ['Informatics I', 'Ինֆորմատիկա I', 'Информатика I', 'Informatique I'], credits: 2 },
        { id: 'management-s1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'management-s1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'management-s1-110', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'management-s1-111', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'management-s1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'management-s2-m14', names: ['Semester 2 · Module 1.4', '2-րդ կիսամյակ · Մոդուլ 1.4', 'Семестр 2 · Модуль 1.4', 'Semestre 2 · Module 1.4'], courses: [
        { id: 'management-s2-101', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'management-s2-102', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 },
        { id: 'management-s2-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 }
      ]},
      { id: 'management-s2-m15', names: ['Semester 2 · Module 1.5', '2-րդ կիսամյակ · Մոդուլ 1.5', 'Семестр 2 · Модуль 1.5', 'Semestre 2 · Module 1.5'], courses: [
        { id: 'management-s2-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 4 }
      ]},
      { id: 'management-s2-m16', names: ['Semester 2 · Module 1.6', '2-րդ կիսամյակ · Մոդուլ 1.6', 'Семестр 2 · Модуль 1.6', 'Semestre 2 · Module 1.6'], courses: [
        { id: 'management-s2-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'management-s2-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'management-s2-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'management-s2-108', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'management-s2-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'management-s2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'management-s2-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'management-s2-112', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'management-s2-113', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'management-s2-114', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'marketing',
    names: ['Marketing', 'Մարքեթինգի ֆակուլտետ', 'Факультет маркетинга', 'Faculté de marketing'],
    years: { 1: [
      { id: 'marketing-a1-m11', names: ['A1 · Module 1.1', 'A1 · Մոդուլ 1.1', 'A1 · Модуль 1.1', 'A1 · Module 1.1'], courses: [
        { id: 'marketing-a1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'marketing-a1-102', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 },
        { id: 'marketing-a1-103', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 }
      ]},
      { id: 'marketing-a1-m12', names: ['A1 · Module 1.2', 'A1 · Մոդուլ 1.2', 'A1 · Модуль 1.2', 'A1 · Module 1.2'], courses: [
        { id: 'marketing-a1-104', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'marketing-a1-m13', names: ['A1 · Module 1.3', 'A1 · Մոդուլ 1.3', 'A1 · Модуль 1.3', 'A1 · Module 1.3'], courses: [
        { id: 'marketing-a1-105', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'marketing-a1-106', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 3 },
        { id: 'marketing-a1-107', names: ['Informatics', 'Ինֆորմատիկա', 'Информатика', 'Informatique'], credits: 2 },
        { id: 'marketing-a1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'marketing-a1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'marketing-a1-110', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'marketing-a1-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'marketing-a1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'marketing-a2-m14', names: ['A2 · Module 1.4', 'A2 · Մոդուլ 1.4', 'A2 · Модуль 1.4', 'A2 · Module 1.4'], courses: [
        { id: 'marketing-a2-101', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 },
        { id: 'marketing-a2-102', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'marketing-a2-103', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 }
      ]},
      { id: 'marketing-a2-m15', names: ['A2 · Module 1.5', 'A2 · Մոդուլ 1.5', 'A2 · Модуль 1.5', 'A2 · Module 1.5'], courses: [
        { id: 'marketing-a2-104', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 4 }
      ]},
      { id: 'marketing-a2-m16', names: ['A2 · Module 1.6', 'A2 · Մոդուլ 1.6', 'A2 · Модуль 1.6', 'A2 · Module 1.6'], courses: [
        { id: 'marketing-a2-105', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'marketing-a2-106', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'marketing-a2-107', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'marketing-a2-108', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 3 },
        { id: 'marketing-a2-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'marketing-a2-110', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'marketing-a2-111', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'marketing-a2-112', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'marketing-a2-113', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'marketing-a2-114', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]}
    ]}
  }
];

// Additional verified curriculum: 2026–2027 public plans for Law, Finance,
// Management and Marketing (years 2–4). Informatics years 2–4 are left manual:
// the public PDF's B1–B3 sheets are labelled 2024–2025 and are not assumed to
// be the current curriculum. Russian/French UI falls back to the English course
// name for these later-year catalogues; Armenian and English names are explicit.
function gradebookCourse(id, en, hy, credits) {
  return { id, names: [en, hy, en, en], credits };
}
function gradebookSemester(id, en, hy, courses) {
  return { id, names: [en, hy, en, en], courses };
}
function addGradebookYear(facultyId, year, semesters) {
  const faculty = gradebookFacultyCatalog.find(item => item.id === facultyId);
  if (faculty) faculty.years[year] = semesters;
}

addGradebookYear('law', 2, [
  gradebookSemester('law-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('law-y2-s1-01', 'Civil Law I: General Provisions and Persons', 'Քաղաքացիական իրավունք I․ ընդհանուր դրույթներ և անձինք', 5),
    gradebookCourse('law-y2-s1-02', 'Constitutional Law III', 'Սահմանադրական իրավունք III', 5),
    gradebookCourse('law-y2-s1-03', 'Criminal Law: General Part', 'Քրեական իրավունք․ ընդհանուր մաս', 5),
    gradebookCourse('law-y2-s1-04', 'Administrative Law I', 'Վարչական իրավունք I', 4),
    gradebookCourse('law-y2-s1-05', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('law-y2-s1-06', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('law-y2-s1-07', 'English', 'Անգլերեն', 3),
    gradebookCourse('law-y2-s1-08', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-09', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-10', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-11', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-12', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-13', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1)
  ]),
  gradebookSemester('law-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('law-y2-s2-01', 'Civil Law II: Property Rights', 'Քաղաքացիական իրավունք II․ իրային իրավունքներ', 5),
    gradebookCourse('law-y2-s2-02', 'Family Law', 'Ընտանեկան իրավունք', 2),
    gradebookCourse('law-y2-s2-03', 'Constitutional Law IV', 'Սահմանադրական իրավունք IV', 3),
    gradebookCourse('law-y2-s2-04', 'Administrative Law II', 'Վարչական իրավունք II', 4),
    gradebookCourse('law-y2-s2-05', 'Criminal Law: General Part', 'Քրեական իրավունք․ ընդհանուր մաս', 4),
    gradebookCourse('law-y2-s2-06', 'Criminal Procedure I', 'Քրեական դատավարություն I', 3),
    gradebookCourse('law-y2-s2-07', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('law-y2-s2-08', 'English', 'Անգլերեն', 3),
    gradebookCourse('law-y2-s2-09', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-10', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-12', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-13', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-14', 'AI and Professional Careers', 'Արհեստական բանականությունը մասնագիտություններում', 1)
  ])
]);

addGradebookYear('law', 3, [
  gradebookSemester('law-y3-s3', 'Semester 3 · Modules 3.1–3.3', '3-րդ կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('law-y3-s3-01', 'Civil Law: Property Law (Lyon 3)', 'Քաղաքացիական իրավունք․ իրային իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y3-s3-02', 'Law of Obligations I', 'Պարտավորական իրավունք I', 3),
    gradebookCourse('law-y3-s3-03', 'Civil Procedure I', 'Քաղաքացիական դատավարություն I', 2),
    gradebookCourse('law-y3-s3-04', 'Business Law', 'Ձեռնարկատիրական իրավունք', 2),
    gradebookCourse('law-y3-s3-05', 'Legal Writing and Pleading', 'Իրավաբանական գրություն և դատավարական հմտություններ', 2),
    gradebookCourse('law-y3-s3-06', 'Criminal Law: Special Part I', 'Քրեական իրավունք․ հատուկ մաս I', 3),
    gradebookCourse('law-y3-s3-07', 'Criminal Procedure II', 'Քրեական դատավարություն II', 2),
    gradebookCourse('law-y3-s3-08', 'History of French Law (Lyon 3)', 'Ֆրանսիայի իրավունքի պատմություն (Լիոն 3)', 4),
    gradebookCourse('law-y3-s3-09', 'Public International Law I', 'Միջազգային հանրային իրավունք I', 3),
    gradebookCourse('law-y3-s3-10', 'Methodology', 'Մեթոդաբանություն', 2),
    gradebookCourse('law-y3-s3-11', 'French for Legal Studies', 'Ֆրանսերեն՝ իրավաբանական ուղղվածությամբ', 2),
    gradebookCourse('law-y3-s3-12', 'English', 'Անգլերեն', 1)
  ]),
  gradebookSemester('law-y3-s4', 'Semester 4 · Modules 3.4–3.6', '4-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('law-y3-s4-01', 'Law of Obligations II: Extra-contractual Obligations', 'Պարտավորական իրավունք II․ արտապայմանագրային պարտավորություններ', 3),
    gradebookCourse('law-y3-s4-02', 'Civil Procedure II', 'Քաղաքացիական դատավարություն II', 3),
    gradebookCourse('law-y3-s4-03', 'Business Law (Lyon 3)', 'Ձեռնարկատիրական իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y3-s4-04', 'Legal Writing and Pleading', 'Իրավաբանական գրություն և դատավարական հմտություններ', 3),
    gradebookCourse('law-y3-s4-05', 'Criminal Law: Special Part II', 'Քրեական իրավունք․ հատուկ մաս II', 3),
    gradebookCourse('law-y3-s4-06', 'Criminal Law and Procedure (Lyon 3)', 'Քրեական իրավունք և դատավարություն (Լիոն 3)', 4),
    gradebookCourse('law-y3-s4-07', 'Public International Law II', 'Միջազգային հանրային իրավունք II', 2),
    gradebookCourse('law-y3-s4-08', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 2),
    gradebookCourse('law-y3-s4-09', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 1),
    gradebookCourse('law-y3-s4-10', 'French for Legal Studies', 'Ֆրանսերեն՝ իրավաբանական ուղղվածությամբ', 2),
    gradebookCourse('law-y3-s4-11', 'English', 'Անգլերեն', 1),
    gradebookCourse('law-y3-s4-12', 'Advanced Criminal Procedure (elective)', 'Քրեական դատավարություն III՝ խորացված (կամընտրական)', 1),
    gradebookCourse('law-y3-s4-13', 'Financial Law (elective)', 'Ֆինանսական իրավունք (կամընտրական)', 2),
    gradebookCourse('law-y3-s4-14', 'International Pleading Competition (elective)', 'Միջազգային դատախաղ-մրցույթ (կամընտրական)', 2)
  ])
]);

addGradebookYear('law', 4, [
  gradebookSemester('law-y4-s5', 'Semester 5 · Modules 4.1–4.3', '5-րդ կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('law-y4-s5-01', 'Company Law', 'Ընկերությունների իրավունք', 3),
    gradebookCourse('law-y4-s5-02', 'Civil Law: Special Contracts', 'Քաղաքացիական իրավունք․ հատուկ պայմանագրեր', 3),
    gradebookCourse('law-y4-s5-03', 'Civil Procedure III', 'Քաղաքացիական դատավարություն III', 3),
    gradebookCourse('law-y4-s5-04', 'European Union Law (Lyon 3)', 'Եվրամիության իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y4-s5-05', 'Administrative Procedure', 'Վարչական դատավարություն', 3),
    gradebookCourse('law-y4-s5-06', 'Fundamental Freedoms (Lyon 3)', 'Հիմնարար ազատություններ (Լիոն 3)', 4),
    gradebookCourse('law-y4-s5-07', 'Tax Law', 'Հարկային իրավունք', 3),
    gradebookCourse('law-y4-s5-08', 'Natural Resources and Environmental Protection Law', 'Բնառեսուրսային իրավունք և շրջակա միջավայրի պահպանություն', 2),
    gradebookCourse('law-y4-s5-09', 'French', 'Ֆրանսերեն', 2),
    gradebookCourse('law-y4-s5-10', 'English', 'Անգլերեն', 1),
    gradebookCourse('law-y4-s5-11', 'Banking Law I (elective)', 'Բանկային իրավունք I (կամընտրական)', 2),
    gradebookCourse('law-y4-s5-12', 'Intellectual Property Law I (elective)', 'Մտավոր սեփականության իրավունք I (կամընտրական)', 2),
    gradebookCourse('law-y4-s5-13', 'International Pleading Competition (elective)', 'Միջազգային դատախաղ-մրցույթ (կամընտրական)', 2)
  ]),
  gradebookSemester('law-y4-s6', 'Semester 6 · Modules 4.4–4.7', '6-րդ կիսամյակ · Մոդուլներ 4.4–4.7', [
    gradebookCourse('law-y4-s6-01', 'Civil Law: Special Contracts (Lyon 3)', 'Քաղաքացիական իրավունք․ հատուկ պայմանագրեր (Լիոն 3)', 5),
    gradebookCourse('law-y4-s6-02', 'Civil Procedure (Lyon 3)', 'Քաղաքացիական դատավարություն (Լիոն 3)', 5),
    gradebookCourse('law-y4-s6-03', 'Labour Law', 'Աշխատանքային իրավունք', 4),
    gradebookCourse('law-y4-s6-04', 'Environmental Law (Lyon 3)', 'Շրջակա միջավայրի իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y4-s6-05', 'Health Law', 'Առողջապահական իրավունք', 3),
    gradebookCourse('law-y4-s6-06', 'French', 'Ֆրանսերեն', 3),
    gradebookCourse('law-y4-s6-07', 'Professional Internship and Written Report', 'Մասնագիտական պրակտիկա և գրավոր հաշվետվություն', 3),
    gradebookCourse('law-y4-s6-08', 'Advanced Business Law (elective)', 'Ձեռնարկատիրական իրավունք՝ խորացված (կամընտրական)', 3),
    gradebookCourse('law-y4-s6-09', 'Comparative Constitutional Law (elective)', 'Համեմատական սահմանադրական իրավունք (կամընտրական)', 3),
    gradebookCourse('law-y4-s6-10', 'Criminology (elective)', 'Կրիմինոլոգիա (կամընտրական)', 3)
  ])
]);

const commonBusinessYear2 = [
  gradebookSemester('business-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('business-y2-s1-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('business-y2-s1-02', 'Macroeconomics', 'Մակրոտնտեսագիտություն', 5),
    gradebookCourse('business-y2-s1-03', 'Probability for Management Sciences', 'Հավանականություն կառավարման գիտությունների համար', 5),
    gradebookCourse('business-y2-s1-04', 'French (2)', 'Ֆրանսերեն (2)', 5),
    gradebookCourse('business-y2-s1-05', 'English (2)', 'Անգլերեն (2)', 4),
    gradebookCourse('business-y2-s1-06', 'General Introduction to Law', 'Իրավունքի հիմունքներ', 3),
    gradebookCourse('business-y2-s1-07', 'AI Applied to the Specialization', 'Արհեստական բանականությունը մասնագիտության մեջ', 2),
    gradebookCourse('business-y2-s1-08', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-09', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-10', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-11', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-12', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-13', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1)
  ]),
  gradebookSemester('business-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('business-y2-s2-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('business-y2-s2-02', 'Microeconomics', 'Միկրոտնտեսագիտություն', 5),
    gradebookCourse('business-y2-s2-03', 'Marketing Models', 'Մարքեթինգի մոդելներ', 5),
    gradebookCourse('business-y2-s2-04', 'Inferential Statistics', 'Արտածական վիճակագրություն', 4),
    gradebookCourse('business-y2-s2-05', 'French (2)', 'Ֆրանսերեն (2)', 5),
    gradebookCourse('business-y2-s2-06', 'English (2)', 'Անգլերեն (2)', 2),
    gradebookCourse('business-y2-s2-07', 'Informatics (2)', 'Ինֆորմատիկա (2)', 2),
    gradebookCourse('business-y2-s2-08', 'Company Law', 'Ընկերությունների իրավունք', 1),
    gradebookCourse('business-y2-s2-09', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-10', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-12', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-13', 'Video Production (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-14', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1)
  ])
];
['finance', 'management'].forEach(id => addGradebookYear(id, 2, commonBusinessYear2.map(block => ({ ...block, id: `${id}-${block.id}`, courses: block.courses.map(course => ({ ...course, id: `${id}-${course.id}` })) }))));
addGradebookYear('marketing', 2, [
  gradebookSemester('marketing-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('marketing-y2-s1-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('marketing-y2-s1-02', 'Macroeconomics', 'Մակրոտնտեսագիտություն', 5),
    gradebookCourse('marketing-y2-s1-03', 'Probability for Management Sciences', 'Հավանականություն կառավարման գիտությունների համար', 5),
    gradebookCourse('marketing-y2-s1-04', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('marketing-y2-s1-05', 'AI Applied to Professional Activities', 'Արհեստական բանականությունը մասնագիտական գործունեության մեջ', 2),
    gradebookCourse('marketing-y2-s1-06', 'English', 'Անգլերեն', 4),
    gradebookCourse('marketing-y2-s1-07', 'General Introduction to Law', 'Իրավունքի հիմունքներ', 3),
    gradebookCourse('marketing-y2-s1-08', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-09', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-10', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-11', 'Video Production (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-12', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-13', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-14', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1)
  ]),
  gradebookSemester('marketing-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('marketing-y2-s2-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('marketing-y2-s2-02', 'Microeconomics', 'Միկրոտնտեսագիտություն', 5),
    gradebookCourse('marketing-y2-s2-03', 'Marketing Models', 'Մարքեթինգի մոդելներ', 5),
    gradebookCourse('marketing-y2-s2-04', 'Inferential Statistics', 'Արտածական վիճակագրություն', 4),
    gradebookCourse('marketing-y2-s2-05', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('marketing-y2-s2-06', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('marketing-y2-s2-07', 'English', 'Անգլերեն', 2),
    gradebookCourse('marketing-y2-s2-08', 'Company Law', 'Ընկերությունների իրավունք', 1),
    gradebookCourse('marketing-y2-s2-09', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-10', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-12', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-13', 'Video Content Creation (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-14', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1)
  ])
]);

const commonBusinessYear3 = [
  gradebookSemester('business-y3-s1', 'Semester 1 · Modules 3.1–3.3', '1-ին կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('business-y3-s1-01', 'Strategic Marketing (Lyon 3)', 'Ռազմավարական մարքեթինգ (Լիոն 3)', 4),
    gradebookCourse('business-y3-s1-02', 'Financial Accounting (Level 1)', 'Ֆինանսական հաշվապահություն (1-ին մակարդակ)', 3),
    gradebookCourse('business-y3-s1-03', 'Taxation', 'Հարկեր', 3),
    gradebookCourse('business-y3-s1-04', 'Operations Research and Decision Support', 'Գործույթների հետազոտում և որոշումների կայացում', 3),
    gradebookCourse('business-y3-s1-05', 'French (B2)', 'Ֆրանսերեն (B2)', 4),
    gradebookCourse('business-y3-s1-06', 'English', 'Անգլերեն', 3),
    gradebookCourse('business-y3-s1-07', 'Management Digitalization and WEB 3.0 (Level 1)', 'Կառավարման թվայնացում և WEB 3.0 (1-ին մակարդակ)', 4),
    gradebookCourse('business-y3-s1-08', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 2),
    gradebookCourse('business-y3-s1-09', 'Business Law', 'Ձեռնարկատիրական իրավունք', 2),
    gradebookCourse('business-y3-s1-10', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 2)
  ]),
  gradebookSemester('business-y3-s2', 'Semester 2 · Modules 3.4–3.6', '2-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('business-y3-s2-01', 'Management Control: Costs and Decisions (Lyon 3)', 'Կառավարչական վերահսկողություն․ ծախսեր և որոշումներ (Լիոն 3)', 5),
    gradebookCourse('business-y3-s2-02', 'Insurance', 'Ապահովագրություն', 4),
    gradebookCourse('business-y3-s2-03', 'Financial Accounting (Level 2): Synthesis Documents', 'Ֆինանսական հաշվապահություն (2-րդ մակարդակ)․ ամփոփիչ փաստաթղթեր', 4),
    gradebookCourse('business-y3-s2-04', 'French (B2)', 'Ֆրանսերեն (B2)', 4),
    gradebookCourse('business-y3-s2-05', 'English', 'Անգլերեն', 3),
    gradebookCourse('business-y3-s2-06', 'Data Analysis', 'Տվյալների վերլուծություն', 3),
    gradebookCourse('business-y3-s2-07', 'Accounting Software Applications', 'Հաշվապահական ծրագրերի կիրառում', 3),
    gradebookCourse('business-y3-s2-08', 'Human Resources Management', 'Մարդկային ռեսուրսների կառավարում', 2),
    gradebookCourse('business-y3-s2-09', 'Informatics (3)', 'Ինֆորմատիկա (3)', 2)
  ])
];
['finance', 'management'].forEach(id => addGradebookYear(id, 3, commonBusinessYear3.map(block => ({ ...block, id: `${id}-${block.id}`, courses: block.courses.map(course => ({ ...course, id: `${id}-${course.id}` })) }))));

addGradebookYear('marketing', 3, [
  gradebookSemester('marketing-y3-s1', 'Semester 1 · Modules 3.1–3.3', '1-ին կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('marketing-y3-s1-01', 'Strategic and Operational Marketing (Lyon 3)', 'Ռազմավարական և օպերացիոն մարքեթինգ (Լիոն 3)', 5),
    gradebookCourse('marketing-y3-s1-02', 'Marketing Metrics and Analytics', 'Մարքեթինգային մետրիկաներ և վերլուծություն', 5),
    gradebookCourse('marketing-y3-s1-03', 'Qualitative and Quantitative Methods', 'Որակական և քանակական մեթոդներ', 5),
    gradebookCourse('marketing-y3-s1-04', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 1),
    gradebookCourse('marketing-y3-s1-05', 'Optimization Techniques', 'Օպտիմիզացիայի մեթոդներ', 5),
    gradebookCourse('marketing-y3-s1-06', 'Business Law', 'Ձեռնարկատիրական իրավունք', 3),
    gradebookCourse('marketing-y3-s1-07', 'French', 'Ֆրանսերեն', 4),
    gradebookCourse('marketing-y3-s1-08', 'English', 'Անգլերեն', 2)
  ]),
  gradebookSemester('marketing-y3-s2', 'Semester 2 · Modules 3.4–3.6', '2-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('marketing-y3-s2-01', 'Integrated Marketing Communications', 'Ինտեգրված մարքեթինգային հաղորդակցություն', 4),
    gradebookCourse('marketing-y3-s2-02', 'Marketing Strategies and Decisions', 'Մարքեթինգային ռազմավարություններ և որոշումներ', 4),
    gradebookCourse('marketing-y3-s2-03', 'Qualitative and Quantitative Methods', 'Որակական և քանակական մեթոդներ', 2),
    gradebookCourse('marketing-y3-s2-04', 'Communication Applied to Sales (Lyon 3)', 'Հաղորդակցությունը վաճառքում (Լիոն 3)', 4),
    gradebookCourse('marketing-y3-s2-05', 'Marketing Mix / Strategic and Operational Marketing', 'Մարքեթինգ միքս / ռազմավարական և օպերացիոն մարքեթինգ', 4),
    gradebookCourse('marketing-y3-s2-06', 'Management Digitalization and WEB 3.0', 'Կառավարման թվայնացում և WEB 3.0', 1),
    gradebookCourse('marketing-y3-s2-07', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('marketing-y3-s2-08', 'Data Analysis', 'Տվյալների վերլուծություն', 4),
    gradebookCourse('marketing-y3-s2-09', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 1),
    gradebookCourse('marketing-y3-s2-10', 'French', 'Ֆրանսերեն', 3),
    gradebookCourse('marketing-y3-s2-11', 'English', 'Անգլերեն', 1)
  ])
]);

addGradebookYear('finance', 4, [
  gradebookSemester('finance-y4-s1', 'Semester 1 · Modules 4.1–4.3', '1-ին կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('finance-y4-s1-01', 'Customer Needs and Global Banking-Insurance Approach (Lyon 3)', 'Հաճախորդի կարիքների վերլուծություն բանկային և ապահովագրական ոլորտում (Լիոն 3)', 4),
    gradebookCourse('finance-y4-s1-02', 'Customer Relationship in Banking-Insurance Sales (Lyon 3)', 'Հաճախորդների հետ հարաբերություններ բանկային և ապահովագրական վաճառքում (Լիոն 3)', 4),
    gradebookCourse('finance-y4-s1-03', 'Banking Products', 'Բանկային պրոդուկտներ', 4),
    gradebookCourse('finance-y4-s1-04', 'Insurance Products', 'Ապահովագրական պրոդուկտներ', 4),
    gradebookCourse('finance-y4-s1-05', 'Banking Professions', 'Բանկային ոլորտի մասնագիտություններ', 3),
    gradebookCourse('finance-y4-s1-06', 'French (4, Semester 1)', 'Ֆրանսերեն (4, 1-ին կիսամյակ)', 3),
    gradebookCourse('finance-y4-s1-07', 'English (4)', 'Անգլերեն (4)', 2),
    gradebookCourse('finance-y4-s1-08', 'Professional Ethics in Banking and Insurance', 'Բանկային և ապահովագրական ոլորտի մասնագիտական էթիկա', 3),
    gradebookCourse('finance-y4-s1-09', 'Communication, Report and Presentation (Lyon 3)', 'Հաղորդակցություն, հաշվետվություն և պաշտպանություն (Լիոն 3)', 3)
  ]),
  gradebookSemester('finance-y4-s2', 'Semester 2 · Modules 4.4–4.7', '2-րդ կիսամյակ · Մոդուլներ 4.4–4.7', [
    gradebookCourse('finance-y4-s2-01', 'Financial Analysis (Lyon 3)', 'Ֆինանսական վերլուծություն (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-02', 'Commercial Negotiation in Banking and Insurance (Lyon 3)', 'Առևտրային բանակցություններ բանկային և ապահովագրական ոլորտում (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-03', 'Business Plan / Finance (Lyon 3)', 'Բիզնես պլան / Ֆինանսներ (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-04', 'Financial Policy and Management (Lyon 3)', 'Ֆինանսական քաղաքականություն և կառավարում (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-05', 'French (4, Semester 2)', 'Ֆրանսերեն (4, 2-րդ կիսամյակ)', 2),
    gradebookCourse('finance-y4-s2-06', 'Service Operations Analysis', 'Ծառայությունների մատուցման ուսումնասիրություն և վերլուծություն', 2),
    gradebookCourse('finance-y4-s2-07', 'Commercial Prospecting Projects', 'Առևտրային ներգրավման նախագծեր', 2),
    gradebookCourse('finance-y4-s2-08', 'Financing Techniques in Banking and Insurance', 'Ֆինանսավորման մեթոդներ բանկային և ապահովագրական ոլորտում', 2),
    gradebookCourse('finance-y4-s2-09', 'Supervised Company Placement', 'Ղեկավարվող պրակտիկա ձեռնարկությունում', 10)
  ])
]);

addGradebookYear('management', 4, [
  gradebookSemester('management-y4-s1', 'Semester 1 · Modules 4.1–4.3', '1-ին կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('management-y4-s1-01', 'Cost Analysis (Lyon 3)', 'Ծախսերի վերլուծություն (Լիոն 3)', 5),
    gradebookCourse('management-y4-s1-02', 'Financial Analysis: Synthesis Documents', 'Ֆինանսական վերլուծություն․ ամփոփիչ փաստաթղթեր', 4),
    gradebookCourse('management-y4-s1-03', 'Banking and Financial Markets', 'Բանկ և ֆինանսական շուկաներ', 4),
    gradebookCourse('management-y4-s1-04', 'French (4, Semester 1)', 'Ֆրանսերեն (4, 1-ին կիսամյակ)', 3),
    gradebookCourse('management-y4-s1-05', 'English (4)', 'Անգլերեն (4)', 3),
    gradebookCourse('management-y4-s1-06', 'Introduction to Audit', 'Աուդիտի հիմունքներ', 4),
    gradebookCourse('management-y4-s1-07', 'Project Management', 'Նախագծերի կառավարում', 4),
    gradebookCourse('management-y4-s1-08', 'Information Systems and Quality Management', 'Տեղեկատվական համակարգեր և որակի կառավարում', 3)
  ]),
  gradebookSemester('management-y4-s2', 'Semester 2 · Modules 4.4–4.6', '2-րդ կիսամյակ · Մոդուլներ 4.4–4.6', [
    gradebookCourse('management-y4-s2-01', 'Business Plan / Management (Lyon 3)', 'Բիզնես պլան / Կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-02', 'Financial Policy and Management (Lyon 3)', 'Ֆինանսական քաղաքականություն և կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-03', 'Banking and Individuals', 'Բանկ և մասնավոր անձինք', 4),
    gradebookCourse('management-y4-s2-04', 'French (4, Semester 2)', 'Ֆրանսերեն (4, 2-րդ կիսամյակ)', 4),
    gradebookCourse('management-y4-s2-05', 'Industrial Economics (Lyon 3)', 'Արդյունաբերական տնտեսագիտություն (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-06', 'Strategic Management (Lyon 3)', 'Ռազմավարական կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-07', 'International Economics', 'Միջազգային տնտեսագիտություն', 3),
    gradebookCourse('management-y4-s2-08', 'Internship Report', 'Պրակտիկայի հաշվետվություն', 3)
  ])
]);

addGradebookYear('marketing', 4, [
  gradebookSemester('marketing-y4-s1', 'Semester 1 · Modules 1–3', '1-ին կիսամյակ · Մոդուլներ 1–3', [
    gradebookCourse('marketing-y4-s1-01', 'Merchandising (Lyon 3)', 'Մերչենդայզինգ (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s1-02', 'Marketing Plan (Lyon 3)', 'Մարքեթինգային պլան (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s1-03', 'Digital Marketing Fundamentals', 'Թվային մարքեթինգի հիմունքներ', 5),
    gradebookCourse('marketing-y4-s1-04', 'Content Marketing and Marketing Psychology', 'Քոնթենթ մարքեթինգ և մարքեթինգի հոգեբանություն', 4),
    gradebookCourse('marketing-y4-s1-05', 'Project Management', 'Նախագծերի կառավարում', 3),
    gradebookCourse('marketing-y4-s1-06', 'Information Systems and Quality Management', 'Տեղեկատվական համակարգեր և որակի կառավարում', 2),
    gradebookCourse('marketing-y4-s1-07', 'AI Applied to Professional Activities', 'Արհեստական բանականությունը մասնագիտական գործունեության մեջ', 2),
    gradebookCourse('marketing-y4-s1-08', 'English', 'Անգլերեն', 1),
    gradebookCourse('marketing-y4-s1-09', 'French', 'Ֆրանսերեն', 3)
  ]),
  gradebookSemester('marketing-y4-s2', 'Semester 2 · Modules 4–7', '2-րդ կիսամյակ · Մոդուլներ 4–7', [
    gradebookCourse('marketing-y4-s2-01', 'Sales Techniques (Lyon 3)', 'Վաճառքի տեխնիկաներ (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s2-02', 'Business and Crisis Communication (Lyon 3)', 'Բիզնես և ճգնաժամային հաղորդակցություն (Լիոն 3)', 4),
    gradebookCourse('marketing-y4-s2-03', 'Digital Performance / Marketing Performance', 'Թվային և մարքեթինգային արդյունավետություն', 5),
    gradebookCourse('marketing-y4-s2-04', 'Strategic Management (Lyon 3)', 'Ռազմավարական կառավարում (Լիոն 3)', 3),
    gradebookCourse('marketing-y4-s2-05', 'Business Plan (Lyon 3)', 'Բիզնես պլան (Լիոն 3)', 4),
    gradebookCourse('marketing-y4-s2-06', 'Industrial Economics (Lyon 3)', 'Արդյունաբերական տնտեսագիտություն (Լիոն 3)', 2),
    gradebookCourse('marketing-y4-s2-07', 'International Economics', 'Միջազգային տնտեսագիտություն', 2),
    gradebookCourse('marketing-y4-s2-08', 'French', 'Ֆրանսերեն', 2),
    gradebookCourse('marketing-y4-s2-09', 'Professional Internship', 'Մասնագիտական պրակտիկա', 3)
  ])
]);

// Reusable blocks for years/faculties whose official Moodle/plan data has not
// yet been added. These are labels only; they do not imply an official course list.
const gradebookGenericBlockTemplates = [
  { id: 'semester-1', names: ['Semester 1', '1-ին կիսամյակ', '1-й семестр', 'Semestre 1'], courses: [] },
  { id: 'semester-2', names: ['Semester 2', '2-րդ կիսամյակ', '2-й семестр', 'Semestre 2'], courses: [] },
  { id: 'module-1', names: ['Module 1', 'Մոդուլ 1', 'Модуль 1', 'Module 1'], courses: [] },
  { id: 'module-2', names: ['Module 2', 'Մոդուլ 2', 'Модуль 2', 'Module 2'], courses: [] },
  { id: 'electives', names: ['Elective block', 'Կամընտրական բլոկ', 'Блок по выбору', 'Bloc optionnel'], courses: [] },
  { id: 'custom-block', names: ['Other block', 'Այլ բլոկ', 'Другой блок', 'Autre bloc'], courses: [] }
];

// Editable default component weights for the weighted gradebook. The public
// UFAR study-plan files list ECTS credits but do not publish exam-component
// weights, so 40/60 is a project default/example, not an official UFAR rule.
// Override `assessmentWeights` on any individual course to match its syllabus.
const gradebookDefaultAssessmentWeights = [40, 60];
for (const faculty of gradebookFacultyCatalog) {
  for (const blocks of Object.values(faculty.years || {})) {
    for (const block of blocks) {
      for (const course of block.courses || []) {
        if (!Array.isArray(course.assessmentWeights)) {
          course.assessmentWeights = gradebookDefaultAssessmentWeights.slice();
        }
      }
    }
  }
}
