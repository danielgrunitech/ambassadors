import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({ isOpen, onClose }) => {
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 overflow-y-auto">
      <div className="bg-[#FFFFFF] w-full max-w-3xl rounded-[2px] border border-[#000000] overflow-hidden flex flex-col max-h-[90vh] text-right font-google-body text-[#000000]">
        {/* Modal Header */}
        <div className="bg-[#000000] text-[#FFFFFF] px-6 py-5 border-b border-black/15 flex items-center justify-between shrink-0">
          <div>
            <div className="text-xs font-google-body text-[#F0F4FA]/70 mb-1">
              תוכנית שגרירי הסטודנטים 2026 בישראל • גרוניטק בע"מ
            </div>
            <h3 className="font-poster text-2xl sm:text-3xl text-[#FFFFFF] leading-[0.95]">
              הצהרת נגישות
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-[2px] bg-white/10 hover:bg-[#3186FF] text-[#FFFFFF] transition-colors cursor-pointer"
            aria-label="סגירה"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Policy Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-5 text-sm leading-relaxed text-[#000000] bg-[#FFFFFF]">
          {/* Section 1: Introduction */}
          <div className="bg-[#F0F4FA] p-5 rounded-[2px] border border-black/15 space-y-2">
            <h4 className="font-google-heading font-bold text-[#000000] text-base">
              1. מבוא ומחויבות לנגישות
            </h4>
            <p>
              גרוניטק בע"מ ומנהלת תוכנית שגרירי Google בישראל רואות חשיבות עליונה בהנגשת שירותיהן הדיגיטליים עבור אנשים עם מוגבלות. אנו פועלים ללא הרף כדי להבטיח כי האתר יהיה נגיש, שוויוני ונוח לשימוש עבור כלל הסטודנטים והמועמדים, בהתאם לחוק שוויון זכויות לאנשים עם מוגבלות, התשנ"ח-1998 ותקנותיו.
            </p>
            <p className="text-xs text-[#64748B]">
              האתר מותאם לתקן הישראלי ת"י 5568 ברמת AA, המבוסס על הנחיות הנגישות הבינלאומיות של ארגון W3C (תקן WCAG 2.1).
            </p>
          </div>

          {/* Section 2: Adjustments implemented */}
          <div className="bg-[#F0F4FA] p-5 rounded-[2px] border border-black/15 space-y-2">
            <h4 className="font-google-heading font-bold text-[#000000] text-base">
              2. התאמות הנגישות שבוצעו באתר
            </h4>
            <ul className="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-[#000000]">
              <li><strong>ניווט מקלדת מלא:</strong> ניתן לנווט בכל חלקי האתר והטופס באמצעות המקלדת (מקש Tab למעבר קדימה, Shift+Tab למעבר אחורה, Enter ו-Space להפעלה, ומקש Escape לסגירת חלונות ומודלים).</li>
              <li><strong>ניגודיות חזותית:</strong> שימוש ביחסי ניגודיות צבעים מחמירים לקריאות אופטימלית.</li>
              <li><strong>התאמה לקוראי מסך:</strong> האתר נבנה בתגיות סמנטיות מובנות (Semantic HTML5) ומאפייני ARIA המספקים מידע ברור לתוכנות הקראת מסך (Screen Readers).</li>
              <li><strong>הגדלת תצוגה (Zoom):</strong> תמיכה בהגדלת תצוגת הדפדפן עד 200% ללא פגיעה במבנה התוכן או בפונקציונליות הטופס.</li>
              <li><strong>טפסים נגישים:</strong> שדות טופס ההרשמה מלווים בתוויות ברורות (Labels), הודעות שגיאה מפורשות והנחיות מילוי נגישות.</li>
            </ul>
          </div>

          {/* Section 3: Third party components */}
          <div className="bg-[#F0F4FA] p-5 rounded-[2px] border border-black/15 space-y-2">
            <h4 className="font-google-heading font-bold text-[#000000] text-base">
              3. שירותים ורכיבי צד שלישי
            </h4>
            <p className="text-xs sm:text-sm">
              במסגרת הגשת המועמדות מתבקשים המועמדים לצרף קישור לצפייה בסרטון היכרות שהועלה על ידם לשירותי ענן חיצוניים (כגון YouTube, Google Drive או Loom). פלטפורמות אלו תומכות בכתוביות אוטומטיות ובהנגשת וידאו, אך אינן בשליטתנו הבלעדית. מועמד/ת הנתקל/ת בקושי בהגשת סרטון או מעדיף/ה חלופה נגישה מוזמן/ת לפנות אלינו ישירות.
            </p>
          </div>

          {/* Section 4: Contact and Coordinator */}
          <div className="bg-[#F0F4FA] p-5 rounded-[2px] border border-black/15 space-y-2">
            <h4 className="font-google-heading font-bold text-[#000000] text-base">
              4. פניות בנושאי נגישות ורכז/ת הנגישות
            </h4>
            <p className="text-xs sm:text-sm">
              למרות מאמצינו להנגיש את כלל חלקי האתר, ייתכן ויתגלו חלקים או עמודים שטרם הונגשו במלואם. אם נתקלתם בבעיית נגישות, תקלה או שיש לכם הצעה לשיפור, נשמח אם תיידעו אותנו ונעשה כל שביכולתנו לפתור את הבעיה בהקדם:
            </p>
            <div className="p-3.5 rounded-[2px] bg-[#FFFFFF] border border-black/15 space-y-1 text-xs text-[#000000]">
              <p>• <strong>גורם אחראי:</strong> מנהלת תוכנית שגרירי Google בישראל, גרוניטק בע"מ</p>
              <p>• <strong>כתובת:</strong> גרוניטק בע"מ, ישראל</p>
              <p>• <strong>פניות נגישות בדוא"ל:</strong>{' '}
                <a
                  href="mailto:Google.ambassadors@grunitech.com"
                  className="text-[#3186FF] hover:text-[#000000] underline font-medium"
                >
                  <bdi dir="ltr">Google.ambassadors@grunitech.com</bdi>
                </a>{' '}
                (פניות יטופלו בהקדם ובהתאם לדרישות החוק).
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#F0F4FA] px-6 py-4 border-t border-black/15 flex items-center justify-between shrink-0">
          <span className="text-xs text-[#64748B]">
            תאריך עדכון הצהרת הנגישות: נובמבר 2026
          </span>
          <button
            onClick={onClose}
            className="bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] px-6 py-2 rounded-[2px] font-google-heading text-xs font-bold transition-colors cursor-pointer"
          >
            סגור
          </button>
        </div>
      </div>
    </div>
  );
};
