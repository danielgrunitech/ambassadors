import { Persona, FaqItem } from '../types';

export const ISRAELI_INSTITUTIONS = [
  "אוניברסיטת תל אביב",
  "אוניברסיטת רייכמן",
  "הטכניון - מכון טכנולוגי לישראל",
  "האוניברסיטה העברית בירושלים",
  "אוניברסיטת בן-גוריון בנגב",
  "אוניברסיטת בר-אילן",
  "אוניברסיטת חיפה",
  "אוניברסיטת אריאל בשומרון",
  "האוניברסיטה הפתוחה",
  "המכון הטכנולוגי חולון (HIT)",
  "המכללה האקדמית תל אביב-יפו",
  "מכללת אפקה להנדסה",
  "שנקר - הנדסה. עיצוב. אמנות",
  "המסלול האקדמי המכללה למינהל",
  "המרכז האקדמי רופין",
  "מוסד לימודים אחר..."
];

export const STUDY_YEARS = [
  "שנה ב'",
  "שנה ג'",
  "שנה ד'",
  "אחר"
];

export const DIGITAL_PLATFORMS = [
  "LinkedIn",
  "TikTok",
  "Instagram",
  "YouTube",
  "GitHub",
  "בלוג אישי",
  "אתר אישי",
  "אחר"
];

export const AI_USAGE_FREQUENCIES = [
  "כל יום",
  "כמה פעמים בשבוע",
  "מדי פעם",
  "כמעט לא"
];

export const GOOGLE_AI_TOOLS = [
  "Gemini",
  "NotebookLM",
  "Google AI Studio",
  "Gemini ב-Workspace (Docs / Gmail)",
  "אחר",
  "עדיין לא יצא לי להשתמש"
];

export const ATTENDANCE_OPTIONS = [
  "כן",
  "לא בטוח/ה",
  "לא"
];

export const FIELDS_OF_STUDY = [
  "מדעי המחשב / הנדסת תוכנה",
  "מדעי הנתונים ו-AI (Data Science)",
  "הנדסת חשמל / מחשבים",
  "מערכות מידע",
  "הנדסת תעשייה וניהול",
  "הנדסה (מכונות / ביו-רפואית / אזרחית / חומרים)",
  "מנהל עסקים / שיווק / יזמות",
  "כלכלה וחשבונאות",
  "משפטים / ממשל ומדיניות ציבורית",
  "תקשורת, עיצוב ו-UI/UX",
  "פסיכולוגיה / מדעי המוח",
  "מדעי החברה והרוח",
  "מדעי החיים / ביולוגיה / כימיה",
  "רפואה ומדעי הבריאות",
  "חינוך והוראה",
  "אדריכלות",
  "תחום לימודים אחר..."
];

export const STRENGTH_OPTIONS = [
  { id: 'speaking', label: 'עמידה מול קהל והעברת הרצאות / סדנאות' },
  { id: 'organizing', label: 'ארגון והפקת אירועים, מיטאפים והאקתונים' },
  { id: 'coding', label: 'פיתוח Hands-on, שימוש ב-APIs וקוד' },
  { id: 'content', label: 'יצירת תוכן וידאו, פוסטים ומדיה חברתית' },
  { id: 'community', label: 'בניית קהילות וחיבור בין סטודנטים' },
  { id: 'prompting', label: 'מומחיות ב-Prompt Engineering ו-AI Tools' }
];

export const TECHNICAL_SKILL_OPTIONS = [
  "Gemini Web / Advanced",
  "Google AI Studio / Gemini API",
  "Python",
  "JavaScript / TypeScript",
  "Prompt Engineering",
  "Git / GitHub",
  "Canva / Figma",
  "ניהול קהילות (Discord / WhatsApp / LinkedIn)"
];

export const PERSONAS: Persona[] = [
  {
    id: 'ai-enthusiast',
    title: 'חובב/ת ויוצר/ת ה-AI',
    subtitle: 'The AI Enthusiast',
    badge: 'בנייה ויצירה ב-AI',
    iconName: 'Sparkles',
    points: [
      'מרגישים בנוח לבנות, ליצור ולהשתמש במגוון כלי AI',
      'סקרנים לחקור כלים, פונקציות ופיתוחים חדשים לפני כולם',
      'בינה מלאכותית לא מפחידה אתכם — היא מרגשת וכלי עוצמתי לעשייה'
    ],
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    bgLight: 'bg-[#E8F0FE]'
  },
  {
    id: 'creative-thinker',
    title: 'החושב/ת היצירתי/ת',
    subtitle: 'The Creative Thinker',
    badge: 'חשיבה מקורית',
    iconName: 'Lightbulb',
    points: [
      'רואים הזדמנויות ופתרונות במקומות שאחרים רואים רק מגבלות',
      'ממציאים רעיונות ושימושים חדשים שאף אחד עדיין לא חשב עליהם',
      'לא רק עוקבים אחרי טרנדים ב-AI — מתחילים אותם בקמפוס'
    ],
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    bgLight: 'bg-[#FEF7E0]'
  },
  {
    id: 'communicator',
    title: 'יוצר/ת התוכן והמחבר/ת',
    subtitle: 'The Communicator',
    badge: 'יצירת תוכן והשפעה',
    iconName: 'Megaphone',
    points: [
      'יודעים ליצור תוכן סוחף ברשתות (LinkedIn, Instagram ועוד)',
      'שמחים לחלוק טיפים, תובנות והדרכות — כמעט כמו Influencer בקמפוס',
      'אוהבים לחבר בין אנשים ולהפוך רעיונות מורכבים לפשוטים ונגישים'
    ],
    gradient: 'from-emerald-600 via-teal-600 to-cyan-600',
    bgLight: 'bg-[#E6F4EA]'
  },
  {
    id: 'impact-maker',
    title: 'יוצר/ת האימפקט',
    subtitle: 'The Impact Maker',
    badge: 'מנהיגות ועשייה',
    iconName: 'Rocket',
    points: [
      'לא רק משתתפים באירועים — יוזמים ומניעים תהליכים בעצמכם',
      'מזהים צרכים אמיתיים בקמפוס ומשפרים את חוויית הסטודנטים',
      'מחויבים להשאיר את הקמפוס והסביבה הטכנולוגית טובה יותר'
    ],
    gradient: 'from-purple-600 via-pink-600 to-rose-500',
    bgLight: 'bg-[#F3E8FD]'
  }
];

