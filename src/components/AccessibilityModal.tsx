import React from 'react';
import { X, Eye, CheckCircle2, ShieldCheck, Mail, Laptop } from 'lucide-react';
import { useAccessibleModal } from '../hooks/useAccessibleModal';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useAccessibleModal(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="accessibility-modal-title"
        tabIndex={-1}
        className="bg-[#0B0C0E] w-full max-w-3xl rounded-[2.25rem] shadow-2xl border border-white/10 overflow-hidden flex flex-col max-h-[90vh] text-right font-google-body text-white focus:outline-none"
      >
        {/* Google 4-Color Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] shrink-0" />

        {/* Modal Header */}
        <div className="bg-[#111215] px-6 py-5 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#131722] border border-[#3186FF]/30 flex items-center justify-center text-[#3186FF] shrink-0" aria-hidden="true">
              <Eye className="w-5 h-5" />
            </div>
            <div>
              <h3 id="accessibility-modal-title" className="font-google-heading font-black text-lg sm:text-xl text-white">
                הצהרת נגישות
              </h3>
              <p className="text-xs text-gray-400 font-google-body">
                תוכנית שגרירי הסטודנטים 2026 בישראל • גרוניטק בע&quot;מ
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
            aria-label="סגירה"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Policy Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6 text-sm leading-relaxed text-gray-300">
          {/* Section 1: Introduction */}
          <div className="bg-[#111215] p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-google-heading font-bold text-white text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#3186FF]" aria-hidden="true" />
              <span>1. מבוא ומחויבות לנגישות</span>
            </h4>
            <p>
              גרוניטק בע&quot;מ ומנהלת תוכנית שגרירי הסטודנטים של Google בישראל רואות חשיבות עליונה בהנגשת השירותים הדיגיטליים של התוכנית עבור אנשים עם מוגבלות, ופועלות לאפשר חוויית גלישה והרשמה שוויונית, מכבדת ונוחה לכלל הסטודנטים והמועמדים, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ&quot;ח-1998 ותקנותיו.
            </p>
            <p className="text-xs text-gray-400">
              האתר פותח בהתאם לעקרונות התקן הישראלי ת&quot;י 5568 ברמת AA ולהנחיות הנגישות הבינלאומיות WCAG 2.1 ברמה AA.
            </p>
          </div>

          {/* Section 2: Adjustments implemented */}
          <div className="bg-[#111215] p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-google-heading font-bold text-white text-base flex items-center gap-2">
              <Laptop className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>2. התאמות הנגישות שבוצעו באתר</span>
            </h4>
            <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <strong>ניווט מקלדת מלא ודילוג לתוכן:</strong> ניתן לנווט בכל רכיבי האתר והשאלון באמצעות המקלדת בלבד (קישור &quot;דלג לתוכן הראשי&quot; בתחילת העמוד, מעבר עם Tab / Shift+Tab, הפעלה עם Enter / Space, ניווט חצים ברשימות בחירה ומחווני מיקוד ברורים).
              </li>
              <li>
                <strong>חלונות דיאלוג נגישים (Modals):</strong> חלונות שאלון ההרשמה והמידע המשפטי מוגדרים עם תפקידי ARIA תקניים (<code>role=&quot;dialog&quot;</code>, <code>aria-modal=&quot;true&quot;</code>), לכידת מיקוד פנימית בעת פתיחה, סגירה באמצעות מקש Escape והחזרת המיקוד לכפתור הפותח עם הסגירה.
              </li>
              <li>
                <strong>תמיכה בקוראי מסך (Screen Readers):</strong> מבנה HTML5 סמנטי בשפה העברית (<code>lang=&quot;he&quot; dir=&quot;rtl&quot;</code>), תוויות מקושרות לכל שדות הטופס (<code>htmlFor</code> / <code>id</code>), מצבי פתיחה/סגירה (<code>aria-expanded</code>), התראות שגיאה מפורשות (<code>role=&quot;alert&quot;</code> / <code>aria-invalid</code>) והסתרת רכיבים קישוטיים מקוראי מסך.
              </li>
              <li>
                <strong>ניגודיות, הגדלת תצוגה והפחתת תנועה:</strong> שמירה על ניגודיות גבוהה לקריאות מיטבית, תמיכה בהגדלת תצוגת הדפדפן עד 200% ללא פגיעה במבנה העמוד, וכיבוד הגדרת מערכת ההפעלה להפחתת אנימציות (<code>prefers-reduced-motion</code>).
              </li>
            </ul>
          </div>

          {/* Section 3: Third party components */}
          <div className="bg-[#111215] p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-google-heading font-bold text-white text-base flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" aria-hidden="true" />
              <span>3. שירותי צד שלישי וחלופות נגישות להגשת מועמדות</span>
            </h4>
            <p className="text-xs sm:text-sm">
              במסגרת הגשת המועמדות מתבקשים המועמדים לצרף קישור לסרטון היכרות קצר שהועלה על ידם לשירותי אחסון חיצוניים (כגון Google Drive, YouTube או TikTok), אשר אינם בשליטתנו הבלעדית. מועמד/ת הנתקל/ת בקושי בהגשת השאלון או בהעלאת הסרטון, או זקוק/ה לחלופה נגישה או התאמה אישית בתהליך המיון, מוזמן/ת לפנות אלינו ישירות ונספק מענה מותאם.
            </p>
          </div>

          {/* Section 4: Contact and Coordinator */}
          <div className="bg-[#111215] p-5 rounded-2xl border border-white/10 space-y-2">
            <h4 className="font-google-heading font-bold text-white text-base flex items-center gap-2">
              <Mail className="w-4 h-4 text-amber-400" aria-hidden="true" />
              <span>4. פניות בנושאי נגישות ורכז/ת הנגישות</span>
            </h4>
            <p className="text-xs sm:text-sm">
              אנו ממשיכים לפעול לשיפור מתמיד של נגישות האתר. אם נתקלתם בקושי בגלישה, בפער נגישות כלשהו, או אם אתם זקוקים לסיוע בהגשת המועמדות, נשמח שתפנו אלינו:
            </p>
            <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 space-y-1.5 text-xs text-gray-300">
              <p>• <strong>גורם אחראי:</strong> מנהלת תוכנית שגרירי Google בישראל, גרוניטק בע&quot;מ</p>
              <p>• <strong>פניות נגישות בדוא&quot;ל:</strong>{' '}
                <a
                  href="mailto:Google.ambassadors@grunitech.com"
                  className="text-[#3186FF] hover:text-[#5B9BFF] underline font-medium"
                >
                  <bdi dir="ltr">Google.ambassadors@grunitech.com</bdi>
                </a>
              </p>
              <p>• <strong>זמן טיפול:</strong> פניות בנושאי נגישות והתאמות מועמדות מטופלות בהקדם האפשרי ובהתאם להוראות הדין.</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#111215] px-6 py-4 border-t border-white/10 flex items-center justify-between shrink-0">
          <span className="text-xs text-gray-400">
            תאריך עדכון הצהרת הנגישות: דצמבר 2026
          </span>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#3186FF] hover:bg-[#2563EB] text-white px-6 py-2 rounded-full font-google-heading text-xs font-bold transition-all cursor-pointer active:scale-95"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};
