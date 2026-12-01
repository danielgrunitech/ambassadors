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
  DIGITAL_PLATFORMS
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
import { GoogleGIcon } from '../GeminiLogo';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmissionSuccess: () => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

const TOTAL_STEPS = 3;

const STEP_DEFINITIONS = [
  { step: 1, title: '01', label: 'נעים להכיר', subtitle: 'פרטים אישיים ואקדמיים' },
  { step: 2, title: '02', label: 'הניצוץ שלכם', subtitle: '5 אתגרי יצירתיות ו-AI' },
  { step: 3, title: '03', label: 'רגע הפיץ\'', subtitle: 'סרטון קצר והגשה' },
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

  // Handle ESC key for fullscreen & modal close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) {
          setIsFullscreen(false);
        } else {
          onClose();
        }
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isFullscreen, onClose]);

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
        newErrors.phone = 'נא להזין מספר טלפון נייד (לוואטסאפ)';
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
      if (formData.preferredPlatforms?.includes('אחר') && !formData.customPlatform?.trim()) {
        newErrors.customPlatform = 'נא לציין היכן אתם אוהבים לפרסם תוכן';
      }
    }

    if (step === 2) {
      if (!formData.canvasCampusProblem.trim()) {
        newErrors.canvasCampusProblem = 'נא לתאר את הבעיה או הצורך בקמפוס (אתגר 1)';
      }
      if (!formData.canvasSolutionDetails.trim()) {
        newErrors.canvasSolutionDetails = 'נא להסביר כיצד הכלי ב-Canvas יעבוד (אתגר 1)';
      }
      if (!formData.viralContentDescription.trim()) {
        newErrors.viralContentDescription = 'נא לפרט מה הפך את התוכן למוצלח ואיזה ערך הקהל קיבל (אתגר 2)';
      }
      if (!formData.communityLeadershipStory.trim()) {
        newErrors.communityLeadershipStory = 'נא לספר על מיזם או פרויקט שהובלתם מאפס (אתגר 3)';
      }
      if (!formData.campusPopUpIdea.trim()) {
        newErrors.campusPopUpIdea = 'נא להציע רעיון לפעילות פופ-אפ בקמפוס (אתגר 4)';
      }
      if (!formData.whyGoogleGeminiAmbassador.trim()) {
        newErrors.whyGoogleGeminiAmbassador = 'ספרו לנו למה אתם באמת רוצים להיות שגרירי Gemini (אתגר 5)';
      }
    }

    if (step === 3) {
      if (!formData.videoPitchUrl.trim()) {
        newErrors.videoPitchUrl = 'נא לצרף קישור לסרטון הפיץ\' (60–90 שניות)';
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
      className={`fixed inset-0 z-50 flex items-center justify-center ${
        isFullscreen
          ? 'p-0 bg-[#FFFFFF]'
          : 'p-2 sm:p-4 md:p-6 bg-[#000000]/75 overflow-y-auto'
      }`}
    >
      <div
        className={`bg-[#FFFFFF] font-google-body text-right flex flex-col overflow-hidden ${
          isFullscreen
            ? 'w-full h-full max-w-none max-h-none rounded-none border-0'
            : 'w-full max-w-4xl rounded-3xl border border-[#DCE4F0] my-auto max-h-[94vh]'
        }`}
      >
        {/* Clean White Brand Header */}
        <div className="bg-[#FFFFFF] px-6 py-5 sm:px-8 sm:py-6 border-b border-[#E2E8F0] relative shrink-0">
          {/* Header Action Buttons (Fullscreen & Close) */}
          <div className="absolute top-4 left-4 sm:top-5 sm:left-6 flex items-center gap-2 z-10">
            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DCE4F0] hover:border-[#000000] bg-[#F0F4FA] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] transition-colors text-xs font-google-heading font-semibold cursor-pointer"
              title={isFullscreen ? 'חזרה לתצוגה רגילה' : 'הגדל למסך מלא'}
              aria-label={isFullscreen ? 'חזרה לתצוגה רגילה' : 'הגדל למסך מלא'}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">תצוגה רגילה</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">מסך מלא</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-[#F0F4FA] text-[#64748B] hover:text-[#000000] transition-colors cursor-pointer"
              aria-label="סגירה"
              title="סגירה"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className={isFullscreen ? 'max-w-3xl mx-auto w-full pl-28 sm:pl-36' : 'pl-24 sm:pl-32'}>
            {/* Official Light Mode Primary Logo Lockup */}
            <div className="flex items-center gap-3 mb-2 flex-wrap sm:flex-nowrap">
              <div className="flex items-center gap-2" dir="ltr">
                <GoogleGIcon size={18} />
                <span className="font-google-heading font-medium text-[#000000] text-sm sm:text-base tracking-tight">
                  Google Student Ambassador
                </span>
              </div>
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-google-heading font-semibold bg-[#F0F4FA] text-[#3186FF]">
                תוכנית השגרירים 2026 | ישראל
              </span>
            </div>

            <div className="flex items-center gap-2.5 mt-1 flex-wrap">
              <h3 className="font-google-heading font-semibold text-xl sm:text-2xl text-[#000000] tracking-tight">
                שאלון הגשת מועמדות
              </h3>
              <span className="text-xs text-[#64748B] font-medium hidden sm:inline">
                • מחזור שגרירי הסטודנטים 2026
              </span>
              <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-google-heading font-semibold bg-[#000000] text-[#FFFFFF]">
                דדליין: 1 בפברואר 2027
              </span>
            </div>

            {/* Segmented Stepper */}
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
                        onClick={() => {
                          if (def.step < currentStep) setCurrentStep(def.step);
                        }}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-2xl transition-colors text-xs font-google-heading font-semibold border ${
                          isCurrent
                            ? 'bg-[#3186FF] text-[#FFFFFF] border-[#3186FF]'
                            : isPassed
                            ? 'bg-[#F0F4FA] text-[#000000] cursor-pointer hover:bg-[#000000] hover:text-[#FFFFFF] border-[#DCE4F0]'
                            : 'bg-[#FFFFFF] text-[#64748B] border-[#E2E8F0] cursor-default'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                            isCurrent
                              ? 'bg-[#FFFFFF] text-[#3186FF]'
                              : isPassed
                              ? 'bg-[#000000] text-[#FFFFFF]'
                              : 'bg-[#F0F4FA] text-[#64748B]'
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
                <div className="w-full bg-[#F0F4FA] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#3186FF] h-full transition-all duration-300 rounded-full"
                    style={{ width: `${(currentStep / TOTAL_STEPS) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Modal Scrollable Canvas */}
        <div id="modal-scroll-area" className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1 bg-[#F0F4FA]">
          <div className="max-w-3xl mx-auto w-full">
            {submittedRecord ? (
              /* Success Confirmation Screen */
              <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-8 sm:p-12 text-center space-y-6">
                <div className="mx-auto w-20 h-20 flex items-center justify-center">
                  <img
                    src="/star-emoticon.png"
                    alt="Success"
                    className="w-20 h-20 object-contain"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#3186FF] text-[#FFFFFF] text-xs font-google-heading font-semibold mb-3">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>המועמדות הוגשה ונרשמה בהצלחה</span>
                  </div>
                  <h4 className="font-display text-3xl sm:text-4xl text-[#000000] mb-2">
                    תודה רבה, {submittedRecord.fullName}!
                  </h4>
                  <p className="font-google-body text-[#475569] max-w-lg mx-auto text-sm leading-relaxed">
                    הפרטים שלך נקלטו בהצלחה בנבחרת שגרירי Google Student Ambassadors בישראל לשנת 2026. ניצור איתך קשר בהקדם בוואטסאפ ובמייל.
                  </p>
                </div>

                <div className="bg-[#F0F4FA] border border-[#DCE4F0] rounded-2xl p-5 max-w-sm mx-auto">
                  <div className="text-xs text-[#64748B] mb-1 font-medium font-google-body">מספר מועמדות למעקב:</div>
                  <div className="font-mono text-xl font-extrabold text-[#3186FF] tracking-wider">
                    {submittedRecord.id}
                  </div>
                  <div className="text-[11px] text-[#475569] mt-2 border-t border-[#DCE4F0] pt-2 font-google-body">
                    ✓ ההגשה נקלטה במערכת. כדי לשמור על שוויון הזדמנויות, כל מועמד/ת רשאי/ת להגיש טופס אחד בלבד.
                  </div>
                </div>

                <div className="pt-2 flex flex-col items-center gap-3">
                  <button
                    onClick={onClose}
                    className="bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] font-google-heading font-semibold px-8 py-3 rounded-full transition-colors text-sm cursor-pointer"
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
                    className="text-xs text-[#64748B] hover:text-[#3186FF] underline cursor-pointer transition-colors"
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

                {/* ================= חלק 1: נעים להכיר ================= */}
                {currentStep === 1 && (
                  <div className="space-y-5">
                    {/* Brand Welcome Card */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="font-google-heading font-medium text-[#64748B] text-xs tracking-wider uppercase">
                            LOOK WHAT YOU CAN DO // תוכנית שגרירי Gemini 2026
                          </div>

                          <h4 className="font-google-heading font-semibold text-2xl text-[#000000] tracking-tight">
                            היי לשגרירי העתיד של Gemini!
                          </h4>

                          <p className="font-google-body text-sm text-[#334155] leading-relaxed pt-1">
                            מוכנים להוביל, לחדש ולחבר קהילה שלמה של חובבי טכנולוגיה ו-AI? אם אתם עפים על העולמות של Google ושל בינה מלאכותית, ורוצים להביא את האנרגיה הזו ישירות לקמפוס שלכם – הגעתם בדיוק למקום הנכון!
                          </p>

                          <p className="font-google-body text-xs text-[#64748B] leading-relaxed">
                            אנחנו מחפשים את מחזור שגרירי הסטודנטים הבא של Google – הטיפוסים שמזיזים עניינים, יזמים בנשמה ומובילי דעה שמוכנים לצלול לעומק ה-AI, לחבר את הקמפוס ולהביא את היצירתיות הייחודית שלהם לקדמת הבמה.
                          </p>
                        </div>

                        <div className="hidden sm:block shrink-0 pt-1">
                          <img
                            src="/speach-light-emoticon.png"
                            alt="Welcome"
                            className="w-16 h-16 object-contain"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[#3186FF] font-semibold pt-3 mt-4 border-t border-[#E2E8F0] font-google-body">
                        <span>*</span>
                        <span>מסמן שאלות חובה</span>
                      </div>
                    </div>

                    {/* Card A: פרטי קשר אישיים */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-5">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          01 // פרטים אישיים
                        </div>
                        <h4 className="text-lg font-google-heading font-semibold text-[#000000]">
                          פרטי קשר ותקשורת
                        </h4>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Full Name */}
                        <div>
                          <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                            שם מלא <span className="text-[#3186FF] font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            placeholder="ישראל ישראלי"
                            className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm transition-colors outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          {errors.fullName && <p className="text-xs text-[#3186FF] mt-1.5 font-semibold">{errors.fullName}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                            מספר טלפון נייד (לוואטסאפ) <span className="text-[#3186FF] font-bold">*</span>
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleChange('phone', e.target.value)}
                            placeholder="050-1234567"
                            className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm transition-colors outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          {errors.phone && <p className="text-xs text-[#3186FF] mt-1.5 font-semibold">{errors.phone}</p>}
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                            כתובת דוא"ל (עדיפות למייל אקדמי) <span className="text-[#3186FF] font-bold">*</span>
                          </label>
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleChange('email', e.target.value)}
                            placeholder="student@campus.ac.il"
                            className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm transition-colors outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          {errors.email && <p className="text-xs text-[#3186FF] mt-1.5 font-semibold">{errors.email}</p>}
                        </div>

                        {/* ID Number */}
                        <div>
                          <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                            מספר תעודת זהות <span className="text-[#3186FF] font-bold">*</span>
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={9}
                            value={formData.idNumber}
                            onChange={(e) => handleChange('idNumber', e.target.value.replace(/\D/g, ''))}
                            placeholder="123456789"
                            className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm transition-colors outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          {errors.idNumber && <p className="text-xs text-[#3186FF] mt-1.5 font-semibold">{errors.idNumber}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Card B: רקע אקדמי */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-5">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          02 // השכלה
                        </div>
                        <h4 className="text-lg font-google-heading font-semibold text-[#000000]">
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
                              <label className="block text-xs font-google-heading font-medium text-[#000000] mb-1">
                                שם מוסד הלימודים: <span className="text-[#3186FF]">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.customInstitution || ''}
                                onChange={(e) => handleChange('customInstitution', e.target.value)}
                                placeholder="למשל: המכללה למינהל, מכללת ספיר..."
                                className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm outline-none font-google-body placeholder-[#94A3B8]"
                              />
                              {errors.customInstitution && (
                                <p className="text-xs text-[#3186FF] mt-1 font-semibold">{errors.customInstitution}</p>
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
                              <label className="block text-xs font-google-heading font-medium text-[#000000] mb-1">
                                שם החוג / התואר: <span className="text-[#3186FF]">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.customFieldOfStudy || ''}
                                onChange={(e) => handleChange('customFieldOfStudy', e.target.value)}
                                placeholder="למשל: פיזיקה, מדעי המדינה, קרימינולוגיה..."
                                className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm outline-none font-google-body placeholder-[#94A3B8]"
                              />
                              {errors.customFieldOfStudy && (
                                <p className="text-xs text-[#3186FF] mt-1 font-semibold">{errors.customFieldOfStudy}</p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card C: תחומי עניין ונוכחות ברשת */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-6">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          03 // נוכחות ויצירתיות
                        </div>
                        <h4 className="text-lg font-google-heading font-semibold text-[#000000]">
                          תחומי עניין, יצירתיות ונוכחות ברשת
                        </h4>
                      </div>

                      {/* Hobbies and Interests */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          תחביבים ותחומי עניין (מעבר לספרי הלימוד!) <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <p className="font-google-body text-xs text-[#64748B] mb-2.5 leading-relaxed">
                          מה עושה לכם את זה? בינג' סדרות, פרויקטים של קוד לתוך הלילה, יצירת תוכן ב-TikTok, או אימונים במכון? בא לנו לדעת!
                        </p>
                        <textarea
                          rows={3}
                          maxLength={500}
                          value={formData.hobbiesAndInterests}
                          onChange={(e) => handleChange('hobbiesAndInterests', e.target.value)}
                          placeholder="ספרו לנו קצת על מה שאתם אוהבים לעשות בזמנכם הפנוי..."
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed transition-colors outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                          {errors.hobbiesAndInterests ? (
                            <p className="text-xs text-[#3186FF] font-semibold">{errors.hobbiesAndInterests}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.hobbiesAndInterests.length >= 500 ? 'text-[#3186FF] font-semibold' : ''}>
                            {formData.hobbiesAndInterests.length} / 500 תווים
                          </span>
                        </div>
                      </div>

                      {/* Digital Platforms Filter Chips */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          איפה אתם הכי אוהבים לשתף מחשבות ויצירות שלכם ברשת?
                          <span className="text-xs text-[#64748B] font-normal mr-1.5">(אופציונלי אך מומלץ)</span>
                        </label>
                        <p className="font-google-body text-xs text-[#64748B] mb-3">
                          בלוג, YouTube, LinkedIn, Instagram, TikTok, GitHub, אתר אישי או כל מקום אחר שבו הנוכחות הדיגיטלית שלכם בולטת.
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {DIGITAL_PLATFORMS.map((plat) => {
                            const isSelected = formData.preferredPlatforms?.includes(plat);
                            return (
                              <button
                                key={plat}
                                type="button"
                                onClick={() => togglePlatform(plat)}
                                className={`px-4 py-2 rounded-full text-xs transition-colors cursor-pointer flex items-center gap-1.5 border ${
                                  isSelected
                                    ? 'bg-[#3186FF] text-[#FFFFFF] border-[#3186FF] font-google-heading font-semibold'
                                    : 'bg-[#F0F4FA] text-[#000000] border-[#DCE4F0] hover:border-[#000000] font-google-heading font-medium'
                                }`}
                              >
                                {isSelected ? <Check className="w-3.5 h-3.5 text-[#FFFFFF] stroke-[2.5]" /> : <span className="text-[#64748B]">+</span>}
                                <span>{plat}</span>
                              </button>
                            );
                          })}
                        </div>

                        {formData.preferredPlatforms?.includes('אחר') && (
                          <div className="mt-3">
                            <label className="block text-xs font-google-heading font-medium text-[#000000] mb-1">
                              היכן אתם אוהבים לפרסם תוכן? <span className="text-[#3186FF]">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.customPlatform || ''}
                              onChange={(e) => handleChange('customPlatform', e.target.value)}
                              placeholder="למשל: X (Twitter), Substack, קבוצת וואטסאפ, פודקאסט..."
                              className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm outline-none font-google-body placeholder-[#94A3B8]"
                            />
                            {errors.customPlatform && (
                              <p className="text-xs text-[#3186FF] mt-1 font-semibold">{errors.customPlatform}</p>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Social Media Links */}
                      <div className="pt-4 border-t border-[#E2E8F0]">
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-3">
                          קישורים לפרופילים ברשתות החברתיות (מומלץ):
                        </label>
                        <div className="grid sm:grid-cols-2 gap-3.5">
                          <input
                            type="url"
                            value={formData.linkedInUrl || ''}
                            onChange={(e) => handleChange('linkedInUrl', e.target.value)}
                            placeholder="פרופיל LinkedIn"
                            className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-xs text-[#000000] outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          <input
                            type="url"
                            value={formData.tiktokUrl || ''}
                            onChange={(e) => handleChange('tiktokUrl', e.target.value)}
                            placeholder="פרופיל TikTok"
                            className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-xs text-[#000000] outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          <input
                            type="url"
                            value={formData.instagramUrl || ''}
                            onChange={(e) => handleChange('instagramUrl', e.target.value)}
                            placeholder="פרופיל Instagram"
                            className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-xs text-[#000000] outline-none font-google-body placeholder-[#94A3B8]"
                          />
                          <input
                            type="url"
                            value={formData.youtubeUrl || ''}
                            onChange={(e) => handleChange('youtubeUrl', e.target.value)}
                            placeholder="YouTube / GitHub / אתר אישי"
                            className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-xs text-[#000000] outline-none font-google-body placeholder-[#94A3B8]"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= חלק 2: הניצוץ שלכם ================= */}
                {currentStep === 2 && (
                  <div className="space-y-5">
                    {/* Header Banner — Official Core Gemini Gradient */}
                    <div className="bg-core-gemini-gradient text-[#FFFFFF] rounded-3xl p-6 sm:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-2 flex-1">
                          <div className="font-google-heading font-medium text-[#FFFFFF]/80 text-xs uppercase tracking-widest">
                            SPARK IDEAS // חלק 2 // 5 אתגרי עומק
                          </div>

                          <h4 className="font-google-heading font-semibold text-2xl text-[#FFFFFF] tracking-tight">
                            תראו לנו את הניצוץ שלכם!
                          </h4>

                          <p className="font-google-body text-sm text-[#FFFFFF]/95 leading-relaxed">
                            בלי חפירות ומאמרים ארוכים – תראו לנו את הניסיון, היכולות והחשיבה המקורית שלכם דרך האתגרים הבאים:
                          </p>
                        </div>

                        <div className="hidden sm:block shrink-0 pt-1">
                          <img
                            src="/star-emoticon.png"
                            alt="Star"
                            className="w-16 h-16 object-contain"
                          />
                        </div>
                      </div>
                    </div>

                    {/* אתגר 1: חוקרי ג'מיניי (Gemini Canvas) */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-5">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          CHALLENGE 01 // GEMINI CANVAS
                        </div>
                        <h5 className="font-google-heading font-semibold text-lg text-[#000000]">
                          אתגר 1: חוקרי ג'מיניי (חובבי ה-AI)
                        </h5>
                      </div>

                      {/* Google AI Lab Context Box */}
                      <div className="bg-[#F0F4FA] rounded-2xl p-4 sm:p-5 border border-[#DCE4F0] text-xs text-[#1E293B] leading-relaxed space-y-2">
                        <div className="font-semibold text-[#3186FF] font-google-heading uppercase tracking-wider text-[11px]">
                          פיצ'ר Gemini Canvas של Google
                        </div>
                        <p className="font-google-body text-[#334155]">
                          ל-Gemini יש פיצ'ר סופר חזק שנקרא <strong>Gemini Canvas</strong> – מרחב עבודה אינטראקטיבי שבו אפשר לבנות מסמכים דינמיים, שאלונים, כלי עבודה או "אפליקציות פשוטות" רק באמצעות פרומפטים בטקסט פשוט (ללא שום צורך ברקע בטכנולוגיה או בקוד!).
                        </p>
                        <p className="font-semibold text-[#000000] font-google-body">
                          המשימה שלכם: דמיינו שאתם רוצים לפתור בעיה או ליצור כלי עזר קטן ביום-יום של הסטודנטים בקמפוס שלכם בלחיצת כפתור.
                        </p>
                      </div>

                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          1. מה הבעיה או הצורך בקמפוס שאתם רוצים לפתור? <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <p className="font-google-body text-xs text-[#64748B] mb-2">
                          (לדוגמה: מחולל סימולציות מבחן למשפטים/רפואה, מפת דרכים לסיכום מאמרים אקדמיים, כלי הרשמה מהיר לאירוע חברתי, או לוח משימות אינטראקטיבי לעבודה קבוצתית).
                        </p>
                        <textarea
                          rows={2}
                          maxLength={400}
                          value={formData.canvasCampusProblem}
                          onChange={(e) => handleChange('canvasCampusProblem', e.target.value)}
                          placeholder="הבעיה שאני רוצה לפתור בקמפוס היא..."
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                          {errors.canvasCampusProblem ? (
                            <p className="text-xs text-[#3186FF] font-semibold">{errors.canvasCampusProblem}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.canvasCampusProblem.length >= 400 ? 'text-[#3186FF] font-semibold' : ''}>
                            {formData.canvasCampusProblem.length} / 400 תווים
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          2. איך הכלי האינטראקטיבי שלכם ב-Canvas יעבוד בפועל, ולמה Canvas מתאים לזה? <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <p className="font-google-body text-xs text-[#64748B] mb-2">
                          מה המשתמשים יראו, איזה פרומפט/הנחיה תגדירו ל-Gemini, ואיך הסטודנטים יפעלו מול התוצר? למה לדעתכם פיצ'ר כמו Canvas מתאים לזה במיוחד בהשוואה לכלים אחרים?
                        </p>
                        <textarea
                          rows={3}
                          maxLength={700}
                          value={formData.canvasSolutionDetails}
                          onChange={(e) => handleChange('canvasSolutionDetails', e.target.value)}
                          placeholder="הכלי יאפשר לסטודנטים להזין... והתוצר ב-Canvas יציג... בחרתי ב-Canvas כי..."
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                          {errors.canvasSolutionDetails ? (
                            <p className="text-xs text-[#3186FF] font-semibold">{errors.canvasSolutionDetails}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.canvasSolutionDetails.length >= 700 ? 'text-[#3186FF] font-semibold' : ''}>
                            {formData.canvasSolutionDetails.length} / 700 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 2: בדיקת וייב ויראלי (יוצרי התוכן) */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-5">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          CHALLENGE 02 // CONTENT &amp; REACH
                        </div>
                        <h5 className="font-google-heading font-semibold text-lg text-[#000000]">
                          אתגר 2: בדיקת וייב ויראלי (יוצרי התוכן)
                        </h5>
                      </div>

                      <p className="font-google-body text-xs text-[#475569] leading-relaxed">
                        שתפו קישור לפוסט, סרטון (Reels / TikTok / LinkedIn) או תוכן שיצרתם בעבר שאתם ממש גאים בו:
                      </p>

                      <div>
                        <input
                          type="url"
                          value={formData.viralContentUrl}
                          onChange={(e) => handleChange('viralContentUrl', e.target.value)}
                          placeholder="קישור לפוסט / סרטון (אופציונלי אך מומלץ)"
                          className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm outline-none font-google-body placeholder-[#94A3B8]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          מה הפך את התוכן למוצלח, ואיזה ערך הקהל שלכם קיבל ממנו? <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <textarea
                          rows={2}
                          maxLength={500}
                          value={formData.viralContentDescription}
                          onChange={(e) => handleChange('viralContentDescription', e.target.value)}
                          placeholder="התוכן עבד מעולה כי... והערך המרכזי שהקהל לקח ממנו היה..."
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                          {errors.viralContentDescription ? (
                            <p className="text-xs text-[#3186FF] font-semibold">{errors.viralContentDescription}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.viralContentDescription.length >= 500 ? 'text-[#3186FF] font-semibold' : ''}>
                            {formData.viralContentDescription.length} / 500 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 3: בוני הקהילה (מחברי הקמפוס) */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-4">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          CHALLENGE 03 // COMMUNITY
                        </div>
                        <h5 className="font-google-heading font-semibold text-lg text-[#000000]">
                          אתגר 3: בוני הקהילה (מחברי הקמפוס)
                        </h5>
                      </div>

                      <label className="block text-sm font-google-heading font-medium text-[#000000]">
                        ספרו לנו על פעם שבה הובלתם פרויקט, יוזמה או אירוע מאפס (באקדמיה, בצבא, או בקהילת סטודנטים). מה היה האתגר הכי מורכב בדרך, ואיך רתמתם אנשים לעבודה משותפת כדי להגיע לתוצאה? <span className="text-[#3186FF] font-bold">*</span>
                      </label>
                      <textarea
                        rows={3}
                        maxLength={800}
                        value={formData.communityLeadershipStory}
                        onChange={(e) => handleChange('communityLeadershipStory', e.target.value)}
                        placeholder="הקמתי / הובלתי את... האתגר המרכזי היה... הצלחתי לרתום אנשים על ידי..."
                        className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                      />
                      <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                        {errors.communityLeadershipStory ? (
                          <p className="text-xs text-[#3186FF] font-semibold">{errors.communityLeadershipStory}</p>
                        ) : (
                          <span />
                        )}
                        <span className={formData.communityLeadershipStory.length >= 800 ? 'text-[#3186FF] font-semibold' : ''}>
                          {formData.communityLeadershipStory.length} / 800 תווים
                        </span>
                      </div>
                    </div>

                    {/* אתגר 4: ניצוץ בקמפוס (המפעילים היצירתיים) */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-4">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          CHALLENGE 04 // CAMPUS POP-UP
                        </div>
                        <h5 className="font-google-heading font-semibold text-lg text-[#000000]">
                          אתגר 4: ניצוץ בקמפוס (המפעילים היצירתיים)
                        </h5>
                      </div>

                      <p className="font-google-body text-xs text-[#475569] leading-relaxed">
                        אנחנו רוצים לשנות מהקצה לקצה את הדרך שבה סטודנטים נעזרים ב-AI בקמפוס! תציעו רעיון מפתיע ומחוץ לקופסה לאירוע שטח או פעילות פופ-אפ בקמפוס (בדשא, בספריה, או בין ההרצאות) שתשנה לחלוטין את האופן שבו סטודנטים משתמשים ב-Gemini וב-Gemini Notebook ביום-יום האקדמי שלהם.
                      </p>

                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1">
                          מה הרעיון, איך הוא נראה בפועל, ומה יגרום לסטודנטים לעצור הכל ולהשתתף? (זקקו את זה ל-2–4 משפטים חדים!) <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <textarea
                          rows={3}
                          maxLength={500}
                          value={formData.campusPopUpIdea}
                          onChange={(e) => handleChange('campusPopUpIdea', e.target.value)}
                          placeholder="הרעיון שלי הוא אירוע שטח שבו... הסטודנטים יחוו... ומה שימשוך אותם לעצור ולהשתתף הוא..."
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                          {errors.campusPopUpIdea ? (
                            <p className="text-xs text-[#3186FF] font-semibold">{errors.campusPopUpIdea}</p>
                          ) : (
                            <span />
                          )}
                          <span className={formData.campusPopUpIdea.length >= 500 ? 'text-[#3186FF] font-semibold' : ''}>
                            {formData.campusPopUpIdea.length} / 500 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* אתגר 5: מד האהבה לגוגל (מספרי הסיפורים) */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-4">
                      <div className="pb-4 border-b border-[#E2E8F0]">
                        <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                          CHALLENGE 05 // WHY GEMINI AMBASSADOR
                        </div>
                        <h5 className="font-google-heading font-semibold text-lg text-[#000000]">
                          אתגר 5: מד האהבה לגוגל (מספרי הסיפורים)
                        </h5>
                      </div>

                      <label className="block text-sm font-google-heading font-medium text-[#000000]">
                        למה אתם באמת רוצים להיות שגרירי Google Gemini? <span className="text-[#3186FF] font-bold">*</span>
                      </label>
                      <textarea
                        rows={3}
                        maxLength={700}
                        value={formData.whyGoogleGeminiAmbassador}
                        onChange={(e) => handleChange('whyGoogleGeminiAmbassador', e.target.value)}
                        placeholder="החיבור שלי ל-Google ול-AI התחיל כאשר... חשוב לי להוביל את התוכנית הזו בקמפוס שלי כי..."
                        className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                      />
                      <div className="flex items-center justify-between mt-1 text-[11px] text-[#64748B] font-google-body">
                        {errors.whyGoogleGeminiAmbassador ? (
                          <p className="text-xs text-[#3186FF] font-semibold">{errors.whyGoogleGeminiAmbassador}</p>
                        ) : (
                          <span />
                        )}
                        <span className={formData.whyGoogleGeminiAmbassador.length >= 700 ? 'text-[#3186FF] font-semibold' : ''}>
                          {formData.whyGoogleGeminiAmbassador.length} / 700 תווים
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* ================= חלק 3: רגע הפיץ' ================= */}
                {currentStep === 3 && (
                  <div className="space-y-5">
                    {/* Video Pitch Hero Card */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-8 space-y-5">
                      <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
                        <div>
                          <div className="text-[11px] font-google-heading font-medium text-[#64748B] uppercase tracking-widest mb-1">
                            PART 03 // VIDEO PITCH
                          </div>
                          <h4 className="font-google-heading font-semibold text-xl text-[#000000]">
                            חלק 3: רגע הפיץ'
                          </h4>
                        </div>
                        <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#3186FF] text-[#FFFFFF] flex items-center gap-1.5 font-google-heading">
                          <Video className="w-3.5 h-3.5" />
                          <span>60–90 שניות</span>
                        </span>
                      </div>

                      {/* Video Brief Card */}
                      <div className="bg-[#F0F4FA] border border-[#DCE4F0] rounded-2xl p-5 space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1">
                            <h5 className="font-google-heading font-semibold text-sm text-[#000000]">
                              אל תתביישו מהמצלמה! העלו סרטון קצר (60–90 שניות) בקישור פתוח:
                            </h5>
                            <p className="font-google-body text-xs text-[#475569]">
                              קישור פתוח ב-Google Drive / YouTube Unlisted / TikTok / Reels הכולל:
                            </p>
                          </div>
                          <img
                            src="/speaker-emoticon.png"
                            alt="Speaker"
                            className="w-14 h-14 object-contain hidden sm:block shrink-0"
                          />
                        </div>

                        <div className="space-y-2 text-xs text-[#334155] bg-[#FFFFFF] p-4 rounded-xl border border-[#DCE4F0] font-google-body">
                          <div>
                            <strong className="text-[#000000]">• חלק א': היכרות מהירה</strong> — מי אתם ומה האנרגיה והוייב שאתם מביאים לשולחן?
                          </div>
                          <div>
                            <strong className="text-[#000000]">• חלק ב': ה-Study Hack שלכם ב-AI</strong> — תספרו לנו על Gemini / Gemini Notebook Study Hack חכם, פרקטי ומפתיע שפותר משימה אקדמית אמיתית, אתגר לימודי, או באג בקוד.
                          </div>
                          <div className="text-[#3186FF] font-semibold pt-2 border-t border-[#E2E8F0]">
                            טיפ ובונוס למעזים: יתרון למי שישלבו בסרטון גם הדגמה בלייב על המסך!
                          </div>
                        </div>
                      </div>

                      {/* Video URL Input */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                          קישור לסרטון הפיץ' שלכם <span className="text-[#3186FF] font-bold">*</span>
                        </label>
                        <p className="font-google-body text-xs text-[#64748B] mb-2">
                          מדביקים את הקישור לסרטון ישירות בטופס – אין צורך להעלות קבצים! (ודאו שהרשאות הצפייה פתוחות)
                        </p>
                        <input
                          type="url"
                          value={formData.videoPitchUrl}
                          onChange={(e) => handleChange('videoPitchUrl', e.target.value)}
                          placeholder="https://drive.google.com/... או https://youtube.com/watch?v=..."
                          className="w-full px-4 py-3 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        {errors.videoPitchUrl && (
                          <p className="text-xs text-[#3186FF] mt-1.5 font-semibold">{errors.videoPitchUrl}</p>
                        )}
                      </div>

                      {/* Study Hack Summary */}
                      <div>
                        <label className="block text-sm font-google-heading font-medium text-[#000000] mb-1.5">
                          תקציר ה-Study Hack שלכם (בשורה או שתיים):
                        </label>
                        <textarea
                          rows={2}
                          maxLength={250}
                          value={formData.studyHackSummary || ''}
                          onChange={(e) => handleChange('studyHackSummary', e.target.value)}
                          placeholder="בקצרה: מה ה-Study Hack שהצגתם בסרטון?"
                          className="w-full p-4 rounded-2xl border border-[#DCE4F0] hover:border-[#000000] focus:border-[#3186FF] bg-[#F0F4FA] focus:bg-[#FFFFFF] text-[#000000] text-sm leading-relaxed outline-none font-google-body placeholder-[#94A3B8]"
                        />
                        <div className="flex items-center justify-end mt-1 text-[11px] text-[#64748B] font-google-body">
                          <span className={(formData.studyHackSummary || '').length >= 250 ? 'text-[#3186FF] font-semibold' : ''}>
                            {(formData.studyHackSummary || '').length} / 250 תווים
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Terms & Consent Card */}
                    <div className="bg-[#FFFFFF] rounded-3xl border border-[#DCE4F0] p-6 sm:p-7 space-y-4">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.agreedToTerms}
                          onChange={(e) => handleChange('agreedToTerms', e.target.checked)}
                          className="mt-1 w-4 h-4 rounded text-[#3186FF] cursor-pointer bg-[#F0F4FA] border-[#DCE4F0]"
                        />
                        <span className="font-google-body text-xs text-[#334155] leading-relaxed select-none">
                          אני מאשר/ת שהפרטים שמילאתי נכונים ומדויקים, מסכים/ה ל
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              onOpenTerms?.();
                            }}
                            className="text-[#3186FF] underline hover:text-[#000000] mx-1 font-semibold inline"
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
                            className="text-[#3186FF] underline hover:text-[#000000] mx-1 font-semibold inline"
                          >
                            מדיניות הפרטיות
                          </button>
                          של התוכנית (לרבות אחסון המידע במערכות גרוניטק ומחיקת נתוני מועמדים שלא יתקבלו בתוך 60 ימים), ומביע/ה את נכונותי לקחת חלק פעיל בתוכנית שגרירי Google Student Ambassadors בישראל לשנת 2026.
                        </span>
                      </label>
                      {errors.agreedToTerms && (
                        <p className="text-xs text-[#3186FF] mt-1 font-semibold">{errors.agreedToTerms}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Navigation Controls Bar */}
                <div className="bg-[#FFFFFF] rounded-2xl border border-[#DCE4F0] p-4 sm:p-5 flex items-center justify-between">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-6 py-2.5 rounded-full border border-[#DCE4F0] hover:border-[#000000] bg-[#F0F4FA] hover:bg-[#000000] text-[#000000] hover:text-[#FFFFFF] text-xs sm:text-sm font-google-heading font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                      <span>חזרה</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-[#64748B] font-google-body">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3186FF]" />
                      <span>הטיוטה נשמרת אוטומטית בדפדפן</span>
                    </div>
                  )}

                  {currentStep < TOTAL_STEPS ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="bg-[#3186FF] hover:bg-[#000000] text-[#FFFFFF] px-8 py-2.5 rounded-full text-xs sm:text-sm font-google-heading font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>המשך לשלב הבא</span>
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#000000] hover:bg-[#3186FF] text-[#FFFFFF] px-9 py-3 rounded-full text-sm font-google-heading font-semibold transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>שולח מועמדות למערכת...</span>
                      ) : (
                        <>
                          <span>שליחת מועמדות לתוכנית השגרירים</span>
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