export interface ProgramBenefit {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  description: string;
  details: string[];
  link?: {
    url: string;
    text: string;
  };
}

export const PROGRAM_BENEFITS: ProgramBenefit[] = [
  {
    id: 'gemini-advanced',
    title: 'מנוי Gemini Pro',
    subtitle: 'Gemini Pro & AI Workshops',
    badge: 'מנוי Gemini Pro',
    badgeColor: 'bg-blue-100 text-[#346BF1]',
    description: 'גישה למנוי Gemini Pro ועדכונים שוטפים על פיצ\'רים חדשים, לצד סדנאות עומק על כלי AI השונים של גוגל',
    details: []
  },
  {
    id: 'certification',
    title: 'מיתוג אישי, טייטל ותעודה מ-Google',
    subtitle: 'Official Title & Certificate',
    badge: 'מקפצה לקריירה',
    badgeColor: 'bg-amber-100 text-amber-800',
    description: '',
    details: [
      'טייטל רשמי ל-LinkedIn ולקורות החיים: Google Student Ambassador',
      'תעודת הוקרה רשמית מטעם Google'
    ]
  },
  {
    id: 'weekly-seminars',
    title: '5 מפגשי מאסטר-קלאס',
    subtitle: '5 Masterclasses',
    badge: 'הכשרות ממוקדות',
    badgeColor: 'bg-purple-100 text-purple-800',
    description: '5 מפגשי תוכן והכשרה מרוכזים במשרדי Google / אונליין, פעם בחודש, בהנחיית מומחים בתעשייה ויוצרי התוכן המובילים בישראל',
    details: []
  },
  {
    id: 'surprises-and-access',
    title: 'צוותי קמפוס והובלת שטח',
    subtitle: 'Campus Pods & Field Impact',
    badge: 'לא פועלים לבד',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    description: 'לא רק יוצרים תוכן מול המסך - מובילים שינוי אמיתי באוניברסיטה יחד עם צוות השגרירים של הקמפוס שלכם.',
    details: [
      'הובלת אירוע שטח משותף אחד בקמפוס בסמסטר',
      'העלאת תוכן שבועי אחד שמנגיש פתרונות אמיתיים לחיי הסטודנטים'
    ]
  }
];

export const ELIGIBILITY_POINTS = [
  "סטודנט/ית פעיל/ה לתואר ראשון משנה ב' ומעלה באוניברסיטה או מכללה מוכרת בישראל.",
  "פתוח לכלל הפקולטות — טכנולוגיות ולא-טכנולוגיות (הנדסה, מדמ\"ח, משפטים, מדעי החברה, רוח, מנהל עסקים, רפואה ועוד).",
  "סקרנות ל-AI, חיבור חברתי בקמפוס ונוכחות טבעית ברשתות החברתיות (אינסטגרם, טיקטוק, לינקדאין).",
  "נכונות לספרינט ממוקד של 15 שבועות בסמסטר ב' (מרץ עד סוף יוני 2027) — שמסתיים לפני תקופת המבחנים.",
  "זמינות למפגש הכשרה חודשי (משרדי Google/אונליין), העלאת תוכן אחד בשבוע והובלת אירוע קמפוס אחד בצוות.",
  "צירוף סרטון וידאו קצר (עד 2 דקות) עם הצגה עצמית והדגמה פרקטית של טיפ או שימוש בכל כלי AI של Google לסטודנטים."
];

