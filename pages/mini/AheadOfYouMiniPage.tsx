import React, { useState, useEffect, useRef } from 'react';
import {
  Check,
  CheckCircle2,
  AlertCircle,
  X,
  ChevronRight,
  ChevronLeft,
  Menu,
  Share2,
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { LegalModals } from '../../components/LegalModals';
import { saveInquiry } from '../../utils/inquiryStorage';

// Program Contacts
const CONTACTS = {
  dalit: {
    name: 'דלית כורה',
    shortName: 'דלית',
    phone: '050-8353731',
    cleanNumber: '972508353731',
    message: encodeURIComponent(
      'היי דלית, אני מתעניינת בתוכנית "עוד לפנייך" (60+) והגעתי ישירות מדף הנחיתה של התוכנית. אשמח לשמוע פרטים נוספים.'
    ),
  },
  elsie: {
    name: 'אלסי זיסלמן',
    shortName: 'אלסי',
    phone: '054-7458668',
    cleanNumber: '972547458668',
    message: encodeURIComponent(
      'היי אלסי, אני מתעניינת בתוכנית "עוד לפנייך" (60+) והגעתי ישירות מדף הנחיתה של התוכנית. אשמח לשמוע פרטים נוספים.'
    ),
  },
};

// 5 Sessions Data
const SESSIONS = [
  {
    tabLabel: '1. הגוף והבריאות',
    title: 'הגוף שלנו, הבריאות ואיכות החיים',
    description:
      'מה משתנה בגוף עם השנים? נדבר על בריאות, חיוניות ותנועה, ועל מה שיכול לעזור לנו להמשיך להרגיש טוב וליהנות מהחיים.',
  },
  {
    tabLabel: '2. המשפחה והיחסים',
    title: 'המשפחה שלנו והיחסים שמשתנים',
    description:
      'הילדים גדלים, לפעמים יש נכדים והתפקידים שלנו משתנים. איך מוצאים את האיזון בין להיות שם בשביל כולם לבין להיות קשובה גם לעצמך?',
  },
  {
    tabLabel: '3. הזמן והבחירות',
    title: 'הזמן שלי והבחירות שלי',
    description:
      'כשהקצב משתנה ונפתחות אפשרויות חדשות, איך בוחרים מה מתאים לנו? נדבר על עצמאות, זמן אישי והחופש לעצב את היום־יום שלנו.',
  },
  {
    tabLabel: '4. חברות וקשרים',
    title: 'חברות וקשרים משמעותיים',
    description:
      'איך שומרים על חברויות לאורך השנים, יוצרים קשרים חדשים ומטפחים מעגלים חברתיים שמעניקים לנו תחושת שייכות?',
  },
  {
    tabLabel: '5. סקרנות והתחדשות',
    title: 'סקרנות, התחדשות וכל מה שעוד אפשר',
    description:
      'על למידה, תחומי עניין, עשייה והתנסויות חדשות. כי גם אחרי כל מה שכבר חווינו, תמיד אפשר לגלות משהו חדש.',
  },
];

const SESSION_THEMES = [
  {
    pillActive: 'bg-[#982D49] text-white border-[#982D49]',
    pillInactive: 'bg-[#FAF1F3] text-[#7A2139] border-[#D68B98]/50 hover:border-[#982D49]',
    dotColor: 'bg-[#982D49]',
    cardBorder: 'border-[#982D49]/25',
    titleText: 'text-[#982D49]',
    boxBg: 'bg-[#FAF2F4] border border-[#982D49]/15',
    arrowHover: 'hover:bg-[#982D49] text-[#7A2139] border-[#D68B98]/45',
  },
  {
    pillActive: 'bg-[#476653] text-white border-[#476653]',
    pillInactive: 'bg-[#EEF4F0] text-[#355040] border-[#476653]/35 hover:border-[#476653]',
    dotColor: 'bg-[#476653]',
    cardBorder: 'border-[#476653]/25',
    titleText: 'text-[#355040]',
    boxBg: 'bg-[#F2F6F3] border border-[#476653]/15',
    arrowHover: 'hover:bg-[#476653] text-[#355040] border-[#476653]/35',
  },
  {
    pillActive: 'bg-[#7D3248] text-white border-[#7D3248]',
    pillInactive: 'bg-[#F5EAEF] text-[#662639] border-[#7D3248]/35 hover:border-[#7D3248]',
    dotColor: 'bg-[#7D3248]',
    cardBorder: 'border-[#7D3248]/25',
    titleText: 'text-[#7D3248]',
    boxBg: 'bg-[#F7EEF2] border border-[#7D3248]/15',
    arrowHover: 'hover:bg-[#7D3248] text-[#662639] border-[#7D3248]/35',
  },
  {
    pillActive: 'bg-[#365B4B] text-white border-[#365B4B]',
    pillInactive: 'bg-[#EAF2EE] text-[#2A493C] border-[#365B4B]/35 hover:border-[#365B4B]',
    dotColor: 'bg-[#365B4B]',
    cardBorder: 'border-[#365B4B]/25',
    titleText: 'text-[#2A493C]',
    boxBg: 'bg-[#EEF5F1] border border-[#365B4B]/15',
    arrowHover: 'hover:bg-[#365B4B] text-[#2A493C] border-[#365B4B]/35',
  },
  {
    pillActive: 'bg-[#A14552] text-white border-[#A14552]',
    pillInactive: 'bg-[#FAEEF0] text-[#84333F] border-[#A14552]/35 hover:border-[#A14552]',
    dotColor: 'bg-[#A14552]',
    cardBorder: 'border-[#A14552]/25',
    titleText: 'text-[#84333F]',
    boxBg: 'bg-[#FBF2F3] border border-[#A14552]/15',
    arrowHover: 'hover:bg-[#A14552] text-[#84333F] border-[#A14552]/35',
  },
];

// 3 Main Testimonials (from Bein Levein workshops)
const TESTIMONIALS = [
  {
    quote:
      'לקחתי איתי את האהבה, מאור הפנים, החברויות החדשות, התכנים והידע, ובעיקר את הרצון להמשיך ולממש את היכולות שלי וליהנות מהדרך.',
    author: 'ענבל ס׳',
    accent: 'burgundy' as const,
  },
  {
    quote: 'סדנה מושקעת, חווייתית ומוצלחת שהשאירה טעם של עוד. חברותא מעולה וצוות מדהים.',
    author: 'איילת',
    accent: 'sage' as const,
  },
  {
    quote: 'למדתי שאני לא לבד בתהליך. פגשתי נשים מקסימות וחמות, חיכיתי בכל פעם למפגש הבא.',
    author: 'ענת י׳',
    accent: 'burgundy' as const,
  },
];

// Shared Benefits (4 items)
const WHAT_YOU_GET = [
  {
    title: 'ידע שעושה סדר',
    description:
      'מפגשים עם נשות מקצוע מנוסות, מידע רלוונטי ונקודות מבט חדשות על נושאים שנוגעים לחיים שלך היום.',
  },
  {
    title: 'כלים והתנסויות לחיים עצמם',
    description:
      'כלים מעשיים, התנסויות חווייתיות וחומרי תוכן שנבחרו במיוחד למשתתפות.',
  },
  {
    title: 'חיבור, שיח וחברותא טובה',
    description:
      'מרחב נשי לשיחה פתוחה, היכרות עם נשים חדשות, שיתוף, הקשבה וצחוק משותף.',
  },
  {
    title: 'חוויה מוקפדת ומפנקת',
    description:
      'חמישה מפגשים בני שעתיים וחצי עד שלוש שעות, הנחיה וליווי לאורך התוכנית, כיבוד ואירוח, הפתעות קטנות וקבוצת וואטסאפ מלווה.',
  },
];

// Kfar Saba Form Registration Options
const REGISTRATION_OPTIONS = [
  {
    id: 'reg_personal',
    label: 'הרשמה אישית | 750 ₪',
  },
  {
    id: 'reg_friend',
    label: 'הרשמה יחד עם חברה | 710 ₪ לכל אחת, עד 31.12.26',
  },
  {
    id: 'reg_undecided',
    label: 'עדיין מתלבטת',
  },
];

// Share Button with Native Share or Modal Fallback
const ShareButton: React.FC<{
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'pill';
  text?: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ className = '', variant = 'secondary', text = 'שתפי חברה', size = 'md' }) => {
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const publicBase = 'https://ais-pre-jttptouynfsjqnrg3kuoj3-29867443297.europe-west1.run.app';
  const shareUrl =
    typeof window !== 'undefined' &&
    !window.location.hostname.includes('ais-dev') &&
    !window.location.hostname.includes('localhost')
      ? `${window.location.origin}/#/ahead-of-you`
      : `${publicBase}/#/ahead-of-you`;

  const shareText = `היי, נתקלתי ב״עוד לפנייך״, תוכנית לנשים 60+ מבית בין לבין, וחשבתי עלייך. חמישה מפגשים של תוכן, חוויה וחברותא טובה. בהרשמה משותפת עד 31.12 יש גם מחיר מיוחד ומפגש בונוס במתנה. שווה להציץ!\n\n${shareUrl}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  const handleShare = async () => {
    if (navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
      try {
        await navigator.share({
          title: 'עוֹד לְפָנַיִךְ | תוכנית לנשים 60+ מבית בין לבין',
          text: 'היי, נתקלתי ב״עוד לפנייך״, תוכנית לנשים 60+ מבית בין לבין, וחשבתי עלייך. חמישה מפגשים של תוכן, חוויה וחברותא טובה. בהרשמה משותפת עד 31.12 יש גם מחיר מיוחד ומפגש בונוס במתנה. שווה להציץ!',
          url: shareUrl,
        });
        return;
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          setShowModal(true);
        }
        return;
      }
    }
    setShowModal(true);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback ignored
    }
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs sm:text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm sm:text-base gap-2',
    lg: 'px-6 py-3 text-base sm:text-lg gap-2.5 font-bold',
  }[size];

  const variantClasses = {
    primary: 'bg-[#982D49] hover:bg-[#7A2139] text-white shadow-sm hover:shadow active:scale-[0.98]',
    secondary: 'bg-[#476653] hover:bg-[#385242] text-white shadow-sm hover:shadow active:scale-[0.98]',
    outline:
      'border-2 border-[#476653] text-[#476653] hover:bg-[#476653] hover:text-white bg-white active:scale-[0.98]',
    pill: 'bg-white hover:bg-[#FAF1F3] text-[#982D49] border border-[#982D49]/35 shadow-2xs hover:shadow-xs active:scale-[0.98]',
  }[variant];

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex items-center justify-center rounded-full font-bold transition-all cursor-pointer select-none whitespace-nowrap shrink-0 ${sizeClasses} ${variantClasses} ${className}`}
        aria-label="שתפי חברה בתוכנית עוד לפנייך"
      >
        <Share2 size={size === 'sm' ? 15 : size === 'lg' ? 19 : 16} />
        <span>{text}</span>
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
          onClick={() => setShowModal(false)}
        >
          <div
            dir="rtl"
            className="bg-white rounded-3xl max-w-sm w-full p-6 text-right shadow-2xl border border-[#D68B98]/30 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D68B98]/20 pb-3">
              <h3 className="text-lg font-bold text-[#982D49]">שתפי חברה בתוכנית</h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 cursor-pointer"
                aria-label="סגירה"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#2C2422]/90 leading-relaxed">
              שלחי לחברה קישור ישיר לתוכנית ״עוד לפנייך״. בהרשמה משותפת עד 31.12.26 שתיכן נהנות מהמחיר המיוחד וממפגש בונוס במתנה.
            </p>

            <div className="space-y-2.5 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full font-bold flex items-center justify-center gap-2 text-sm sm:text-base shadow-sm transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 text-white" />
                <span>שליחה בווטסאפ לחברה</span>
              </a>

              <button
                type="button"
                onClick={copyToClipboard}
                className="w-full py-3.5 px-4 bg-[#FAF1F3] hover:bg-[#F3E2E6] text-[#982D49] rounded-full font-bold flex items-center justify-center gap-2 text-sm sm:text-base border border-[#982D49]/20 transition-colors cursor-pointer"
              >
                {copied ? <Check size={16} className="text-green-600" /> : <Share2 size={16} />}
                <span>{copied ? 'הקישור הועתק!' : 'העתקת קישור לדף'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const AheadOfYouMiniPage: React.FC<{ embedded?: boolean; id?: string }> = ({
  embedded = false,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<string>('הרשמה אישית | 750 ₪');
  const [audienceOption, setAudienceOption] = useState<'sharon' | 'national' | null>(null);
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [showPricingWaOptions, setShowPricingWaOptions] = useState<boolean>(false);

  const sharonPanelRef = useRef<HTMLDivElement>(null);
  const nationalFormRef = useRef<HTMLElement>(null);
  const kfarSabaFormRef = useRef<HTMLElement>(null);

  // Main Kfar Saba registration form fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consentUpdates, setConsentUpdates] = useState(true);
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    phone?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    fullName: string;
    selectedPlan: string;
  } | null>(null);

  // National / locality inquiry form fields
  const [nationalName, setNationalName] = useState('');
  const [nationalPhone, setNationalPhone] = useState('');
  const [nationalTown, setNationalTown] = useState('');
  const [nationalHosting, setNationalHosting] = useState('');
  const [nationalErrors, setNationalErrors] = useState<{
    name?: string;
    phone?: string;
    town?: string;
  }>({});
  const [isNationalSubmitting, setIsNationalSubmitting] = useState(false);
  const [isNationalSubmitted, setIsNationalSubmitted] = useState(false);
  const [submittedNationalLead, setSubmittedNationalLead] = useState<{
    name: string;
    town: string;
  } | null>(null);

  // Floating WhatsApp widget open state
  const [isWaWidgetOpen, setIsWaWidgetOpen] = useState(false);
  const waWidgetRef = useRef<HTMLDivElement>(null);

  // Sticky header mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Legal Modals
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  // Interactive Sessions & Testimonials gallery states
  const [activeSessionIdx, setActiveSessionIdx] = useState<number>(0);
  const [sessionTouchStart, setSessionTouchStart] = useState<number | null>(null);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState<number>(0);
  const [testimonialTouchStart, setTestimonialTouchStart] = useState<number | null>(null);

  const nextSession = () => setActiveSessionIdx((prev) => (prev + 1) % SESSIONS.length);
  const prevSession = () =>
    setActiveSessionIdx((prev) => (prev === 0 ? SESSIONS.length - 1 : prev - 1));
  const handleSessionTouchStart = (e: React.TouchEvent) =>
    setSessionTouchStart(e.touches[0].clientX);
  const handleSessionTouchEnd = (e: React.TouchEvent) => {
    if (sessionTouchStart === null) return;
    const diff = sessionTouchStart - e.changedTouches[0].clientX;
    if (diff > 45) nextSession();
    if (diff < -45) prevSession();
    setSessionTouchStart(null);
  };

  const nextTestimonial = () =>
    setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  const prevTestimonial = () =>
    setActiveTestimonialIdx((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  const handleTestimonialTouchStart = (e: React.TouchEvent) =>
    setTestimonialTouchStart(e.touches[0].clientX);
  const handleTestimonialTouchEnd = (e: React.TouchEvent) => {
    if (testimonialTouchStart === null) return;
    const diff = testimonialTouchStart - e.changedTouches[0].clientX;
    if (diff > 45) nextTestimonial();
    if (diff < -45) prevTestimonial();
    setTestimonialTouchStart(null);
  };

  const currentSession = SESSIONS[activeSessionIdx];
  const currentSessionTheme = SESSION_THEMES[activeSessionIdx % SESSION_THEMES.length];
  const currentTestimonial = TESTIMONIALS[activeTestimonialIdx];

  useEffect(() => {
    if (!embedded) {
      document.title = 'עוֹד לְפָנַיִךְ | תוכנית לנשים 60+ | בין לבין';
      window.scrollTo(0, 0);
    }
  }, [embedded]);

  // Click outside listener for WhatsApp floating widget
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (waWidgetRef.current && !waWidgetRef.current.contains(e.target as Node)) {
        setIsWaWidgetOpen(false);
      }
    };
    if (isWaWidgetOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [isWaWidgetOpen]);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const openKfarSabaForm = (planLabel?: string) => {
    setAudienceOption('sharon');
    if (planLabel) {
      setSelectedPlan(planLabel);
    }
    setIsFormOpen(true);
    setTimeout(() => {
      if (kfarSabaFormRef.current) {
        const yOffset = -80;
        const y =
          kfarSabaFormRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        scrollToSection('contact-form-box');
      }
    }, 80);
  };

  const handleSelectAudienceOption = (option: 'sharon' | 'national') => {
    setAudienceOption(option);
    if (option === 'sharon') {
      setTimeout(() => {
        if (sharonPanelRef.current) {
          const yOffset = -80;
          const y = sharonPanelRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 60);
    } else {
      setIsFormOpen(false);
      setTimeout(() => {
        if (nationalFormRef.current) {
          const yOffset = -80;
          const y =
            nationalFormRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        } else {
          scrollToSection('national-region-form');
        }
      }, 80);
    }
  };

  const handleEndingCtaClick = () => {
    if (audienceOption === 'sharon') {
      openKfarSabaForm();
    } else if (audienceOption === 'national') {
      scrollToSection('national-region-form');
    } else {
      scrollToSection('schedule');
    }
  };

  const validatePhone = (val: string) => {
    const clean = val.replace(/[\s-]/g, '');
    return /^(05\d{8}|0[23489]\d{7})$/.test(clean);
  };

  const validateEmail = (val: string) => {
    return !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { fullName?: string; phone?: string; email?: string } = {};

    if (!fullName.trim()) {
      errors.fullName = 'נא להזין שם מלא';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'השם קצר מדי';
    }

    if (!phone.trim()) {
      errors.phone = 'נא להזין מספר נייד';
    } else if (!validatePhone(phone.trim())) {
      errors.phone = 'נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)';
    }

    if (email.trim() && !validateEmail(email.trim())) {
      errors.email = 'כתובת המייל אינה תקינה';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    try {
      const leadRecord = {
        id: 'lead_' + Date.now(),
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        message: message.trim() || undefined,
        selectedPlan,
        consentUpdates,
        createdAt: new Date().toISOString(),
      };

      const localKey = 'od_lefanayich_inquiries';
      const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
      existing.unshift(leadRecord);
      localStorage.setItem(localKey, JSON.stringify(existing));

      await saveInquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        programs: ['עוד לפנייך', selectedPlan],
        notes: `מסלול: ${selectedPlan}. הודעה: ${message.trim() || 'אין הערות נוספות'}`,
        submittedAt: new Date().toISOString(),
        source: 'עוד לפנייך - דף נחיתה ייעודי',
        audienceType: 'private',
      });

      setSubmittedLead({ fullName: fullName.trim(), selectedPlan });
      setIsSubmitted(true);
      setIsSubmitting(false);
    } catch {
      setIsSubmitting(false);
      setFormErrors({
        phone: 'אירעה שגיאה קלה בשמירה. אנא נסי שוב או פני ישירות בווטסאפ.',
      });
    }
  };

  const handleResetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setIsSubmitted(false);
    setSubmittedLead(null);
  };

  const handleNationalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; phone?: string; town?: string } = {};

    if (!nationalName.trim()) {
      errors.name = 'נא להזין שם מלא';
    } else if (nationalName.trim().length < 2) {
      errors.name = 'השם קצר מדי';
    }

    if (!nationalPhone.trim()) {
      errors.phone = 'נא להזין מספר נייד';
    } else if (!validatePhone(nationalPhone.trim())) {
      errors.phone = 'נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)';
    }

    if (!nationalTown.trim()) {
      errors.town = 'נא לציין את שם היישוב';
    } else if (nationalTown.trim().length < 2) {
      errors.town = 'נא להזין שם יישוב תקין';
    }

    if (Object.keys(errors).length > 0) {
      setNationalErrors(errors);
      return;
    }

    setIsNationalSubmitting(true);
    setNationalErrors({});

    const trimmedName = nationalName.trim();
    const trimmedPhone = nationalPhone.trim();
    const trimmedTown = nationalTown.trim();
    const trimmedHosting = nationalHosting.trim();

    try {
      const localKey = 'od_lefanayich_inquiries';
      const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
      existing.unshift({
        id: 'lead_local_' + Date.now(),
        fullName: trimmedName,
        phone: trimmedPhone,
        town: trimmedTown,
        hostingGroup: trimmedHosting || undefined,
        selectedPlan: 'הבאת התוכנית ליישוב שלך',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(localKey, JSON.stringify(existing));

      await saveInquiry({
        fullName: trimmedName,
        phone: trimmedPhone,
        email: '',
        programs: ['עוד לפנייך', 'הבאת התוכנית ליישוב שלך'],
        notes: `יישוב: ${trimmedTown}${
          trimmedHosting
            ? ` | קבוצה או מקום אירוח: ${trimmedHosting}`
            : ' | פנייה אישית (ללא מקום אירוח מוגדר כרגע)'
        }`,
        submittedAt: new Date().toISOString(),
        source: 'עוד לפנייך - הבאת התוכנית ליישוב',
        audienceType: trimmedHosting ? 'organization' : 'private',
        organizationName: trimmedTown,
      });

      setSubmittedNationalLead({ name: trimmedName, town: trimmedTown });
      setIsNationalSubmitted(true);
      setIsNationalSubmitting(false);
    } catch {
      setIsNationalSubmitting(false);
      setNationalErrors({
        phone: 'אירעה שגיאה קלה בשמירה. אנא נסי שוב או פני אלינו ישירות בווטסאפ.',
      });
    }
  };

  const handleResetNationalForm = () => {
    setNationalName('');
    setNationalPhone('');
    setNationalTown('');
    setNationalHosting('');
    setNationalErrors({});
    setIsNationalSubmitted(false);
    setSubmittedNationalLead(null);
  };

  const dalitInquiryMsg = encodeURIComponent(
    `היי דלית, אני מתעניינת בתוכנית "עוד לפנייך" והגעתי ישירות מדף הנחיתה של התוכנית. השארתי פרטים עבור: ${selectedPlan}. שמי: ${fullName || 'מתעניינת'}.`
  );
  const elsieInquiryMsg = encodeURIComponent(
    `היי אלסי, אני מתעניינת בתוכנית "עוד לפנייך" והגעתי ישירות מדף הנחיתה של התוכנית. השארתי פרטים עבור: ${selectedPlan}. שמי: ${fullName || 'מתעניינת'}.`
  );

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F9F1EA] text-[#2C2422] font-sans antialiased selection:bg-[#D68B98]/30 selection:text-[#982D49]"
    >
      {/* STICKY TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#F9F1EA]/95 backdrop-blur-md border-b border-[#D68B98]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 sm:gap-8">
          {/* Logo & Wordmark linking to home */}
          <a
            href="/"
            className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity"
            aria-label="עוד לפנייך מבית בין לבין - חזרה לדף הבית"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white p-1 border border-[#476653]/20 shrink-0 flex items-center justify-center">
              <img
                src="/bein-levein-logo.png"
                alt="לוגו בין לבין"
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/logos/brand-main.png';
                }}
              />
            </div>
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#982D49] font-display whitespace-nowrap">
              עוֹד לְפָנַיִךְ
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-semibold text-[#476653]">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#982D49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              על התוכנית
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('sessions')}
              className="hover:text-[#982D49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              חמשת המפגשים
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('founders')}
              className="hover:text-[#982D49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              נעים להכיר
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('testimonials')}
              className="hover:text-[#982D49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              המלצות
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('schedule')}
              className="hover:text-[#982D49] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              איפה ניפגש
            </button>
          </nav>

          {/* Actions: Share Friend + Mobile Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <ShareButton variant="pill" size="sm" text="שתפי חברה" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-white border border-[#D68B98]/40 text-[#982D49] hover:bg-[#FAF1F3] transition-colors flex items-center justify-center cursor-pointer"
              aria-label="תפריט ניווט בדף"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#D68B98]/20 bg-[#FFFCF8] px-4 py-3.5 shadow-lg">
            <div className="max-w-md mx-auto space-y-1 text-right">
              {[
                { id: 'about', label: 'על התוכנית' },
                { id: 'sessions', label: 'חמשת המפגשים' },
                { id: 'founders', label: 'נעים להכיר, דלית ואלסי' },
                { id: 'testimonials', label: 'משתתפות ממליצות' },
                { id: 'schedule', label: 'איפה ניפגש?' },
                { id: 'what-you-get', label: 'מה את מקבלת?' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-right px-3.5 py-2.5 rounded-xl text-base font-semibold text-[#2C2422] hover:bg-[#FAF1F3] hover:text-[#982D49] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t border-[#D68B98]/20 mt-2">
                <a
                  href="/?section=programs"
                  className="block w-full py-2.5 px-3 bg-[#FAF1F3] text-[#982D49] rounded-xl text-sm font-bold text-center"
                >
                  לאתר הבית של בין לבין
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="about"
          className="relative overflow-hidden bg-[#F9F1EA] pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#D68B98]/20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Program Logo */}
              <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
                <div className="w-44 h-44 sm:w-60 sm:h-60 md:w-72 md:h-72 mx-auto select-none">
                  <img
                    src="/od-lefanayich-logo.png"
                    alt="תוכנית עוד לפנייך (60+) מבית בין לבין"
                    className="w-full h-full object-contain drop-shadow-sm"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/logos/ahead-of-you.png';
                    }}
                  />
                </div>
              </div>

              {/* Hero Copy */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4 text-center lg:text-right order-2 lg:order-1">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#982D49] font-display leading-tight tracking-tight">
                  עוד לפנייך
                </h1>

                <p className="text-base sm:text-lg md:text-xl font-bold text-[#476653]">
                  תוכנית לנשים 60+ מבית בין לבין
                </p>

                <h2 className="text-2xl sm:text-3xl font-bold text-[#2C2422] font-display leading-snug text-balance">
                  כבר למדת דבר או שניים על החיים. תארי לך כמה עוד אפשר לגלות.
                </h2>

                <div className="space-y-2.5 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  <p>
                    חמישה מפגשים שמשלבים ידע מקצועי, התנסויות חווייתיות, שיחות פתוחות והיכרות עם
                    נשים שנמצאות בשלב חיים דומה.
                  </p>
                  <p>
                    נדבר על הגוף והבריאות, המשפחה והיחסים, הזמן והבחירות שלנו, חברות ועל כל מה
                    שעוד מסקרן אותנו לגלות ולנסות.
                  </p>
                  <p className="font-bold text-[#982D49]">
                    כי עם כל מה שכבר צברת בדרך, יש עוד הרבה לפנייך.
                  </p>
                </div>

                <div className="pt-2 flex justify-center lg:justify-start">
                  <button
                    type="button"
                    onClick={() => scrollToSection('sessions')}
                    className="w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-bold text-white bg-[#982D49] hover:bg-[#7A2139] active:scale-[0.99] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer min-h-[52px]"
                  >
                    לגלות את נושאי המפגשים
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FIVE SESSIONS GALLERY */}
        <section
          id="sessions"
          className="py-12 sm:py-16 bg-[#FFFCF8] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#982D49] font-display leading-tight text-balance">
                חמישה מפגשים. על מה שמשתנה, על מה שחשוב ועל מה שעוד אפשר.
              </h2>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-4 rounded-full" />
            </div>

            {/* 5 Session Selector Tabs */}
            <div className="max-w-4xl mx-auto mb-6">
              <div
                className="flex sm:flex-wrap items-center sm:justify-center gap-2 sm:gap-2.5 overflow-x-auto pb-2 sm:pb-0 px-1"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {SESSIONS.map((session, idx) => {
                  const isActive = idx === activeSessionIdx;
                  const tabTheme = SESSION_THEMES[idx % SESSION_THEMES.length];
                  return (
                    <button
                      key={session.title}
                      type="button"
                      onClick={() => setActiveSessionIdx(idx)}
                      className={`flex-none px-4 py-2.5 rounded-full text-sm sm:text-base font-bold transition-all cursor-pointer border-2 whitespace-nowrap min-h-[44px] ${
                        isActive ? `${tabTheme.pillActive} shadow-sm` : tabTheme.pillInactive
                      }`}
                    >
                      {session.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Focused Session Card */}
            {currentSession && (
              <div className="max-w-3xl mx-auto">
                <div
                  onTouchStart={handleSessionTouchStart}
                  onTouchEnd={handleSessionTouchEnd}
                  style={{ touchAction: 'pan-y' }}
                  className={`bg-white rounded-3xl p-6 sm:p-8 md:p-10 border-2 ${currentSessionTheme.cardBorder} shadow-lg select-none transition-colors duration-200 min-h-[250px] sm:min-h-[230px] flex flex-col justify-between`}
                >
                  {/* Top Bar: Counter & Prev/Next Arrows */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D68B98]/20">
                    <span className="text-sm sm:text-base font-bold text-[#476653] tabular-nums">
                      מפגש {activeSessionIdx + 1} מתוך {SESSIONS.length}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={prevSession}
                        className={`w-11 h-11 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${currentSessionTheme.arrowHover}`}
                        title="למפגש הקודם"
                        aria-label="למפגש הקודם"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextSession}
                        className={`w-11 h-11 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${currentSessionTheme.arrowHover}`}
                        title="למפגש הבא"
                        aria-label="למפגש הבא"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Session Title & Short Description Only */}
                  <div className="space-y-4 text-right my-auto">
                    <h3
                      className={`text-2xl sm:text-3xl font-bold font-display leading-snug ${currentSessionTheme.titleText}`}
                    >
                      {currentSession.title}
                    </h3>

                    <div
                      className={`p-4 sm:p-5 rounded-2xl text-[#2C2422] text-base sm:text-lg md:text-xl leading-relaxed font-normal ${currentSessionTheme.boxBg}`}
                    >
                      {currentSession.description}
                    </div>
                  </div>

                  {/* Dots Indicator */}
                  <div className="flex items-center justify-center gap-2.5 mt-6 pt-2">
                    {SESSIONS.map((session, dotIdx) => {
                      const dotTheme = SESSION_THEMES[dotIdx % SESSION_THEMES.length];
                      return (
                        <button
                          key={session.title}
                          type="button"
                          onClick={() => setActiveSessionIdx(dotIdx)}
                          aria-label={`מעבר למפגש ${dotIdx + 1}: ${session.title}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeSessionIdx === dotIdx
                              ? `w-8 ${dotTheme.dotColor}`
                              : 'w-2.5 bg-[#D68B98]/35 hover:bg-[#D68B98]/60'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 3. NICE TO MEET YOU — DALIT & ELSIE */}
        <section
          id="founders"
          className="py-12 sm:py-16 bg-[#FAF6F2] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#D68B98]/25 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                {/* Joint Photo */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-[#D68B98]/25 bg-[#FAF1F3]">
                    <img
                      src="https://i.postimg.cc/T3rB3TgC/standing-together-lounge.jpg"
                      alt="דלית כורה ואלסי זיסלמן - מייסדות בין לבין"
                      className="w-full h-[290px] sm:h-[360px] lg:h-[390px] object-cover object-top"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/dalit-and-elsie.png';
                      }}
                    />
                  </div>
                </div>

                {/* Short Shared Narrative Text */}
                <div className="lg:col-span-7 text-right space-y-4">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#982D49] font-display leading-tight">
                    נעים להכיר, אנחנו דלית ואלסי
                  </h2>

                  <div className="space-y-3.5 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed">
                    <p>
                      מאחורי ״בין לבין״ עומדות שתינו, עם ניסיון, כלים וחוזקות שמשלימים זה את זה.
                    </p>
                    <p>
                      <strong className="text-[#982D49] font-bold">דלית כורה</strong>, מביאה ניסיון
                      בהובלת קהילות נשים, בפיתוח תוכן ובהפקת תוכניות וחוויות, עם אהבה גדולה
                      לחיבורים בין אנשים ולמחשבה על כל פרט.
                    </p>
                    <p>
                      <strong className="text-[#476653] font-bold">אלסי זיסלמן</strong>, מנחה
                      ומרצה, טריינרית NLP, מביאה ניסיון בליווי תהליכים אישיים וקבוצתיים, הקשבה
                      וכלים מעשיים להתפתחות אישית.
                    </p>
                    <p className="font-semibold text-[#2C2422]">
                      יחד אנחנו יוצרות מרחבים שבהם ידע מקצועי פוגש ניסיון חיים, שיחה פתוחה וחוויה
                      משותפת.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. TESTIMONIALS GALLERY (3 MAIN TESTIMONIALS) */}
        <section
          id="testimonials"
          className="py-12 sm:py-16 bg-[#FAF4F0] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9 space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#982D49] font-display">
                משתתפות ממליצות מהלב
              </h2>
              <p className="text-sm sm:text-base text-[#476653] font-semibold">
                ההמלצות מתוך סדנאות בין לבין.
              </p>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            {/* Focused Testimonial Card */}
            {currentTestimonial && (
              <div className="max-w-3xl mx-auto">
                <div
                  onTouchStart={handleTestimonialTouchStart}
                  onTouchEnd={handleTestimonialTouchEnd}
                  style={{ touchAction: 'pan-y' }}
                  className="bg-white rounded-3xl p-6 sm:p-9 border-2 border-[#D68B98]/30 shadow-lg text-right flex flex-col justify-between min-h-[240px] select-none"
                >
                  {/* Top Bar: Counter + Prev/Next */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D68B98]/15">
                    <span className="text-sm sm:text-base font-bold text-[#982D49] tabular-nums">
                      המלצה {activeTestimonialIdx + 1} מתוך {TESTIMONIALS.length}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={prevTestimonial}
                        className="w-11 h-11 rounded-full hover:bg-[#FAF1F3] text-[#2C2422]/80 hover:text-[#982D49] border border-[#D68B98]/30 flex items-center justify-center transition-colors cursor-pointer"
                        title="המלצה קודמת"
                        aria-label="המלצה קודמת"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={nextTestimonial}
                        className="w-11 h-11 rounded-full hover:bg-[#FAF1F3] text-[#2C2422]/80 hover:text-[#982D49] border border-[#D68B98]/30 flex items-center justify-center transition-colors cursor-pointer"
                        title="המלצה הבאה"
                        aria-label="המלצה הבאה"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Quote */}
                  <p className="text-lg sm:text-xl md:text-2xl text-[#2C2422] leading-relaxed font-medium font-display my-auto py-2">
                    ״{currentTestimonial.quote}״
                  </p>

                  {/* Author + Dots */}
                  <div className="pt-5 mt-4 border-t border-[#D68B98]/15 flex items-center justify-between gap-4">
                    <h3 className="text-lg sm:text-xl font-bold text-[#982D49] font-display">
                      {currentTestimonial.author}
                    </h3>

                    <div className="flex items-center gap-2">
                      {TESTIMONIALS.map((t, dotIdx) => (
                        <button
                          key={t.author}
                          type="button"
                          onClick={() => setActiveTestimonialIdx(dotIdx)}
                          aria-label={`המלצה ${dotIdx + 1}: ${t.author}`}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeTestimonialIdx === dotIdx
                              ? currentTestimonial.accent === 'burgundy'
                                ? 'w-7 bg-[#982D49]'
                                : 'w-7 bg-[#476653]'
                              : 'w-2.5 bg-[#D68B98]/35 hover:bg-[#D68B98]/60'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 5. WHERE DO WE MEET? REGION SELECTION */}
        <section
          id="schedule"
          className="py-12 sm:py-16 bg-[#FAF0F2] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#982D49] font-display">
                איפה ניפגש?
              </h2>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right">
              {/* Option 1: Sharon */}
              <div
                className={`rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between space-y-6 ${
                  audienceOption === 'sharon'
                    ? 'bg-[#FFF5F7] border-2 border-[#982D49] shadow-md'
                    : 'bg-white border-2 border-[#D68B98]/40 shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#982D49] font-display leading-snug">
                    מצטרפת אלינו באזור השרון?
                  </h3>
                  <p className="text-base sm:text-lg text-[#2C2422]/90 leading-relaxed font-medium">
                    המחזור הקרוב מתוכנן להתקיים בכפר סבא.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectAudienceOption('sharon')}
                  aria-pressed={audienceOption === 'sharon'}
                  className={`w-full py-3.5 px-5 rounded-full text-base font-bold transition-all cursor-pointer min-h-[48px] ${
                    audienceOption === 'sharon'
                      ? 'bg-[#982D49] text-white shadow-sm'
                      : 'bg-[#FAF1F3] text-[#982D49] hover:bg-[#982D49] hover:text-white border border-[#982D49]/25'
                  }`}
                >
                  לפרטים, מחירים והרשמה
                </button>
              </div>

              {/* Option 2: Other Regions */}
              <div
                className={`rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between space-y-6 ${
                  audienceOption === 'national'
                    ? 'bg-[#F2F6F3] border-2 border-[#476653] shadow-md'
                    : 'bg-white border-2 border-[#476653]/35 shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-bold text-[#476653] font-display leading-snug">
                    רוצה שנגיע גם אליכן?
                  </h3>
                  <p className="text-base sm:text-lg text-[#2C2422]/90 leading-relaxed font-medium">
                    נשמח לבדוק אפשרות לפתיחת קבוצה גם ביישוב שלך.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectAudienceOption('national')}
                  aria-pressed={audienceOption === 'national'}
                  className={`w-full py-3.5 px-5 rounded-full text-base font-bold transition-all cursor-pointer min-h-[48px] ${
                    audienceOption === 'national'
                      ? 'bg-[#476653] text-white shadow-sm'
                      : 'bg-[#EEF4F0] text-[#476653] hover:bg-[#476653] hover:text-white border border-[#476653]/25'
                  }`}
                >
                  רוצה סדנה באזור שלי
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 6. KFAR SABA SCHEDULE & SINGLE PRICING CARD (ONLY WHEN SHARON SELECTED) */}
        <div ref={sharonPanelRef} className="scroll-mt-20">
          {audienceOption === 'sharon' && (
            <div className="animate-in fade-in duration-300">
              {/* Next Cycle | Kfar Saba — Concentrated single block, no cards per detail */}
              <section className="py-10 sm:py-14 bg-[#FFFCF8] border-b border-[#D68B98]/20 px-4 sm:px-6 text-right">
                <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-9 border border-[#D68B98]/30 shadow-xs space-y-5">
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#982D49] font-display">
                    המחזור הקרוב | כפר סבא
                  </h3>

                  <div className="space-y-3 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed">
                    <p>
                      <strong className="text-[#982D49]">מועדים:</strong> התאריכים המדויקים יימסרו
                      לנרשמות מראש.
                    </p>
                    <p>
                      <strong className="text-[#982D49]">מיקום:</strong> כפר סבא, בחלל נעים ונגיש
                      המותאם לקבוצה קטנה.
                    </p>
                    <p>
                      <strong className="text-[#982D49]">מבנה:</strong> חמישה מפגשים, אחת לשבוע.
                    </p>
                    <p>
                      <strong className="text-[#982D49]">משך כל מפגש:</strong> שעתיים וחצי עד שלוש
                      שעות.
                    </p>
                  </div>

                  <p className="pt-3 border-t border-[#D68B98]/20 text-base text-[#476653] font-semibold">
                    מספר המקומות מוגבל כדי לשמור על קבוצה אינטימית שבה יש מקום לכל אחת.
                  </p>
                </div>
              </section>

              {/* Single Central Pricing Card */}
              <section className="py-10 sm:py-14 bg-white border-b border-[#D68B98]/20 px-4 sm:px-6 text-right">
                <div className="max-w-2xl mx-auto">
                  <div className="text-center mb-7">
                    <h3 className="text-3xl sm:text-4xl font-bold text-[#982D49] font-display">
                      ההשקעה שלך בעצמך
                    </h3>
                    <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
                  </div>

                  <div className="bg-[#FFFCF8] rounded-3xl p-6 sm:p-9 border-2 border-[#982D49]/35 shadow-lg space-y-6">
                    {/* Prominent Centerpiece Price */}
                    <div className="text-center pb-5 border-b border-[#D68B98]/25 space-y-1.5">
                      <p className="text-lg sm:text-xl font-bold text-[#476653]">
                        התוכנית המלאה | 5 מפגשים
                      </p>
                      <div className="text-5xl sm:text-6xl font-black text-[#982D49] font-display tracking-tight py-1">
                        750 ₪
                      </div>
                      <p className="text-base sm:text-lg font-bold text-[#476653]">150 ₪ למפגש</p>
                    </div>

                    {/* Registration Benefits (same card, clean whitespace & gentle highlight) */}
                    <div className="space-y-5 text-right">
                      <div className="pb-4 border-b border-[#D68B98]/20 space-y-1">
                        <p className="text-base sm:text-lg font-bold text-[#2C2422]">
                          נרשמת עד 31.12.26?
                        </p>
                        <p className="text-lg sm:text-xl font-black text-[#982D49]">
                          מפגש שישי במתנה!
                        </p>
                        <p className="text-sm sm:text-base text-[#2C2422]/90">
                          שישה מפגשים במחיר של חמישה, 125 ₪ למפגש.
                        </p>
                      </div>

                      {/* Gently Highlighted Shared Registration Benefit */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF1F3] space-y-1">
                        <p className="text-base sm:text-lg font-bold text-[#982D49]">
                          באות יחד? משתלם אפילו יותר!
                        </p>
                        <p className="text-xl sm:text-2xl font-black text-[#982D49]">
                          710 ₪ לכל אחת
                        </p>
                        <p className="text-sm sm:text-base text-[#2C2422]/90">
                          בהרשמה משותפת של שתי משתתפות עד 31.12.26, כולל מפגש הבונוס.
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#476653]">
                          כ־118 ₪ למפגש.
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-[#2C2422]/85 leading-relaxed pt-1">
                        ההטבות בתוקף בהרשמה עד 31.12.26. לאחר מכן המחיר הוא 750 ₪ לחמשת מפגשי
                        התוכנית.
                      </p>
                    </div>

                    {/* Primary CTA + Secondary WhatsApp CTA */}
                    <div className="pt-4 border-t border-[#D68B98]/20 space-y-4 text-center">
                      <button
                        type="button"
                        onClick={() => openKfarSabaForm('הרשמה אישית | 750 ₪')}
                        className="w-full py-4 px-6 rounded-full bg-[#982D49] hover:bg-[#7A2139] text-white font-bold text-base sm:text-lg transition-all shadow-md hover:shadow-lg cursor-pointer min-h-[52px]"
                      >
                        לשריון מקום והשארת פרטים
                      </button>

                      <div className="space-y-2.5 pt-1">
                        <p className="text-base font-semibold text-[#476653]">
                          מתלבטת או רוצה לשאול משהו?
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowPricingWaOptions((prev) => !prev)}
                          className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-white text-[#476653] border-2 border-[#476653]/35 hover:border-[#476653] hover:bg-[#EEF4F0] text-base font-bold transition-all cursor-pointer min-h-[48px]"
                        >
                          <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                          <span>בואי נדבר בוואטסאפ</span>
                        </button>

                        {showPricingWaOptions && (
                          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5 animate-in fade-in duration-200">
                            <a
                              href={`https://wa.me/${CONTACTS.dalit.cleanNumber}?text=${CONTACTS.dalit.message}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF1F3] hover:bg-[#982D49] text-[#982D49] hover:text-white border border-[#982D49]/30 text-sm sm:text-base font-bold transition-colors"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                              <span>שיחה עם דלית ({CONTACTS.dalit.phone})</span>
                            </a>
                            <a
                              href={`https://wa.me/${CONTACTS.elsie.cleanNumber}?text=${CONTACTS.elsie.message}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#EEF4F0] hover:bg-[#476653] text-[#476653] hover:text-white border border-[#476653]/30 text-sm sm:text-base font-bold transition-colors"
                            >
                              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                              <span>שיחה עם אלסי ({CONTACTS.elsie.phone})</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>

        {/* 7. WHAT YOU GET — SHARED ONCE FOR ALL VISITORS */}
        <section
          id="what-you-get"
          className="py-12 sm:py-16 bg-[#FFFCF8] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#982D49] font-display">
                ומה את מקבלת?
              </h2>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-right">
              {WHAT_YOU_GET.map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-[#D68B98]/30 shadow-2xs"
                >
                  <h3 className="text-xl font-bold text-[#982D49] font-display leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8A. KFAR SABA REGISTRATION FORM (ONLY WHEN SHARON + CTA CLICKED) */}
        {audienceOption === 'sharon' && isFormOpen && (
          <section
            ref={kfarSabaFormRef}
            id="contact-form-box"
            className="py-12 sm:py-16 bg-[#FAF0F2] border-b border-[#D68B98]/20 px-4 sm:px-6 scroll-mt-20 animate-in fade-in duration-300"
          >
            <div className="max-w-xl mx-auto bg-white text-[#2C2422] rounded-3xl p-6 sm:p-10 shadow-xl border border-[#D68B98]/35">
              {isSubmitted ? (
                <div className="text-center py-6 space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#EEF4F0] text-[#476653] mx-auto flex items-center justify-center">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#982D49] font-display">
                    תודה רבה, {submittedLead?.fullName}!
                  </h3>
                  <div className="p-4 bg-[#FAF1F3] rounded-2xl border border-[#982D49]/30 text-center space-y-1">
                    <span className="text-sm font-semibold text-[#476653] block">
                      האפשרות שבחרת:
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#982D49] block">
                      {submittedLead?.selectedPlan}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-[#2C2422]/90 leading-relaxed max-w-md mx-auto">
                    פרטייך נשמרו בהצלחה במערכת. נחזור אלייך בהקדם עם כל הפרטים לקראת פתיחת המחזור
                    הקרוב של ״עוד לפנייך״.
                  </p>

                  <div className="pt-2 p-4 bg-[#FAF6F2] rounded-2xl border border-[#D68B98]/30 max-w-md mx-auto space-y-3 text-center">
                    <p className="text-sm sm:text-base font-bold text-[#982D49]">
                      רוצה לבוא עם חברה וליהנות מההטבה המשותפת עד 31.12.26?
                    </p>
                    <ShareButton
                      variant="primary"
                      text="שתפי חברה"
                      size="md"
                      className="w-full justify-center"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${CONTACTS.dalit.cleanNumber}?text=${dalitInquiryMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#476653] hover:bg-[#385242] text-white text-sm sm:text-base font-bold rounded-full transition-colors w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>שיחה עם דלית</span>
                    </a>
                    <a
                      href={`https://wa.me/${CONTACTS.elsie.cleanNumber}?text=${elsieInquiryMsg}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#476653] hover:bg-[#385242] text-white text-sm sm:text-base font-bold rounded-full transition-colors w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>שיחה עם אלסי</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="text-sm text-[#2C2422]/70 hover:text-[#982D49] underline cursor-pointer"
                    >
                      השארת פרטים למשתתפת נוספת
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-right" noValidate>
                  <div className="text-center pb-3 border-b border-[#D68B98]/20 space-y-1.5">
                    <h3 className="text-2xl sm:text-3xl font-bold text-[#982D49] font-display">
                      בואי נתחבר
                    </h3>
                    <p className="text-base text-[#2C2422]/85">
                      השאירי פרטים ונחזור אלייך עם כל המידע לקראת פתיחת המחזור הקרוב.
                    </p>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      שם מלא <span className="text-[#982D49]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (formErrors.fullName)
                          setFormErrors({ ...formErrors, fullName: undefined });
                      }}
                      placeholder="השם המלא שלך"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white focus:outline-none transition-all ${
                        formErrors.fullName
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#D68B98]/45 focus:border-[#982D49] focus:ring-2 focus:ring-[#982D49]/10'
                      }`}
                    />
                    {formErrors.fullName && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{formErrors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Mobile Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      מספר נייד <span className="text-[#982D49]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formErrors.phone) setFormErrors({ ...formErrors, phone: undefined });
                      }}
                      placeholder="050-1234567"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white text-right focus:outline-none transition-all ${
                        formErrors.phone
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#D68B98]/45 focus:border-[#982D49] focus:ring-2 focus:ring-[#982D49]/10'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{formErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email (Optional) */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      כתובת מייל{' '}
                      <span className="text-xs sm:text-sm font-normal text-[#2C2422]/65">
                        (לא חובה)
                      </span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                      }}
                      placeholder="name@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white text-right focus:outline-none transition-all ${
                        formErrors.email
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#D68B98]/45 focus:border-[#982D49] focus:ring-2 focus:ring-[#982D49]/10'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{formErrors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Short Registration Option */}
                  <div className="pt-1">
                    <span className="block text-sm sm:text-base font-bold text-[#982D49] mb-2">
                      אפשרות הרשמה
                    </span>
                    <div className="space-y-2">
                      {REGISTRATION_OPTIONS.map((option) => {
                        const isSelected = selectedPlan === option.label;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setSelectedPlan(option.label)}
                            aria-pressed={isSelected}
                            className={`w-full p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 text-right min-h-[48px] ${
                              isSelected
                                ? 'bg-[#FAF1F3] border-2 border-[#982D49] text-[#982D49] font-bold'
                                : 'bg-white border-[#D68B98]/35 text-[#2C2422] hover:border-[#982D49]/50 font-medium'
                            }`}
                          >
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'border-[#982D49] bg-[#982D49]'
                                  : 'border-gray-400 bg-white'
                              }`}
                            >
                              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </span>
                            <span className="text-sm sm:text-base leading-snug">{option.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-sm text-[#476653] font-medium">
                      בהרשמה עד 31.12.26 יתווסף מפגש בונוס ללא תשלום.
                    </p>
                  </div>

                  {/* Message (Optional) */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      כמה מילים או שאלות{' '}
                      <span className="text-xs sm:text-sm font-normal text-[#2C2422]/65">
                        (לא חובה)
                      </span>
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="אם יש משהו שתרצי לספר או לשאול..."
                      className="w-full px-4 py-3 rounded-xl border border-[#D68B98]/45 text-base bg-white focus:outline-none focus:border-[#982D49] focus:ring-2 focus:ring-[#982D49]/10 transition-all resize-none"
                    />
                  </div>

                  {/* Optional Consent Checkbox */}
                  <div className="pt-1 flex items-start gap-2.5">
                    <input
                      id="consent"
                      type="checkbox"
                      checked={consentUpdates}
                      onChange={(e) => setConsentUpdates(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-[#982D49] focus:ring-[#982D49] border-gray-300 accent-[#982D49] cursor-pointer shrink-0"
                    />
                    <label
                      htmlFor="consent"
                      className="text-sm text-[#2C2422]/85 leading-normal cursor-pointer select-none"
                    >
                      אשמח לקבל עדכונים על תוכניות ומפגשים נוספים של בין לבין.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 text-base sm:text-lg font-bold text-white bg-[#982D49] hover:bg-[#7A2139] active:scale-[0.99] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-70 min-h-[52px]"
                    >
                      {isSubmitting ? 'שומרת פרטים...' : 'שליחת פרטים'}
                    </button>
                  </div>

                  <p className="text-center text-sm text-[#2C2422]/75 pt-1 leading-relaxed">
                    הפרטים ישמשו ליצירת קשר אישי בלבד. עדכונים שיווקיים יישלחו רק למי שבחרה בכך.
                  </p>
                </form>
              )}
            </div>
          </section>
        )}

        {/* 8B. OTHER REGIONS IN ISRAEL FORM (ONLY WHEN NATIONAL SELECTED) */}
        {audienceOption === 'national' && (
          <section
            ref={nationalFormRef}
            id="national-region-form"
            className="py-12 sm:py-16 bg-[#F2F6F3] border-b border-[#476653]/20 px-4 sm:px-6 scroll-mt-20 animate-in fade-in duration-300"
          >
            <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#476653]/35 shadow-xl text-right space-y-6">
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-bold text-[#476653] font-display">
                  רוצה שנגיע גם אליכן?
                </h3>
                <div className="space-y-2 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed">
                  <p>נשמח להביא את ״עוד לפנייך״ גם ליישובים נוספים.</p>
                  <p>
                    אם יש לכן קבוצה, מרכז קהילתי או מקום שיכול לארח אותנו, נשמח לשמוע. אפשר
                    להשאיר פרטים גם בהתעניינות אישית.
                  </p>
                  <p className="font-semibold text-[#476653]">
                    אם תיפתח קבוצה באזור שלך, נעדכן אותך במועדים, במיקום ובמחיר.
                  </p>
                </div>
              </div>

              {isNationalSubmitted ? (
                <div className="text-center py-6 space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#EEF4F0] text-[#476653] mx-auto flex items-center justify-center">
                    <CheckCircle2 size={34} />
                  </div>
                  <h4 className="text-2xl font-bold text-[#476653] font-display">
                    תודה רבה, {submittedNationalLead?.name}!
                  </h4>
                  <p className="text-base sm:text-lg text-[#2C2422]/90 leading-relaxed max-w-md mx-auto">
                    קיבלנו את פנייתך עבור <strong>{submittedNationalLead?.town}</strong> ונחזור
                    אלייך בהקדם כדי לבדוק יחד את האפשרויות לקבוצה באזורך.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${CONTACTS.dalit.cleanNumber}?text=${encodeURIComponent(
                        `היי דלית, אני מתעניינת בתוכנית "עוד לפנייך" (הגעתי מדף הנחיתה של התוכנית) והשארתי פרטים לבדיקת קבוצה ביישוב ${submittedNationalLead?.town || ''}. שמי ${submittedNationalLead?.name || ''}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#476653] hover:bg-[#385242] text-white text-sm sm:text-base font-bold rounded-full transition-colors w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>שיחה עם דלית</span>
                    </a>
                    <a
                      href={`https://wa.me/${CONTACTS.elsie.cleanNumber}?text=${encodeURIComponent(
                        `היי אלסי, אני מתעניינת בתוכנית "עוד לפנייך" (הגעתי מדף הנחיתה של התוכנית) והשארתי פרטים לבדיקת קבוצה ביישוב ${submittedNationalLead?.town || ''}. שמי ${submittedNationalLead?.name || ''}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#476653] hover:bg-[#385242] text-white text-sm sm:text-base font-bold rounded-full transition-colors w-full sm:w-auto"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-white" />
                      <span>שיחה עם אלסי</span>
                    </a>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleResetNationalForm}
                      className="text-sm text-[#2C2422]/70 hover:text-[#476653] underline cursor-pointer"
                    >
                      לשליחת פנייה נוספת
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleNationalSubmit} className="space-y-4 text-right" noValidate>
                  <div>
                    <label
                      htmlFor="national-name"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      שם מלא <span className="text-[#982D49]">*</span>
                    </label>
                    <input
                      id="national-name"
                      type="text"
                      required
                      value={nationalName}
                      onChange={(e) => {
                        setNationalName(e.target.value);
                        if (nationalErrors.name)
                          setNationalErrors({ ...nationalErrors, name: undefined });
                      }}
                      placeholder="השם המלא שלך"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white focus:outline-none transition-all ${
                        nationalErrors.name
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#476653]/35 focus:border-[#476653] focus:ring-2 focus:ring-[#476653]/15'
                      }`}
                    />
                    {nationalErrors.name && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{nationalErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="national-phone"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      מספר נייד <span className="text-[#982D49]">*</span>
                    </label>
                    <input
                      id="national-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={nationalPhone}
                      onChange={(e) => {
                        setNationalPhone(e.target.value);
                        if (nationalErrors.phone)
                          setNationalErrors({ ...nationalErrors, phone: undefined });
                      }}
                      placeholder="050-1234567"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white text-right focus:outline-none transition-all ${
                        nationalErrors.phone
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#476653]/35 focus:border-[#476653] focus:ring-2 focus:ring-[#476653]/15'
                      }`}
                    />
                    {nationalErrors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{nationalErrors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="national-town"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      יישוב <span className="text-[#982D49]">*</span>
                    </label>
                    <input
                      id="national-town"
                      type="text"
                      required
                      value={nationalTown}
                      onChange={(e) => {
                        setNationalTown(e.target.value);
                        if (nationalErrors.town)
                          setNationalErrors({ ...nationalErrors, town: undefined });
                      }}
                      placeholder="באיזה יישוב תרצי שניפגש?"
                      className={`w-full px-4 py-3 rounded-xl border text-base bg-white focus:outline-none transition-all ${
                        nationalErrors.town
                          ? 'border-red-400 ring-2 ring-red-100'
                          : 'border-[#476653]/35 focus:border-[#476653] focus:ring-2 focus:ring-[#476653]/15'
                      }`}
                    />
                    {nationalErrors.town && (
                      <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                        <AlertCircle size={14} />
                        <span>{nationalErrors.town}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="national-hosting"
                      className="block text-sm sm:text-base font-semibold text-[#2C2422] mb-1"
                    >
                      יש לכן קבוצה או מקום שיכול לארח?{' '}
                      <span className="text-xs sm:text-sm font-normal text-[#2C2422]/65">
                        (לא חובה)
                      </span>
                    </label>
                    <textarea
                      id="national-hosting"
                      rows={2}
                      value={nationalHosting}
                      onChange={(e) => setNationalHosting(e.target.value)}
                      placeholder="לדוגמה: קבוצת חברות, מרכז קהילתי, בית מארח או פנייה אישית..."
                      className="w-full px-4 py-3 rounded-xl border border-[#476653]/35 text-base bg-white focus:outline-none focus:border-[#476653] focus:ring-2 focus:ring-[#476653]/15 transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isNationalSubmitting}
                      className="w-full py-4 px-6 text-base sm:text-lg font-bold text-white bg-[#476653] hover:bg-[#385242] active:scale-[0.99] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-70 min-h-[52px]"
                    >
                      {isNationalSubmitting ? 'שומרת פרטים...' : 'אשמח לשמוע על קבוצה באזור שלי'}
                    </button>
                  </div>

                  <p className="text-center text-sm text-[#2C2422]/75 pt-1">
                    הפרטים ישמשו ליצירת קשר אישי בלבד.
                  </p>
                </form>
              )}
            </div>
          </section>
        )}

        {/* 9. ENDING CTA */}
        <section id="ending-cta" className="py-12 sm:py-16 bg-[#982D49] text-white px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
              אז מה עוד לפנייך?
            </h2>
            <p className="text-base sm:text-lg text-white/95 leading-relaxed">
              לא צריך להגיע עם תוכנית גדולה או החלטה לשנות משהו.
            </p>
            <p className="text-lg sm:text-xl font-bold text-white">
              מספיק לבוא עם קצת סקרנות.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={handleEndingCtaClick}
                className="w-full sm:w-auto px-8 py-4 text-base sm:text-lg font-bold text-[#982D49] bg-white hover:bg-[#FAF1F3] rounded-full shadow-lg transition-all cursor-pointer min-h-[52px]"
              >
                גם אני רוצה לגלות מה עוד לפניי
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* 10. FOOTER */}
      <footer className="bg-[#FAF1F3] text-[#2C2422] py-10 px-4 sm:px-6 border-t border-[#D68B98]/35 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-sm sm:text-base font-bold text-[#982D49]">
            <a
              href="/?section=programs"
              className="hover:underline transition-colors"
            >
              לאתר הבית של בין לבין
            </a>
            <ShareButton variant="pill" text="שתפי חברה" size="sm" />
            <button
              type="button"
              onClick={() => setActiveModal('terms')}
              className="hover:underline transition-colors cursor-pointer"
            >
              תקנון התוכנית
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="hover:underline transition-colors cursor-pointer"
            >
              מדיניות פרטיות
            </button>
          </div>

          <p className="text-sm text-[#2C2422]/80 font-medium">
            © 2026 בין לבין. כל הזכויות שמורות.
          </p>
        </div>
      </footer>

      {/* LEGAL MODALS (Terms & Privacy) */}
      <LegalModals activeModal={activeModal} closeModal={() => setActiveModal(null)} />

      {/* FLOATING WHATSAPP WIDGET */}
      <div
        ref={waWidgetRef}
        className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 flex flex-col items-start select-none font-sans"
      >
        {isWaWidgetOpen && (
          <div
            dir="rtl"
            className="mb-3 w-72 bg-[#FFFCF8] text-[#2C2422] rounded-3xl shadow-2xl border border-[#D68B98]/35 p-5 animate-in fade-in slide-in-from-bottom-3 duration-200"
          >
            <div className="flex items-center justify-between border-b border-[#D68B98]/20 pb-3 mb-3 text-right">
              <h4 className="text-base sm:text-lg font-bold text-[#982D49] font-display">
                יש לך שאלה? נשמח לדבר
              </h4>
              <button
                type="button"
                onClick={() => setIsWaWidgetOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#2C2422]/65 hover:text-[#982D49] hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="סגירה"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-2.5">
              <a
                href={`https://wa.me/${CONTACTS.dalit.cleanNumber}?text=${CONTACTS.dalit.message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-[#FAF1F3] hover:bg-[#982D49] text-[#982D49] hover:text-white rounded-2xl text-sm sm:text-base font-bold transition-all flex items-center justify-between border border-[#982D49]/20"
              >
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>שיחה עם דלית</span>
                </div>
                <span className="text-xs opacity-80">{CONTACTS.dalit.phone}</span>
              </a>

              <a
                href={`https://wa.me/${CONTACTS.elsie.cleanNumber}?text=${CONTACTS.elsie.message}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-[#F2F6F3] hover:bg-[#476653] text-[#476653] hover:text-white rounded-2xl text-sm sm:text-base font-bold transition-all flex items-center justify-between border border-[#476653]/20"
              >
                <div className="flex items-center gap-2">
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>שיחה עם אלסי</span>
                </div>
                <span className="text-xs opacity-80">{CONTACTS.elsie.phone}</span>
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsWaWidgetOpen(!isWaWidgetOpen)}
          className="flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer"
          aria-label="פתיחת שיחה אישית בווטסאפ עם דלית ואלסי"
        >
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          <span className="sr-only">וואטסאפ בין לבין</span>
        </button>
      </div>
    </div>
  );
};

export default AheadOfYouMiniPage;
