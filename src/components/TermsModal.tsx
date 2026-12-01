import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPrivacy?: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onOpenPrivacy }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#000000]/75 overflow-y-auto">
      <div className="bg-[#FFFFFF] w-full max-w-3xl rounded-3xl border border-[#DCE4F0] overflow-hidden flex flex-col max-h-[90vh] text-right font-google-body text-[#000000]">
        {/* Modal Header */}
        <div className="bg-[#FFFFFF] px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between shrink-0">
          <div>
            <div className="font-google-heading text-[11px] font-medium uppercase tracking-widest text-[#64748B] mb-1">
              LEGAL // TERMS OF SERVICE
            </div>
            <h3 className="font-google-heading font-semibold text-xl sm:text-2xl text-[#000000]">
              תנאי שימוש והשתתפות בתוכנית
            </h3>
            <p className="text-xs text-[#64748B] font-google-body mt-0.5">
              תוכנית שגרירי הסטודנטים 2026 בישראל • גרוניטק בע&quot;מ בשיתוף Google
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#F0F4FA] text-[#64748B] hover:text-[#000000] transition-colors cursor-pointer"
            aria-label="סגירה"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Terms Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-5 text-sm leading-relaxed text-[#334155]">
          {/* Section 1 */}
          <div className="bg-[#F0F4FA] p-5 rounded-2xl border border-[#DCE4F0] space-y-2">
            <h4 className="font-google-heading font-semibold text-[#000000] text-base">
              1. מבוא והגדרת הצדדים
            </h4>
            <p>
              ברוכים הבאים לתוכנית שגרירי הסטודנטים של Google בישראל (2026). התוכנית מופעלת ומנוהלת בישראל על ידי <strong>גרוניטק בע&quot;מ</strong> (להלן: &quot;החברה&quot; או &quot;מנהלת התוכנית&quot;) עבור חברת Google.
            </p>
            <p className="text-xs text-[#64748B]">
              הגשת מועמדות לתוכנית ומילוי השאלון מהווים הסכמה מלאה ומפורשת לתנאי שימוש אלה, וכן להוראות{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPrivacy?.();
                }}
                className="text-[#3186FF] underline hover:text-[#000000] inline font-medium cursor-pointer"
              >
                מדיניות הפרטיות
              </button>{' '}
              של התוכנית.
            </p>
          </div>

          {/* Section 2 */}
          <div className="bg-[#F0F4FA] p-5 rounded-2xl border border-[#DCE4F0] space-y-2">
            <h4 className="font-google-heading font-semibold text-[#000000] text-base">
              2. תנאי סף וכשירות להגשת מועמדות
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-[#334155]">
              <li>המועמדות פתוחה לסטודנטים וסטודנטיות פעילים לתואר ראשון (משנה ב&apos; ומעלה) במוסד לימודים אקדמי מוכר בישראל (אוניברסיטה או מכללה).</li>
              <li>המועמד/ת מצהיר/ה כי כל הפרטים, הקישורים והמידע שנמסרו בשאלון הינם אמיתיים, מלאים ומדויקים.</li>
              <li>מסירת פרטים כוזבים או מטעים תביא לפסילה מיידית של המועמדות.</li>
              <li>הקבלה לתוכנית הינה אישית, על בסיס הליך מיון תחרותי, ונתונה לשיקול דעתה הבלעדי של מנהלת התוכנית.</li>
            </ul>
          </div>

          {/* Section 3 */}
          <div className="bg-[#F0F4FA] p-5 rounded-2xl border border-[#DCE4F0] space-y-2">
            <h4 className="font-google-heading font-semibold text-[#000000] text-base">
              3. אחסון המידע במערכות גרוניטק ומדיניות מחיקה תוך 60 יום
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <p>
                <strong>אחסון בסביבות מנוהלות:</strong> כל המידע הנמסר על ידכם נשמר ומעובד באופן מאובטח במערכות המידע המנוהלות של <strong>גרוניטק בע&quot;מ</strong> (לרבות מסד נתונים מאובטח ומערכת CRM ארגונית מוגנת ב-MFA), ואינו מועבר לצדדים שלישיים לצרכים מסחריים.
              </p>
              <p className="p-3.5 rounded-xl bg-[#FFFFFF] border border-[#3186FF] text-[#000000] font-medium">
                <strong>מחיקת נתונים למועמדים שלא התקבלו:</strong> לשמירה מלאה על פרטיותכם ובהתאם לדין, פרטיהם וכלל הנתונים של מועמדים שלא יתקבלו לנבחרת השגרירים <strong>יימחקו ויבוערו לחלוטין ממערכות גרוניטק בתוך 60 ימים</strong> ממועד סיום הליך המיון.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="bg-[#F0F4FA] p-5 rounded-2xl border border-[#DCE4F0] space-y-2">
            <h4 className="font-google-heading font-semibold text-[#000000] text-base">
              4. זכויות, הטבות והתנהלות שגרירים
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-[#334155]">
              <li>ההטבות המוענקות במסגרת התוכנית (לרבות מנוי Gemini לסטודנטים, השתתפות בסמינרים, גישה ל-Google Campus וערכות שגריר) הינן אישיות ואינן ניתנות להעברה או למכירה.</li>
              <li>ההשתתפות בתוכנית נעשית בהתנדבות כחלק מפעילות סטודנטיאלית קהילתית, ואינה יוצרת יחסי עובד-מעביד בין השגריר לבין גרוניטק או Google.</li>
              <li>השגרירים מתחייבים לייצג את הקהילה האקדמית בכבוד, בהתאם לקוד האתיקה והנחיות הפעילות של Google.</li>
            </ul>
          </div>

          {/* Section 5 */}
          <div className="bg-[#F0F4FA] p-5 rounded-2xl border border-[#DCE4F0] space-y-2">
            <h4 className="font-google-heading font-semibold text-[#000000] text-base">
              5. שינויים בתוכנית וסמכות שיפוט
            </h4>
            <p className="text-xs sm:text-sm">
              מנהלת התוכנית שומרת לעצמה את הזכות לעדכן את תנאי התוכנית, לוחות הזמנים ומערך ההכשרות מעת לעת. על תנאי שימוש אלה יחולו אך ורק דיני מדינת ישראל, וסמכות השיפוט הבלעדית בכל מחלוקת נתונה לבתי המשפט המוסמכים במחוז תל אביב-יפו.
            </p>
            <p className="text-xs text-[#64748B] pt-2 border-t border-[#DCE4F0]">
              לשאלות ובירורים:{' '}
              <a
                href="mailto:Google.ambassadors@grunitech.com"
                className="text-[#3186FF] hover:text-[#000000] underline font-semibold"
              >
                <bdi dir="ltr">Google.ambassadors@grunitech.com</bdi>
              </a>{' '}
              | גרוניטק בע&quot;מ, ישראל.
            </p>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#FFFFFF] px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between shrink-0">
          <span className="text-xs text-[#64748B]">
            תאריך עדכון: נובמבר 2026
          </span>
          <button
            onClick={onClose}
            className="bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] px-6 py-2 rounded-full font-google-heading text-xs font-semibold transition-colors cursor-pointer"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};