export const WHAT_SETS_YOU_APART = [
  "מדברים בשפה של סטודנטים: איך עוזרים לחברים ללימודים עם סיכום מאמרים, הצלת עבודה ברגע האחרון או קוד.",
  "אוהבים ליצור תוכן קליל ופרקטי, להדריך ולחבר בין אנשים בקמפוס (אין צורך בעשרות אלפי עוקבים!).",
  "רצון לעבוד כחלק מצוות קמפוס ולהרים יחד מהלכי שטח ותוכן.",
  "שאיפה לבלוט לקראת משרות הקיץ עם טייטל רשמי ב-LinkedIn וניסיון מעשי.",
  "יוזמה עצמאית — רצון להפוך כלי AI מתקדמים לחלק בלתי נפרד מחיי הלימודים בקמפוס."
];

export const PROGRAM_STEPS = [
  {
    step: '01',
    title: 'סרטון היכרות קצר (עד 2 דקות)',
    description: 'הצגה עצמית קצרה והדגמה פרקטית של טיפ או שימוש חכם בכל כלי AI של Google שעוזר לסטודנטים בלימודים.'
  },
  {
    step: '02',
    title: 'שאלון קצר (לוקח 3 דקות)',
    description: 'מילוי שאלון היכרות מקוון וצירוף הקישור לסרטון. תהליך המיון קצר, מהיר וללא ראיונות או מרכזי הערכה מתישים!'
  },
  {
    step: '03',
    title: 'כניסה לנבחרת וכנס פתיחה במרץ',
    description: 'קבלה לנבחרת Google Student Ambassadors בישראל ואירוע פתיחה חגיגי במשרדי Google תל אביב.'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'eligibility',
    question: 'אני לא לומד/ת מדעי המחשב או הנדסה, זה מתאים לי?',
    answer: 'לגמרי כן! התוכנית מיועדת לסטודנטים לתואר ראשון (משנה ב\' ומעלה) מכלל הפקולטות - משפטים, מדעי החברה, רוח, עסקים, רפואה ועוד. הכלים של Google משנים את חוקי המשחק בכל תואר.'
  },
  {
    category: 'general',
    question: 'האם מדובר במשרה או בהעסקה ב-Google?',
    answer: 'לא. השגרירים אינם עובדים של Google, אלא משתתפים בתוכנית הכשרה והובלה קהילתית רשמית בחסות Google. אתם מקבלים כלים, ידע, מנוי Gemini Pro וליווי מקצועי ומיישמים אותם בקמפוס - ללא יחסי עובד-מעביד וללא התחייבות למשרה.'
  },
  {
    category: 'time',
    question: 'כמה זמן זה דורש? זה יפגע לי בתקופת המבחנים?',
    answer: 'התוכנית בנויה בדיוק סביב הלו"ז האקדמי: תוכנית ממוקדת של 15 שבועות בסמסטר ב\' (מרץ עד סוף יוני 2027) שמסתיים לפני מבחני סוף השנה. הדרישה כוללת מפגש הכשרה חודשי (5 מפגשים סה"כ), העלאת תוכן אחד בשבוע כדי לעודד שימוש בכלי Google, והובלת אירוע קמפוס אחד בלבד לאורך הסמסטר יחד עם הצוות.'
  },
  {
    category: 'eligibility',
    question: 'אין לי עשרות אלפי עוקבים ברשתות, יש לי סיכוי?',
    answer: 'בהחלט! אנחנו לא מחפשים רק משפיעני ענק, אלא סטודנטים כריזמטיים עם נוכחות טבעית ברשתות החברתיות (אינסטגרם, טיקטוק, לינקדאין), חיבור חברתי לקמפוס ורצון ליצור תוכן מעניין ולעזור לחברים ללימודים.'
  },
  {
    category: 'general',
    question: 'אני צריך/ה לפעול לבד בקמפוס?',
    answer: 'ממש לא! נבחרת התוכנית כוללת מספר שגרירים שעובדים בצוותים לפי מוסד אקדמי, כך שיש לך גב, שותפים לחשיבה וצוות שמרים איתך יחד אירוע קמפוס אחד לאורך הסמסטר.'
  },
  {
    category: 'benefits',
    question: 'מה מקבלים בתוכנית ואיך נראית ההכשרה?',
    answer: 'מקבלים מנוי Gemini Pro ועדכונים שוטפים, 5 מפגשי מאסטר-קלאס (משרדי Google/אונליין) על Gemini, Gemini Notebook, Storytelling, פיצוח אלגוריתמים ואופטימיזציה ל-LinkedIn, אירוע פתיחה ואירוע סיום ב-Google תל אביב (הצגת Case Studies), טייטל רשמי ל-LinkedIn (Google Student Ambassador), תעודת הוקרה.'
  },
  {
    category: 'eligibility',
    question: 'איך מתבצע תהליך המיון? יש ראיונות?',
    answer: 'תהליך המיון קצר, ממלאים שאלון היכרות קצר (לוקח 3 דקות) ומצרפים קישור לסרטון וידאו קצר (עד 2 דקות) עם הצגה עצמית והדגמה פרקטית של טיפ או שימוש ב-Gemini או כלי AI אחר של Google.'
  },
  {
    category: 'general',
    question: 'האם ההשתתפות בתוכנית עולה כסף?',
    answer: 'לא. ההשתתפות בתוכנית אינה עולה כסף — התוכנית והכשרותיה מוענקות בחינם לחלוטין.'
  }
];
