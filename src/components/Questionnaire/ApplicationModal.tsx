import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  Video,
  Send,
  Maximize2,
  Minimize2,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ApplicationFormData, SubmissionRecord } from '../../types';
import {
  ISRAELI_INSTITUTIONS,
  STUDY_YEARS,
  FIELDS_OF_STUDY,
  DIGITAL_PLATFORMS,
  AI_USAGE_FREQUENCIES,
  GOOGLE_AI_TOOLS,
  ATTENDANCE_OPTIONS
} from '../../data/content';
import {
  getDraft,
  saveDraft,
  saveSubmission,
  getMySubmission,
  clearMySubmission,
  INITIAL_FORM_DATA
} from '../../utils/storage';
import { CustomSelect } from './CustomSelect';
import { GeminiSparkle } from '../GeminiLogo';
import { useAccessibleModal } from '../../hooks/useAccessibleModal';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmissionSuccess: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

const TOTAL_STEPS = 3;

const STEP_DEFINITIONS = [
  { step: 1, title: '01', label: 'פרטים אישיים ו-AI', subtitle: 'פרטים אישיים ושימוש ב-AI' },
  { step: 2, title: '02', label: 'הרעיונות וההובלה', subtitle: 'הרעיונות, התוכן וההובלה שלכם' },
  { step: 3, title: '03', label: 'הפיץ\' ואישורים', subtitle: 'סרטון, זמינות ואישור תנאים' },
];

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  onClose,
  onSubmissionSuccess,
  onOpenPrivacy,
  onOpenTerms
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<ApplicationFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submittedRecord, setSubmittedRecord] = useState<SubmissionRecord | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [honeypot, setHoneypot] = useState<string>('');
  const formOpenTime = useRef<number>(Date.now());

  useEffect(() => {
    if (isOpen) {
      const existing = getMySubmission();
      if (existing) {
        setSubmittedRecord(existing);
        return;
      }
      const draft = getDraft();
      setFormData(draft);
      setSubmittedRecord(null);
      setCurrentStep(1);
      setHoneypot('');
      formOpenTime.current = Date.now();
    }
  }, [isOpen]);

  const handleModalClose = () => {
    if (isFullscreen) {
      setIsFullscreen(false);
    } else {
      onClose();
    }
  };

  const modalRef = useAccessibleModal(isOpen, handleModalClose);

  const handleChange = (field: keyof ApplicationFormData, value: any) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      saveDraft(updated);
      return updated;
    });

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const togglePlatform = (platform: string) => {
    setFormData((prev) => {
      const currentList = prev.preferredPlatforms || [];
      const updatedList = currentList.includes(platform)
        ? currentList.filter((p) => p !== platform)
        : [...currentList, platform];
      const updated = { ...prev, preferredPlatforms: updatedList };
      saveDraft(updated);
      return updated;
    });
    if (errors.preferredPlatforms) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.preferredPlatforms;
        return next;
      });
    }
  };

  const toggleGoogleAiTool = (tool: string) => {
    const noneOption = 'עדיין לא יצא לי להשתמש';
    setFormData((prev) => {
      const currentList = prev.googleAiToolsUsed || [];
      let updatedList: string[];
      if (tool === noneOption) {
        updatedList = currentList.includes(noneOption) ? [] : [noneOption];
      } else {
        const withoutNone = currentList.filter((t) => t !== noneOption);
        updatedList = withoutNone.includes(tool)
          ? withoutNone.filter((t) => t !== tool)
          : [...withoutNone, tool];
      }
      const updated = { ...prev, googleAiToolsUsed: updatedList };
      saveDraft(updated);
      return updated;
    });
    if (errors.googleAiToolsUsed) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.googleAiToolsUsed;
        return next;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'נא להזין שם מלא';
      const cleanId = (formData.idNumber || '').replace(/\D/g, '');
      if (!cleanId) {
        newErrors.idNumber = 'נא להזין מספר תעודת זהות';
      } else if (cleanId.length < 5 || cleanId.length > 9) {
        newErrors.idNumber = 'מספר תעודת זהות לא תקין (עד 9 ספרות)';
      }
      if (!formData.phone.trim()) {
        newErrors.phone = 'נא להזין מספר טלפון נייד';
      }
      if (!formData.email.trim()) {
        newErrors.email = 'נא להזין כתובת דוא"ל';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'כתובת דוא"ל אינה תקינה';
      }
      if (!formData.institution) newErrors.institution = 'נא לבחור מוסד לימודים';
      if (formData.institution === 'מוסד לימודים אחר...' && !formData.customInstitution?.trim()) {
        newErrors.customInstitution = 'נא לציין את שם מוסד הלימודים';
      }
      if (!formData.fieldOfStudy.trim()) {
        newErrors.fieldOfStudy = 'נא לבחור חוג / פקולטה';
      } else if (formData.fieldOfStudy === 'תחום לימודים אחר...' && !formData.customFieldOfStudy?.trim()) {
        newErrors.customFieldOfStudy = 'נא לציין את תחום הלימודים / התואר שלך';
      }
      if (!formData.hobbiesAndInterests.trim()) {
        newErrors.hobbiesAndInterests = 'ספרו לנו קצת על התחביבים ותחומי העניין שלכם!';
      }
      if (!formData.preferredPlatforms || formData.preferredPlatforms.length === 0) {
        newErrors.preferredPlatforms = 'נא לבחור לפחות פלטפורמה אחת שבה אתם אוהבים לשתף תוכן';
      }
      if (formData.preferredPlatforms?.includes('אחר') && !formData.customPlatform?.trim()) {
        newErrors.customPlatform = 'נא לציין היכן אתם אוהבים לפרסם תוכן';
      }
      if (!formData.linkedInUrl?.trim()) {
        newErrors.linkedInUrl = 'נא לצרף קישור לפרופיל LinkedIn';
      }
      if (!formData.aiUsageFrequency?.trim()) {
        newErrors.aiUsageFrequency = 'נא לבחור תדירות שימוש בכלי AI';
      }
      if (!formData.googleAiToolsUsed || formData.googleAiToolsUsed.length === 0) {
        newErrors.googleAiToolsUsed = 'נא לבחור לפחות אפשרות אחת';
      }
      if (!formData.bestStudyAiUse?.trim()) {
        newErrors.bestStudyAiUse = 'נא לספר בקצרה על שימוש ב-AI שעזר לכם בלימודים';
      }
    }

    if (step === 2) {
      if (!formData.canvasCampusProblem.trim()) {
        newErrors.canvasCampusProblem = 'נא לתאר את הבעיה בקמפוס ואת הפתרון בעזרת Gemini (אתגר 1)';
      }
      if (!formData.viralContentDescription.trim()) {
        newErrors.viralContentDescription = 'נא לפרט מה הפך את התוכן למוצלח ואיזה ערך הקהל קיבל (אתגר 2)';
      }
      if (!formData.communityLeadershipStory.trim()) {
        newErrors.communityLeadershipStory = 'נא לספר על יוזמה שהובלתם ולהציע רעיון לפעילות בקמפוס (אתגר 3)';
      }
      if (!formData.whyGoogleGeminiAmbassador.trim()) {
        newErrors.whyGoogleGeminiAmbassador = 'ספרו לנו למה אתם באמת רוצים להיות שגרירי Google (אתגר 4)';
      }
    }

    if (step === 3) {
      if (!formData.videoPitchUrl.trim()) {
        newErrors.videoPitchUrl = 'נא לצרף קישור לסרטון הפיץ\' (60–90 שניות)';
      }
      if (!formData.canAttendAllMeetings?.trim()) {
        newErrors.canAttendAllMeetings = 'נא לבחור תשובה לגבי ההשתתפות במפגשי התוכנית';
      }
      if (!formData.agreedToTerms) {
        newErrors.agreedToTerms = 'יש לאשר את תנאי התוכנית להגשת המועמדות';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < TOTAL_STEPS) {
        setCurrentStep(currentStep + 1);
        const modalContainer = document.getElementById('modal-scroll-area');
        if (modalContainer) modalContainer.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      const modalContainer = document.getElementById('modal-scroll-area');
      if (modalContainer) modalContainer.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Honeypot check: automated bots & scrapers fill hidden inputs
    if (honeypot.trim().length > 0) {
      console.warn('Bot detected via honeypot trap.');
      setIsSubmitting(false);
      onClose();
      return;
    }

    if (!validateStep(3)) return;

    setIsSubmitting(true);
    try {
      const record = await saveSubmission(formData);
      setSubmittedRecord(record);
      onSubmissionSuccess();

      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    } catch (err) {
      console.error('Submission failed', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-200 ${
        isFullscreen
          ? 'p-0 bg-white'
          : 'p-2 sm:p-4 md:p-6 bg-black/60 backdrop-blur-sm overflow-y-auto'
      }`}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-modal-title"
        tabIndex={-1}
        className={`bg-white font-google-body text-right flex flex-col transition-all duration-200 overflow-hidden focus:outline-none ${
          isFullscreen
            ? 'w-full h-full max-w-none max-h-none rounded-none border-0 shadow-none'
            : 'w-full max-w-4xl rounded-[2.25rem] shadow-2xl border border-gray-200 my-auto max-h-[94vh]'
        }`}
      >
        {/* Google Signature 4-Color Accent Top Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] shrink-0" />

        {/* Clean White Brand Header */}
        <div className="bg-white px-6 py-5 sm:px-8 sm:py-6 border-b border-gray-200 relative shrink-0">
          {/* Header Action Buttons (Fullscreen & Close) */}
          <div className="absolute top-4 left-4 sm:top-5 sm:left-6 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-gray-900 shadow-2xs transition-all text-xs font-google-heading font-medium cursor-pointer"
              title={isFullscreen ? 'חזרה לתצוגה רגילה' : 'הגדל למסך מלא'}
              aria-label={isFullscreen ? 'חזרה לתצוגה רגילה' : 'הגדל למסך מלא'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-gray-500" />
                  <span className="hidden sm:inline">תצוגה רגילה</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-[#1a73e8]" />
                  <span className="hidden sm:inline">מסך מלא</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-colors cursor-pointer"
              aria-label="סגירה"
              title="סגירה"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className={isFullscreen ? 'max-w-3xl mx-auto w-full pl-28 sm:pl-36' : 'pl-24 sm:pl-32'}>
            {/* Google Brand Identity Lockup */}
            <div className="flex items-center gap-3 mb-2 flex-wrap sm:flex-nowrap">
              <span className="font-google-heading font-bold text-gray-900 text-base sm:text-lg tracking-tight">
                Google Student Ambassador
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-google-heading font-bold bg-blue-50 text-[#1a73e8] border border-blue-200 shadow-2xs">
                <span>✦</span>
                <span>תוכנית השגרירים 2026 | ישראל</span>
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <h3 id="application-modal-title" className="text-xl sm:text-2xl font-google-heading font-black text-gray-900 tracking-tight">
                שאלון הגשת מועמדות
              </h3>
              <span className="text-xs text-gray-500 font-medium hidden sm:inline">
                • מחזור שגרירי הסטודנטים 2026
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-google-heading font-semibold bg-amber-50 text-amber-900 border border-amber-300">
                <span>⏱️</span>
                <span>דדליין: 1 בפברואר 2027</span>
              </span>
            </div>

            {/* Google Segmented Stepper */}
            {!submittedRecord && (
              <div className="mt-5">
                <div className="grid grid-cols-3 gap-2 text-center mb-2.5">
                  {STEP_DEFINITIONS.map((def) => {
                    const isPassed = currentStep > def.step;
                    const isCurrent = currentStep === def.step;
                    return (
                      <button
                        key={def.step}
                        type="button"
                        aria-current={isCurrent ? 'step' : undefined}
                        onClick={() => {
                          if (def.step < currentStep) setCurrentStep(def.step);
                        }}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-2xl transition-all text-xs font-google-heading font-semibold ${
                          isCurrent
                            ? 'bg-[#1a73e8] text-white shadow-md'
                            : isPassed
                            ? 'bg-blue-50 text-[#1a73e8] cursor-pointer hover:bg-blue-100 border border-blue-200'
                            : 'bg-gray-100 text-gray-500 cursor-default'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                            isCurrent
                              ? 'bg-white text-[#1a73e8]'
                              : isPassed
                              ? 'bg-[#1a73e8] text-white'
                              : 'bg-gray-200 text-gray-500'
                          }`}
                        >
                          {isPassed ? <Check className="w-3 h-3 stroke-[3]" /> : def.step}
                        </span>
                        <span className="hidden sm:inline">{def.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Micro Progress Line */}
                <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                  <div
                    className="bg-[#1a73e8] h-full transition-all duration-300 rounded-full"
                    style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Scrollable Canvas */}
        <div id="modal-scroll-area" className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 bg-gray-50/70">
          <div className={isFullscreen ? 'max-w-3xl mx-auto w-full' : 'max-w-3xl mx-auto w-full'}>
            {submittedRecord ? (
              /* Google Success Confirmation Screen */
              <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 text-center shadow-lg space-y-6 relative overflow-hidden">
                <div className="h-1.5 w-full bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC04] to-[#34A853] absolute top-0 left-0" />

                <div className="relative mx-auto w-24 h-24 flex items-center justify-center">
                  <img
                    src="/star-emoticon.png"
                    alt=""
                    aria-hidden="true"
                    className="w-20 h-20 object-contain drop-shadow-md animate-bounce"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-google-heading font-semibold border border-emerald-200 mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>המועמדות הוגשה ונרשמה בהצלחה</span>
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-google-heading font-black text-gray-900 mb-2 tracking-tight">
                    תודה רבה, {submittedRecord.fullName}!
                  </h4>
                  <p className="font-google-body text-gray-600 max-w-lg mx-auto text-sm leading-relaxed">
                    הפרטים שלך נקלטו בהצלחה בנבחרת שגרירי Google Student Ambassadors בישראל לשנת 2026. ניצור איתך קשר בהקדם בוואטסאפ ובמייל.
                  </p>
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 max-w-sm mx-auto shadow-inner">
                  <div className="text-xs text-gray-500 mb-1 font-medium font-google-body">מספר מועמדות למעקב:</div>
                  <div className="font-mono text-xl font-extrabold text-[#1a73e8] tracking-wider">
                    {submittedRecord.id}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-2 border-t border-gray-200 pt-2 font-google-body">
                    ✓ ההגשה נקלטה במערכת. כדי לשמור על שוויון הזדמנויות, כל מועמד/ת רשאי/ת להגיש טופס אחד בלבד.
                  </div>
                </div>

                <div className="pt-2 flex flex-col items-center gap-3">
                  <button
                    onClick={onClose}
                    className="bg-[#1a73e8] hover:bg-[#1557b0] text-white font-google-heading font-bold px-8 py-3 rounded-full transition-all text-sm shadow-md cursor-pointer active:scale-95"
                  >
                    חזרה לאתר התוכנית
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearMySubmission();
                      setSubmittedRecord(null);
                      setCurrentStep(1);
                    }}
                    className="text-xs text-gray-400 hover:text-[#1a73e8] underline cursor-pointer transition-colors"
                  >
                    מצב בדיקה: הגשת טופס נוסף (איפוס נתוני בדיקה מקומיים)
                  </button>
                </div>
              </div>
            ) : (
              /* Google Multi-step Form */
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Hidden Honeypot Bot Trap: completely invisible to real human candidates */}
                <div className="opacity-0 absolute -top-[9999px] -right-[9999px] pointer-events-none" aria-hidden="true" tabIndex={-1}>
                  <label htmlFor="website_trap">Leave empty</label>
                  <input
                    id="website_trap"
                    name="website_trap"
                    type="text"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* ================= חלק 1: נעים להכיר ☕ ================= */}
                {currentStep === 1 && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    {/* Card A: פרטי קשר אישיים */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
                      <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#1a73e8] rounded-full inline-block" />
                          <h4 className="text-base font-google-heading font-bold text-gray-900">
                            פרטי קשר ותקשורת
                          </h4>
                        </div>
                        <span className="text-xs text-[#EA4335] font-medium font-google-body">
                          * מסמן שאלות חובה
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Full Name */}
                        <div>
                          <label htmlFor="app-fullName" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                            שם מלא <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="app-fullName"
                            type="text"
                            required
                            aria-required="true"
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                            value={formData.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            placeholder="ישראל ישראלי"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm transition-all outline-none font-google-body placeholder-gray-400"
                          />
                          {errors.fullName && <p id="err-fullName" role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">{errors.fullName}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                          <label htmlFor="app-phone" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                            מספר טלפון נייד <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="app-phone"
                            type="tel"
                            required
                            aria-required="true"
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'err-phone' : undefined}
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="050-1234567"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm transition-all outline-none font-google-body placeholder-gray-400"
                          />
                          {errors.phone && <p id="err-phone" role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">{errors.phone}</p>}
                        </div>

                        {/* Email */}
                        <div>
                          <label htmlFor="app-email" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                            כתובת דוא"ל <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="app-email"
                            type="email"
                            required
                            aria-required="true"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'err-email' : undefined}
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            placeholder="student@campus.ac.il"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm transition-all outline-none font-google-body placeholder-gray-400"
                          />
                          {errors.email && <p id="err-email" role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">{errors.email}</p>}
                        </div>

                        {/* ID Number */}
                        <div>
                          <label htmlFor="app-idNumber" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                            מספר תעודת זהות <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                          </label>
                          <input
                            id="app-idNumber"
                            type="text"
                            inputMode="numeric"
                            maxLength={9}
                            required
                            aria-required="true"
                            aria-invalid={Boolean(errors.idNumber)}
                            aria-describedby={errors.idNumber ? 'err-idNumber' : undefined}
                            value={formData.idNumber}
                            onChange={(e) => handleChange('idNumber', e.target.value.replace(/\D/g, ''))}
                            placeholder="123456789"
                            className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm transition-all outline-none font-google-body placeholder-gray-400"
                          />
                          {errors.idNumber && <p id="err-idNumber" role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">{errors.idNumber}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Card B: רקע אקדמי */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                        <span className="w-1.5 h-5 bg-[#34A853] rounded-full inline-block" />
                        <h4 className="text-base font-google-heading font-bold text-gray-900">
                          רקע אקדמי
                        </h4>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Institution */}
                        <div>
                          <CustomSelect
                            label="מוסד לימודים"
                            required
                            value={formData.institution}
                            onChange={(val) => handleChange('institution', val)}
                            options={ISRAELI_INSTITUTIONS}
                            placeholder="בחר/י מוסד לימודים מהרשימה..."
                            error={errors.institution}
                            searchable
                          />
                          {formData.institution === 'מוסד לימודים אחר...' && (
                            <div className="mt-3">
                              <label className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                                שם מוסד הלימודים: <span className="text-[#EA4335]">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.customInstitution || ''}
                                onChange={(e) => handleChange('customInstitution', e.target.value)}
                                placeholder="למשל: המכללה למינהל, מכללת ספיר..."
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50 hover:bg-white focus:bg-white text-gray-900 text-sm outline-none font-google-body placeholder-gray-400"
                              />
                              {errors.customInstitution && (
                                <p className="text-xs text-[#EA4335] mt-1 font-medium">{errors.customInstitution}</p>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Current Year */}
                        <div>
                          <CustomSelect
                            label="שנת לימודים נוכחית"
                            required
                            value={formData.currentYear}
                            onChange={(val) => handleChange('currentYear', val)}
                            options={STUDY_YEARS}
                            placeholder="בחר/י שנת לימודים..."
                            error={errors.currentYear}
                          />
                        </div>

                        {/* Field of Study */}
                        <div className="sm:col-span-2">
                          <CustomSelect
                            label="חוג / פקולטה"
                            required
                            value={formData.fieldOfStudy}
                            onChange={(val) => handleChange('fieldOfStudy', val)}
                            options={FIELDS_OF_STUDY}
                            placeholder="בחר/י חוג / תואר מהרשימה..."
                            error={errors.fieldOfStudy}
                            searchable
                          />
                          {formData.fieldOfStudy === 'תחום לימודים אחר...' && (
                            <div className="mt-3">
                              <label className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                                שם החוג / התואר: <span className="text-[#EA4335]">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.customFieldOfStudy || ''}
                                onChange={(e) => handleChange('customFieldOfStudy', e.target.value)}
                                placeholder="למשל: פיזיקה, מדעי המדינה, קרימינולוגיה..."
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50 hover:bg-white focus:bg-white text-gray-900 text-sm outline-none font-google-body placeholder-gray-400"
                              />
                              {errors.customFieldOfStudy && (
                                <p className="text-xs text-[#EA4335] mt-1 font-medium">{errors.customFieldOfStudy}</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card C: תחומי עניין ונוכחות ברשת */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-6">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                        <span className="w-1.5 h-5 bg-[#FBBC04] rounded-full inline-block" />
                        <h4 className="text-base font-google-heading font-bold text-gray-900">
                          תחומי עניין, יצירתיות ונוכחות ברשת
                        </h4>
                      </div>

                      {/* Hobbies and Interests */}
                      <div>
                        <label htmlFor="app-hobbies" className="block text-sm font-google-heading font-medium text-gray-800 mb-1">
                          תחביבים ותחומי עניין <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <p id="app-hobbies-hint" className="font-google-body text-xs text-gray-500 mb-2.5 leading-relaxed">
                          מה מעסיק אתכם בזמנכם הפנוי? מרתון סדרות, פרויקטים של קוד אל תוך הלילה, יצירת תוכן או אימונים בחדר הכושר? נשמח להכיר אתכם טוב יותר.
                        </p>
                        <textarea
                          id="app-hobbies"
                          rows={3}
                          maxLength={500}
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.hobbiesAndInterests)}
                          aria-describedby={errors.hobbiesAndInterests ? 'err-hobbies app-hobbies-hint' : 'app-hobbies-hint'}
                          value={formData.hobbiesAndInterests}
                          onChange={(e) => handleChange('hobbiesAndInterests', e.target.value)}
                          placeholder="ספרו לנו קצת על מה שאתם אוהבים לעשות בזמנכם הפנוי..."
                          className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed transition-all outline-none font-google-body placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                          {errors.hobbiesAndInterests ? (
                            <p id="err-hobbies" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.hobbiesAndInterests}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.hobbiesAndInterests.length >= 500 ? 'text-[#EA4335] font-semibold' : ''}>
                            {formData.hobbiesAndInterests.length} / 500 תווים
                          </span>
                        </div>
                      </div>

                      {/* Digital Platforms Filter Chips */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-gray-800 mb-1">
                          איפה אתם הכי אוהבים לשתף מחשבות ויצירות שלכם ברשת? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <p className="font-google-body text-xs text-gray-500 mb-3">
                          LinkedIn, TikTok, Instagram, YouTube, GitHub, בלוג אישי, אתר אישי או כל מקום אחר.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {DIGITAL_PLATFORMS.map((plat) => {
                            const isSelected = formData.preferredPlatforms?.includes(plat);
                            return (
                              <button
                                key={plat}
                                type="button"
                                onClick={() => togglePlatform(plat)}
                                aria-pressed={Boolean(isSelected)}
                                className={`px-4 py-2 rounded-full text-xs transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                                  isSelected
                                    ? 'bg-blue-50 text-[#1a73e8] border border-[#1a73e8] font-google-heading font-semibold shadow-xs'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200/80 font-google-heading font-medium'
                                }`}
                              >
                                {isSelected ? <Check className="w-3.5 h-3.5 text-[#1a73e8] stroke-[2.5]" /> : <span className="text-gray-400">+</span>}
                                <span>{plat}</span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.preferredPlatforms && (
                          <p id="err-preferredPlatforms" role="alert" className="text-xs text-[#EA4335] mt-2 font-medium">{errors.preferredPlatforms}</p>
                        )}

                        {formData.preferredPlatforms?.includes('אחר') && (
                          <div className="mt-3">
                            <label className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                              היכן אתם אוהבים לפרסם תוכן? <span className="text-[#EA4335]">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.customPlatform || ''}
                              onChange={(e) => handleChange('customPlatform', e.target.value)}
                              placeholder="למשל: X (Twitter), Substack, קבוצת וואטסאפ, פודקאסט..."
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50 hover:bg-white focus:bg-white text-gray-900 text-sm outline-none font-google-body placeholder-gray-400"
                            />
                            {errors.customPlatform && (
                              <p className="text-xs text-[#EA4335] mt-1 font-medium">{errors.customPlatform}</p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Social Media Links */}
                      <div className="pt-3 border-t border-gray-100">
                        <label className="block text-sm font-google-heading font-medium text-gray-800 mb-3">
                          קישורים לפרופילים ברשתות החברתיות:
                        </label>
                        <div className="grid sm:grid-cols-2 gap-3.5">
                          <div>
                            <label htmlFor="app-linkedInUrl" className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                              פרופיל LinkedIn <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                            </label>
                            <input
                              id="app-linkedInUrl"
                              type="url"
                              required
                              aria-required="true"
                              aria-invalid={Boolean(errors.linkedInUrl)}
                              aria-describedby={errors.linkedInUrl ? 'err-linkedInUrl' : undefined}
                              value={formData.linkedInUrl || ''}
                              onChange={(e) => handleChange('linkedInUrl', e.target.value)}
                              placeholder="https://linkedin.com/in/..."
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-xs text-gray-900 outline-none font-google-body placeholder-gray-400"
                            />
                            {errors.linkedInUrl && (
                              <p id="err-linkedInUrl" role="alert" className="text-xs text-[#EA4335] mt-1 font-medium">{errors.linkedInUrl}</p>
                            )}
                          </div>
                          <div>
                            <label htmlFor="app-tiktokUrl" className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                              פרופיל TikTok <span className="text-gray-400 font-normal">(אופציונלי)</span>
                            </label>
                            <input
                              id="app-tiktokUrl"
                              type="url"
                              value={formData.tiktokUrl || ''}
                              onChange={(e) => handleChange('tiktokUrl', e.target.value)}
                              placeholder="https://tiktok.com/@..."
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-xs text-gray-900 outline-none font-google-body placeholder-gray-400"
                            />
                          </div>
                          <div>
                            <label htmlFor="app-instagramUrl" className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                              פרופיל Instagram <span className="text-gray-400 font-normal">(אופציונלי)</span>
                            </label>
                            <input
                              id="app-instagramUrl"
                              type="url"
                              value={formData.instagramUrl || ''}
                              onChange={(e) => handleChange('instagramUrl', e.target.value)}
                              placeholder="https://instagram.com/..."
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-xs text-gray-900 outline-none font-google-body placeholder-gray-400"
                            />
                          </div>
                          <div>
                            <label htmlFor="app-youtubeUrl" className="block text-xs font-google-heading font-medium text-gray-700 mb-1">
                              YouTube / GitHub / אתר אישי <span className="text-gray-400 font-normal">(אופציונלי)</span>
                            </label>
                            <input
                              id="app-youtubeUrl"
                              type="url"
                              value={formData.youtubeUrl || ''}
                              onChange={(e) => handleChange('youtubeUrl', e.target.value)}
                              placeholder="https://..."
                              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-2 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-xs text-gray-900 outline-none font-google-body placeholder-gray-400"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card D: שימוש ב-AI */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-sm space-y-5">
                      <div className="flex items-center gap-2.5 pb-3 border-b border-gray-100">
                        <span className="w-7 h-7 rounded-lg bg-green-50 text-[#34A853] font-google-heading font-bold text-xs flex items-center justify-center">ד</span>
                        <h4 className="font-google-heading font-bold text-base text-gray-900">שימוש ב-AI</h4>
                      </div>

                      {/* AI Usage Frequency */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-gray-800 mb-2">
                          באיזו תדירות את/ה משתמש/ת בכלי AI? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="תדירות שימוש בכלי AI">
                          {AI_USAGE_FREQUENCIES.map((freq) => {
                            const isSelected = formData.aiUsageFrequency === freq;
                            return (
                              <button
                                key={freq}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => handleChange('aiUsageFrequency', freq)}
                                className={`px-4 py-2 rounded-full text-xs transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                                  isSelected
                                    ? 'bg-blue-50 text-[#1a73e8] border border-[#1a73e8] font-google-heading font-semibold shadow-xs'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200/80 font-google-heading font-medium'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 text-[#1a73e8] stroke-[2.5]" />}
                                <span>{freq}</span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.aiUsageFrequency && (
                          <p id="err-aiUsageFrequency" role="alert" className="text-xs text-[#EA4335] mt-2 font-medium">{errors.aiUsageFrequency}</p>
                        )}
                      </div>

                      {/* Google AI Tools Used */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-gray-800 mb-2">
                          באילו כלי AI של Google את/ה משתמש/ת? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {GOOGLE_AI_TOOLS.map((tool) => {
                            const isSelected = formData.googleAiToolsUsed?.includes(tool);
                            return (
                              <button
                                key={tool}
                                type="button"
                                aria-pressed={Boolean(isSelected)}
                                onClick={() => toggleGoogleAiTool(tool)}
                                className={`px-4 py-2 rounded-full text-xs transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                                  isSelected
                                    ? 'bg-blue-50 text-[#1a73e8] border border-[#1a73e8] font-google-heading font-semibold shadow-xs'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200/80 font-google-heading font-medium'
                                }`}
                              >
                                {isSelected ? <Check className="w-3.5 h-3.5 text-[#1a73e8] stroke-[2.5]" /> : <span className="text-gray-400">+</span>}
                                <span>{tool}</span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.googleAiToolsUsed && (
                          <p id="err-googleAiToolsUsed" role="alert" className="text-xs text-[#EA4335] mt-2 font-medium">{errors.googleAiToolsUsed}</p>
                        )}
                      </div>

                      {/* Best Study AI Use */}
                      <div>
                        <label htmlFor="app-bestStudyAiUse" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                          ספרו בקצרה על שימוש ב-AI שהכי עזר לכם בלימודים (עד 3 שורות) <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="app-bestStudyAiUse"
                          rows={3}
                          maxLength={350}
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.bestStudyAiUse)}
                          aria-describedby={errors.bestStudyAiUse ? 'err-bestStudyAiUse' : undefined}
                          value={formData.bestStudyAiUse || ''}
                          onChange={(e) => handleChange('bestStudyAiUse', e.target.value)}
                          placeholder="לדוגמה: העליתי סיכומי הרצאות ל-NotebookLM ובניתי לי מדריך חזרה למבחן..."
                          className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed transition-all outline-none font-google-body placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                          {errors.bestStudyAiUse ? (
                            <p id="err-bestStudyAiUse" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.bestStudyAiUse}</p>
                          ) : (
                            <span />
                          )}
                          <span className={(formData.bestStudyAiUse?.length || 0) >= 350 ? 'text-[#EA4335] font-semibold' : ''}>
                            {formData.bestStudyAiUse?.length || 0} / 350 תווים
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= חלק 2: הניצוץ שלכם ✨ ================= */}
                {currentStep === 2 && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    {/* Header Banner */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm relative overflow-hidden">
                      <div className="h-1.5 w-full bg-gradient-to-r from-[#EA4335] via-[#FBBC04] to-[#1a73e8] absolute top-0 left-0" />

                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-google-heading font-black text-[#EA4335] text-xs uppercase tracking-wider">
                              SPARK IDEAS ✦ חלק 2
                            </span>
                            <span className="text-gray-300">•</span>
                            <span className="text-xs text-gray-500 font-medium font-google-body">4 אתגרי עומק</span>
                          </div>

                          <h4 className="text-xl sm:text-2xl font-google-heading font-black text-gray-900 tracking-tight flex items-center gap-2">
                            <span>הרעיונות, התוכן וההובלה שלכם</span>
                          </h4>

                          <p className="font-google-body text-sm text-gray-700 leading-relaxed">
                            בלי תשובות ארוכות מדי – הציגו לנו את הניסיון, היכולות והחשיבה המקורית שלכם דרך האתגרים הבאים:
                          </p>
                        </div>

                        {/* Nano Banana 3D Sticker Accent */}
                        <div className="hidden sm:block shrink-0 pt-2">
                          <img
                            src="/star-emoticon.png"
                            alt=""
                            aria-hidden="true"
                            className="w-16 h-16 object-contain drop-shadow-md"
                          />
                        </div>
                      </div>
                    </div>

                    {/* אתגר 1: חוקרי ג'מיניי (Gemini Canvas) */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
                      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#1a73e8] rounded-full inline-block" />
                          <h5 className="font-google-heading font-bold text-base text-gray-900">
                            אתגר 1: חוקרי ג'מיניי (חובבי ה-AI) 🤖
                          </h5>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1a73e8] border border-blue-200 font-google-heading">
                          Gemini AI
                        </span>
                      </div>

                      {/* Google AI Lab Context Box */}
                      <div className="bg-blue-50/60 rounded-2xl p-4 sm:p-5 border border-blue-200 text-xs text-gray-800 leading-relaxed space-y-2">
                        <div className="font-bold text-[#1a73e8] flex items-center gap-1.5 font-google-heading">
                          <GeminiSparkle size={14} />
                          <span>פתרון אתגרים בקמפוס עם Gemini</span>
                        </div>
                        <p className="font-google-body text-gray-700">
                          ל-<strong>Google Gemini</strong> יש מגוון כלים ויכולות שמאפשרים לסטודנטים ללמוד חכם יותר, לבנות פתרונות יצירתיים ולחסוך זמן יקר – החל מסיכום ומחקר עומק ועד בניית כלים, שאלונים או עוזרי למידה מותאמים אישית (ללא שום צורך ברקע טכנולוגי או בקוד!).
                        </p>
                        <p className="font-medium text-[#1a73e8] font-google-body">
                          המשימה שלכם: דמיינו שאתם רוצים לפתור בעיה אמיתית או לשדרג את היום-יום של הסטודנטים בקמפוס שלכם בעזרת Gemini.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="app-canvasCampusProblem" className="block text-sm font-google-heading font-medium text-gray-800 mb-1">
                          איזו בעיה או צורך בקמפוס הייתם רוצים לפתור בעזרת Gemini, ואיך הפתרון שלכם היה עובד בפועל? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <p className="font-google-body text-xs text-gray-500 mb-2">
                          תארו את הצורך או האתגר של הסטודנטים (לדוגמה: הכנה למבחנים, סיכום מאמרים אקדמיים, ארגון עבודה קבוצתית או הרשמה לאירוע), והסבירו איך הייתם רותמים את היכולות של Gemini כדי לפתור אותו.
                        </p>
                        <textarea
                          id="app-canvasCampusProblem"
                          rows={4}
                          maxLength={900}
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.canvasCampusProblem)}
                          aria-describedby={errors.canvasCampusProblem ? 'err-canvasCampusProblem' : undefined}
                          value={formData.canvasCampusProblem}
                          onChange={(e) => handleChange('canvasCampusProblem', e.target.value)}
                          placeholder="הבעיה בקמפוס היא... והפתרון שלי באמצעות Gemini יעבוד כך..."
                          className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed outline-none font-google-body placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                          {errors.canvasCampusProblem ? (
                            <p id="err-canvasCampusProblem" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.canvasCampusProblem}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.canvasCampusProblem.length >= 900 ? 'text-[#EA4335] font-semibold' : ''}>
                            {formData.canvasCampusProblem.length} / 900 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 2: בדיקת וייב ויראלי (יוצרי התוכן) */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
                      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#EA4335] rounded-full inline-block" />
                          <h5 className="font-google-heading font-bold text-base text-gray-900">
                            אתגר 2: יצירת תוכן ונוכחות דיגיטלית (יוצרי התוכן) 📲
                          </h5>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-[#EA4335] border border-red-200 font-google-heading">
                          Content & Reach
                        </span>
                      </div>

                      <p className="font-google-body text-xs text-gray-600 leading-relaxed">
                        שתפו קישור לפוסט, סרטון (Reels / TikTok / LinkedIn) או תוכן שיצרתם בעבר ואתם גאים בו במיוחד:
                      </p>

                      <div>
                        <input
                          type="url"
                          value={formData.viralContentUrl}
                          onChange={(e) => handleChange('viralContentUrl', e.target.value)}
                          placeholder="קישור לפוסט / סרטון (אופציונלי אך מומלץ)"
                          className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#EA4335] focus:ring-4 focus:ring-red-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm outline-none font-google-body placeholder-gray-400"
                        />
                      </div>

                      <div>
                        <label htmlFor="app-viralContentDescription" className="block text-sm font-google-heading font-medium text-gray-800 mb-1">
                          מה הפך את התוכן למוצלח, ואיזה ערך הקהל שלכם קיבל ממנו? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="app-viralContentDescription"
                          rows={2}
                          maxLength={500}
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.viralContentDescription)}
                          aria-describedby={errors.viralContentDescription ? 'err-viralContentDescription' : undefined}
                          value={formData.viralContentDescription}
                          onChange={(e) => handleChange('viralContentDescription', e.target.value)}
                          placeholder="התוכן הצליח כי... והערך המרכזי שהקהל קיבל ממנו היה..."
                          className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#EA4335] focus:ring-4 focus:ring-red-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed outline-none font-google-body placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                          {errors.viralContentDescription ? (
                            <p id="err-viralContentDescription" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.viralContentDescription}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.viralContentDescription.length >= 500 ? 'text-[#EA4335] font-semibold' : ''}>
                            {formData.viralContentDescription.length} / 500 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 3: הובלת קהילה ופעילות בקמפוס */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#34A853] rounded-full inline-block" />
                          <h5 className="font-google-heading font-bold text-base text-gray-900">
                            אתגר 3: הובלת קהילה ופעילות בקמפוס 🤝
                          </h5>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#34A853] border border-emerald-200 font-google-heading">
                          Community &amp; Campus
                        </span>
                      </div>

                      <div>
                        <label htmlFor="app-communityLeadershipStory" className="block text-sm font-google-heading font-medium text-gray-800 mb-1">
                          ספרו לנו על יוזמה או אירוע שהובלתם (באקדמיה, בצבא או בקהילת סטודנטים) – והציעו רעיון לפעילות שטח או פופ-אפ בקמפוס. <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <p className="font-google-body text-xs text-gray-500 mb-2">
                          בחלק הראשון, תארו בקצרה פרויקט שהובלתם, מה היה האתגר המרכזי ואיך רתמתם אנשים לפעולה. בחלק השני, הציעו רעיון מקורי לאירוע פופ-אפ בקמפוס שיחשוף סטודנטים ל-Gemini ולכלי ה-AI של Google, ומה יגרום להם לפנות זמן ולהשתתף.
                        </p>
                        <textarea
                          id="app-communityLeadershipStory"
                          rows={4}
                          maxLength={1000}
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.communityLeadershipStory)}
                          aria-describedby={errors.communityLeadershipStory ? 'err-communityLeadershipStory' : undefined}
                          value={formData.communityLeadershipStory}
                          onChange={(e) => handleChange('communityLeadershipStory', e.target.value)}
                          placeholder="פרויקט שהובלתי: ... | הרעיון שלי לפעילות בקמפוס: ..."
                          className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#34A853] focus:ring-4 focus:ring-emerald-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed outline-none font-google-body placeholder-gray-400"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                          {errors.communityLeadershipStory ? (
                            <p id="err-communityLeadershipStory" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.communityLeadershipStory}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.communityLeadershipStory.length >= 1000 ? 'text-[#EA4335] font-semibold' : ''}>
                            {formData.communityLeadershipStory.length} / 1000 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 4: מד האהבה לגוגל (מספרי הסיפורים) */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#1a73e8] rounded-full inline-block" />
                          <h5 className="font-google-heading font-bold text-base text-gray-900">
                            אתגר 4: מד האהבה לגוגל (מספרי הסיפורים) 💙
                          </h5>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1a73e8] border border-blue-200 font-google-heading">
                          Why Gemini Ambassador
                        </span>
                      </div>

                      <label htmlFor="app-whyGoogleGeminiAmbassador" className="block text-sm font-google-heading font-medium text-gray-800">
                        למה אתם באמת רוצים להיות שגרירי Google? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="app-whyGoogleGeminiAmbassador"
                        rows={3}
                        maxLength={700}
                        required
                        aria-required="true"
                        aria-invalid={Boolean(errors.whyGoogleGeminiAmbassador)}
                        aria-describedby={errors.whyGoogleGeminiAmbassador ? 'err-whyGoogleGeminiAmbassador' : undefined}
                        value={formData.whyGoogleGeminiAmbassador}
                        onChange={(e) => handleChange('whyGoogleGeminiAmbassador', e.target.value)}
                        placeholder="החיבור שלי ל-Google ול-AI התחיל כאשר... חשוב לי להוביל את התוכנית הזו בקמפוס שלי כי..."
                        className="w-full p-4 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#1a73e8] focus:ring-4 focus:ring-blue-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm leading-relaxed outline-none font-google-body placeholder-gray-400"
                      />
                      <div className="flex items-center justify-between mt-1 text-[11px] text-gray-400 font-google-body">
                        {errors.whyGoogleGeminiAmbassador ? (
                          <p id="err-whyGoogleGeminiAmbassador" role="alert" className="text-xs text-[#EA4335] font-medium">{errors.whyGoogleGeminiAmbassador}</p>
                        ) : (
                          <span />
                        )}
                        <span className={formData.whyGoogleGeminiAmbassador.length >= 700 ? 'text-[#EA4335] font-semibold' : ''}>
                          {formData.whyGoogleGeminiAmbassador.length} / 700 תווים
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= חלק 3: רגע הפיץ' 🎙️ ================= */}
                {currentStep === 3 && (
                  <div className="space-y-5 animate-in fade-in duration-200">
                    {/* Video Pitch Hero Card */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm relative overflow-hidden space-y-5">
                      <div className="h-1.5 w-full bg-gradient-to-r from-[#EA4335] via-[#FBBC04] to-[#34A853] absolute top-0 left-0" />

                      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                        <div className="flex items-center gap-2.5">
                          <span className="w-1.5 h-5 bg-[#EA4335] rounded-full inline-block" />
                          <h4 className="text-lg font-google-heading font-bold text-gray-900 flex items-center gap-2">
                            <span>חלק 3: רגע הפיץ' 🎙️</span>
                          </h4>
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-50 text-[#EA4335] border border-red-200 flex items-center gap-1 font-google-heading">
                          <Video className="w-3.5 h-3.5" />
                          <span>60–90 שניות</span>
                        </span>
                      </div>

                      {/* Video Brief Card */}
                      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 relative overflow-hidden">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h5 className="font-google-heading font-bold text-sm text-gray-900">
                              העלו סרטון היכרות קצר (60–90 שניות) בקישור פתוח:
                            </h5>
                            <p className="font-google-body text-xs text-gray-600">
                              קישור פתוח ב-Google Drive / YouTube Unlisted / TikTok / Reels הכולל:
                            </p>
                          </div>
                          <img
                            src="/speaker-emoticon.png"
                            alt=""
                            aria-hidden="true"
                            className="w-14 h-14 object-contain drop-shadow-md hidden sm:block shrink-0"
                          />
                        </div>

                        <div className="space-y-2 text-xs text-gray-700 bg-white p-4 rounded-xl border border-gray-200 font-google-body">
                          <div>
                            <strong className="text-gray-900">• חלק א': היכרות מהירה</strong> — מי אתם ומה האנרגיה והגישה שאתם מביאים איתכם?
                          </div>
                          <div>
                            <strong className="text-gray-900">• חלק ב': ה-Study Hack שלכם ב-AI</strong> — ספרו לנו על טיפ או שימוש חכם ופרקטי ב-Gemini (Study Hack) שפותר משימה אקדמית אמיתית, אתגר לימודי או תקלה בקוד.
                          </div>
                          <div className="text-amber-700 font-semibold pt-1 border-t border-gray-200">
                            💡 טיפ חשוב: יתרון למי שישלבו בסרטון גם הדגמה חיה על המסך.
                          </div>
                        </div>
                      </div>

                      {/* Video URL Input */}
                      <div>
                        <label htmlFor="app-videoPitchUrl" className="block text-sm font-google-heading font-medium text-gray-800 mb-1.5">
                          קישור לסרטון הפיץ' שלכם <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <p id="app-videoPitchUrl-hint" className="font-google-body text-xs text-gray-500 mb-2">
                          מדביקים את הקישור לסרטון ישירות בטופס – אין צורך להעלות קבצים! (ודאו שהרשאות הצפייה פתוחות)
                        </p>
                        <input
                          id="app-videoPitchUrl"
                          type="url"
                          required
                          aria-required="true"
                          aria-invalid={Boolean(errors.videoPitchUrl)}
                          aria-describedby={errors.videoPitchUrl ? 'err-videoPitchUrl app-videoPitchUrl-hint' : 'app-videoPitchUrl-hint'}
                          value={formData.videoPitchUrl}
                          onChange={(e) => handleChange('videoPitchUrl', e.target.value)}
                          placeholder="https://drive.google.com/... או https://youtube.com/watch?v=..."
                          className="w-full px-4 py-3 rounded-2xl border border-gray-300 hover:border-gray-400 focus:border-[#EA4335] focus:ring-4 focus:ring-red-500/10 bg-gray-50/50 hover:bg-white focus:bg-white text-gray-900 text-sm outline-none font-google-body placeholder-gray-400"
                        />
                        {errors.videoPitchUrl && (
                          <p id="err-videoPitchUrl" role="alert" className="text-xs text-[#EA4335] mt-1.5 font-medium">{errors.videoPitchUrl}</p>
                        )}
                      </div>
                    </div>

                    {/* Terms & Consent Card */}
                    <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-sm space-y-5">
                      <h4 className="font-google-heading font-bold text-base text-gray-900 pb-3 border-b border-gray-100">
                        אישורי השתתפות ומדיניות פרטיות
                      </h4>

                      {/* Attendance Screening Question */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-gray-800 mb-2.5">
                          התוכנית כוללת 5 מפגשים לאורך סמסטר ב' (מרץ עד יוני 2027). האם תוכל/י להשתתף בכולם? <span className="text-[#EA4335] font-bold" aria-hidden="true">*</span>
                        </label>
                        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="אישור השתתפות ב-5 מפגשי התוכנית">
                          {ATTENDANCE_OPTIONS.map((option) => {
                            const isSelected = formData.canAttendAllMeetings === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => handleChange('canAttendAllMeetings', option)}
                                className={`px-4 py-2 rounded-full text-xs transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                                  isSelected
                                    ? 'bg-blue-50 text-[#1a73e8] border border-[#1a73e8] font-google-heading font-semibold shadow-xs'
                                    : 'bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200/80 font-google-heading font-medium'
                                }`}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 text-[#1a73e8] stroke-[2.5]" />}
                                <span>{option}</span>
                              </button>
                            );
                          })}
                        </div>
                        {errors.canAttendAllMeetings && (
                          <p id="err-canAttendAllMeetings" role="alert" className="text-xs text-[#EA4335] mt-2 font-medium">{errors.canAttendAllMeetings}</p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-gray-100">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.agreedToTerms}
                            onChange={(e) => handleChange('agreedToTerms', e.target.checked)}
                            className="mt-1 w-4 h-4 rounded text-[#1a73e8] focus:ring-blue-500/30 cursor-pointer bg-gray-50 border-gray-300"
                          />
                          <span className="font-google-body text-xs text-gray-700 leading-relaxed select-none">
                            אני מאשר/ת שהפרטים שמילאתי נכונים ומדויקים, מסכים/ה ל
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onOpenTerms?.();
                              }}
                              className="text-[#1a73e8] underline hover:text-blue-700 mx-1 font-medium inline"
                            >
                              תנאי השימוש
                            </button>
                            ול
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                onOpenPrivacy?.();
                              }}
                              className="text-[#1a73e8] underline hover:text-blue-700 mx-1 font-medium inline"
                            >
                              מדיניות הפרטיות
                            </button>
                            של התוכנית (לרבות אחסון המידע במערכות גרוניטק ומחיקת נתוני מועמדים שלא יתקבלו בתוך 60 ימים), ומביע/ה את נכונותי לקחת חלק פעיל בתוכנית שגרירי Google Student Ambassadors בישראל לשנת 2026.
                          </span>
                        </label>
                        {errors.agreedToTerms && (
                          <p id="err-agreedToTerms" role="alert" className="text-xs text-[#EA4335] mt-1 font-medium">{errors.agreedToTerms}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Controls Bar */}
                <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex items-center justify-between shadow-sm">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-2.5 rounded-full border border-gray-300 hover:border-gray-400 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs sm:text-sm font-google-heading font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>חזרה</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-google-body">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>הטיוטה נשמרת אוטומטית בדפדפן</span>
                    </div>
                  )}

                  {currentStep < TOTAL_STEPS ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="bg-[#1a73e8] hover:bg-[#1557b0] text-white px-8 py-2.5 rounded-full text-xs sm:text-sm font-google-heading font-bold transition-all flex items-center gap-2 shadow-md hover:shadow-lg cursor-pointer active:scale-95"
                    >
                      <span>המשך לשלב הבא</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#1a73e8] hover:bg-[#1557b0] text-white px-9 py-3 rounded-full text-sm font-google-heading font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50 active:scale-95 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>שולח מועמדות למערכת...</span>
                      ) : (
                        <>
                          <span>שליחת מועמדות לתוכנית השגרירים 🚀</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
