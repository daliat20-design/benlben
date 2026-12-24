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
  CreditCard,
  ExternalLink,
  Users,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { LegalModals } from '../../components/LegalModals';
import { saveInquiry } from '../../utils/inquiryStorage';

const AHEAD_OF_YOU_PAYBOX_URL = 'https://3ydbh.app.link/LYbvi7tJF8b?_p=c21534dc901c65f4e0038bfd';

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

// 4 Sessions Data (unnumbered, without dates)
const SESSIONS = [
  {
    topicLabel: 'חשיבה והרגלים',
    title: 'המוח שלי פתוח להצעות',
    description:
      '״זה לא בשבילי״, ״ככה אני״. כמה פעמים אמרנו את המשפטים האלה עוד לפני שבכלל ניסינו? מפגש על הרגלים שהתקבעו, דפוסי חשיבה והאפשרויות שנפתחות כשאנחנו מרשות לעצמנו לחשוב אחרת.',
  },
  {
    topicLabel: 'חברות וקשרים',
    title: 'יש מקום לעוד חברה',
    description:
      'פעם הכרנו אנשים חדשים כמעט בלי להתאמץ, דרך העבודה, הילדים והמסגרות שבהן היינו. איך יוצרות היום הזדמנויות להיכרויות חדשות, מטפחות חברויות קיימות ובונות מעגל חברתי שנעים לנו להיות חלק ממנו?',
  },
  {
    topicLabel: 'זהות ופרק חדש',
    title: 'הגרסה הבאה שלי',
    description:
      'במשך שנים מילאנו לא מעט תפקידים, כאמהות, כבנות זוג, כנשות מקצוע. כשהתפקידים האלה משתנים, נפתחת הזדמנות מעניינת לשאול: מה הייתי בוחרת לעשות היום אילו התחלתי דווקא ממה שמתחשק לי?',
  },
  {
    topicLabel: 'מפגש סיום בהפתעה',
    title: 'הפעם תני לנו להפתיע אותך',
    description:
      'מפגש סיום חגיגי, חווייתי ומלא בהומור. את הפרטים נשמור כהפתעה. דבר אחד אנחנו כן מוכנות לגלות: זו חוויה שלא כדאי לך לפספס.',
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

// Additional Envelope Details (only items not mentioned earlier)
const ENVELOPE_EXTRAS = [
  'חומרי תוכן אישיים לקחת הביתה.',
  'הנחיה וליווי לאורך כל ארבעת המפגשים.',
  'כיבוד קל ושתייה באווירה נעימה.',
  'מחוות אישיות והפתעות קטנות שילוו אותך לאורך התוכנית וגם אחריה.',
  'קבוצת וואטסאפ לשמירה על הקשר גם בין המפגשים.',
];

// Kfar Saba Form Registration Options
const REGISTRATION_OPTIONS = [
  {
    id: 'reg_personal',
    label: 'הרשמה אישית | 600 ₪',
  },
  {
    id: 'reg_friend',
    label: 'הרשמה עם חברה | 550 ₪ לכל אחת',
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
  const currentHost = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  const isDedicatedAheadHost =
    currentHost.includes('ahedofyou') ||
    currentHost.includes('aheadofyou') ||
    currentHost.includes('ahead-of-you') ||
    currentHost.includes('od-lefanayich') ||
    currentHost.includes('odlefanayich');
  const shareUrl =
    typeof window !== 'undefined' &&
    !currentHost.includes('ais-dev') &&
    !currentHost.includes('localhost')
      ? isDedicatedAheadHost
        ? `${window.location.origin}/`
        : `${window.location.origin}/?p=ahead-of-you`
      : `${publicBase}/?p=ahead-of-you`;

  const shareText = `היי, נתקלתי ב״עוד לפנייך״, תוכנית לנשים 60+ מבית בין לבין, וחשבתי עלייך. 4 מפגשים של תוכן, מעגלי שיח, כלי NLP יישומיים וחברותא טובה, ומחיר מיוחד בהרשמה עם חברה (550 ₪ לכל אחת). שווה להציץ!\n\n${shareUrl}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;

  const handleShare = async () => {
    if (navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
      try {
        await navigator.share({
          title: 'עוֹד לְפָנַיִךְ | תוכנית לנשים 60+ מבית בין לבין',
          text: 'היי, נתקלתי ב״עוד לפנייך״, תוכנית לנשים 60+ מבית בין לבין, וחשבתי עלייך. 4 מפגשים של תוכן, מעגלי שיח, כלי NLP יישומיים וחברותא טובה, ומחיר מיוחד בהרשמה עם חברה (550 ₪ לכל אחת). שווה להציץ!',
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
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // fallback ignored
      }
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
              שלחי לחברה קישור ישיר לתוכנית ״עוד לפנייך״. בהרשמה עם חברה המחיר הוא 550 ₪ לכל אחת.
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
  const [selectedPlan, setSelectedPlan] = useState<string>('הרשמה אישית | 600 ₪');
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [showPricingWaOptions, setShowPricingWaOptions] = useState<boolean>(false);

  const kfarSabaFormRef = useRef<HTMLElement>(null);

  // Main Kfar Saba registration form fields
  const [fullName, setFullName] = useState('');
  const [friendName, setFriendName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consentUpdates, setConsentUpdates] = useState(true);
  const [formErrors, setFormErrors] = useState<{
    fullName?: string;
    friendName?: string;
    phone?: string;
    email?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    fullName: string;
    selectedPlan: string;
    friendName?: string;
  } | null>(null);

  const isFriendPlan = selectedPlan === 'הרשמה עם חברה | 550 ₪ לכל אחת';

  // Floating WhatsApp widget open state
  const [isWaWidgetOpen, setIsWaWidgetOpen] = useState(false);
  const waWidgetRef = useRef<HTMLDivElement>(null);

  // Sticky header mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Legal Modals
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);

  // Interactive Sessions gallery state (surprise finale always appears last in either swipe direction)
  const [sessionOrder, setSessionOrder] = useState<number[]>([0, 1, 2, 3]);
  const [orderPos, setOrderPos] = useState<number>(0);
  const [navDirection, setNavDirection] = useState<'left' | 'right'>('left');
  const [sessionTouchStart, setSessionTouchStart] = useState<number | null>(null);

  const activeSessionIdx = sessionOrder[orderPos] ?? 0;

  const goLeft = () => {
    if (orderPos === 0) {
      setSessionOrder([0, 1, 2, 3]);
      setNavDirection('left');
      setOrderPos(1);
      return;
    }
    if (navDirection === 'left') {
      setOrderPos((prev) => (prev + 1) % sessionOrder.length);
    } else {
      setOrderPos((prev) => Math.max(0, prev - 1));
    }
  };

  const goRight = () => {
    if (orderPos === 0) {
      setSessionOrder([0, 2, 1, 3]);
      setNavDirection('right');
      setOrderPos(1);
      return;
    }
    if (navDirection === 'right') {
      setOrderPos((prev) => (prev + 1) % sessionOrder.length);
    } else {
      setOrderPos((prev) => Math.max(0, prev - 1));
    }
  };

  const selectSessionDot = (dotIdx: number) => {
    setSessionOrder([0, 1, 2, 3]);
    setNavDirection('left');
    setOrderPos(dotIdx);
  };

  const handleSessionTouchStart = (e: React.TouchEvent) =>
    setSessionTouchStart(e.touches[0].clientX);
  const handleSessionTouchEnd = (e: React.TouchEvent) => {
    if (sessionTouchStart === null) return;
    const diff = sessionTouchStart - e.changedTouches[0].clientX;
    if (diff > 45) goLeft();
    if (diff < -45) goRight();
    setSessionTouchStart(null);
  };

  const currentSession = SESSIONS[activeSessionIdx];
  const currentSessionTheme = SESSION_THEMES[activeSessionIdx % SESSION_THEMES.length];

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

  const safeSmoothScrollTo = (y: number) => {
    try {
      window.scrollTo({ top: y, behavior: 'smooth' });
    } catch {
      try {
        window.scrollTo(0, y);
      } catch {}
    }
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      safeSmoothScrollTo(y);
    }
  };

  const openKfarSabaForm = (planLabel?: string) => {
    if (planLabel) {
      setSelectedPlan(planLabel);
    }
    setIsFormOpen(true);
    setTimeout(() => {
      if (kfarSabaFormRef.current) {
        const yOffset = -80;
        const y =
          kfarSabaFormRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        safeSmoothScrollTo(y);
      } else {
        scrollToSection('contact-form-box');
      }
    }, 80);
  };

  const handleEndingCtaClick = () => {
    openKfarSabaForm();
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
    const errors: { fullName?: string; friendName?: string; phone?: string; email?: string } = {};

    if (!fullName.trim()) {
      errors.fullName = 'נא להזין שם מלא';
    } else if (fullName.trim().length < 2) {
      errors.fullName = 'השם קצר מדי';
    }

    if (isFriendPlan) {
      if (!friendName.trim()) {
        errors.friendName = 'נא להזין את שם החברה המלא';
      } else if (friendName.trim().length < 2) {
        errors.friendName = 'שם החברה קצר מדי';
      }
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

    const trimmedFriendName = isFriendPlan ? friendName.trim() : undefined;

    try {
      const leadRecord = {
        id: 'lead_' + Date.now(),
        fullName: fullName.trim(),
        friendName: trimmedFriendName,
        phone: phone.trim(),
        email: email.trim() || undefined,
        message: message.trim() || undefined,
        selectedPlan,
        consentUpdates,
        createdAt: new Date().toISOString(),
      };

      try {
        const localKey = 'od_lefanayich_inquiries';
        const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
        existing.unshift(leadRecord);
        localStorage.setItem(localKey, JSON.stringify(existing));
      } catch {
        // Ignore storage errors in restricted iOS Private Browsing / WebViews
      }

      await saveInquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        programs: ['עוד לפנייך', selectedPlan],
        notes: [
          `מסלול: ${selectedPlan}`,
          trimmedFriendName ? `שם החברה: ${trimmedFriendName}` : '',
          `הודעה: ${message.trim() || 'אין הערות נוספות'}`,
        ]
          .filter(Boolean)
          .join('. '),
        submittedAt: new Date().toISOString(),
        source: 'עוד לפנייך - דף נחיתה ייעודי',
        audienceType: 'private',
      });

      setSubmittedLead({
        fullName: fullName.trim(),
        selectedPlan,
        friendName: trimmedFriendName,
      });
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
    setFriendName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setFormErrors({});
    setIsSubmitted(false);
    setSubmittedLead(null);
  };

  const friendInquirySuffix =
    isFriendPlan && (submittedLead?.friendName || friendName.trim())
      ? ` שם החברה: ${submittedLead?.friendName || friendName.trim()}.`
      : '';
  const registeredName = submittedLead?.fullName || fullName;
  const registeredPlan = submittedLead?.selectedPlan || selectedPlan;
  const dalitInquiryMsg = encodeURIComponent(
    `היי דלית, מילאתי את טופס ההרשמה לתוכנית "עוד לפנייך" עבור: ${registeredPlan}.${friendInquirySuffix}${registeredName ? ` שמי: ${registeredName}.` : ''}`
  );
  const elsieInquiryMsg = encodeURIComponent(
    `היי אלסי, מילאתי את טופס ההרשמה לתוכנית "עוד לפנייך" עבור: ${registeredPlan}.${friendInquirySuffix}${registeredName ? ` שמי: ${registeredName}.` : ''}`
  );

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F9F1EA] text-[#2C2422] font-sans antialiased selection:bg-[#D68B98]/30 selection:text-[#982D49]"
    >
      {/* STICKY TOP NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#F9F1EA]/95 backdrop-blur-md border-b border-[#D68B98]/25">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-4 sm:gap-8">
          {/* Logo & Wordmark scrolling smoothly to top of Ahead of You */}
          <button
            type="button"
            onClick={() => safeSmoothScrollTo(0)}
            className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity cursor-pointer"
            aria-label="עוד לפנייך מבית בין לבין - חזרה לראש הדף"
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
            <span className="text-xl sm:text-2xl font-semibold tracking-tight text-[#982D49] font-display whitespace-nowrap">
              עוֹד לְפָנַיִךְ
            </span>
          </button>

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
              ארבעת המפגשים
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
                { id: 'sessions', label: 'ארבעת המפגשים' },
                { id: 'founders', label: 'נעים להכיר, דלית ואלסי' },
                { id: 'testimonials', label: 'משתתפות ממליצות' },
                { id: 'schedule', label: 'איפה ניפגש?' },
                { id: 'what-you-get', label: 'המעטפת שמחכה לך' },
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
          className="relative overflow-hidden bg-gradient-to-b from-[#FFFCF8] via-[#F9F1EA] to-[#F3E4DB] pt-7 pb-11 sm:pt-11 sm:pb-16 border-b border-[#D68B98]/25"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              {/* Program Emblem / Visual */}
              <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
                <div className="relative">
                  <div
                    className="absolute -inset-3 rounded-full bg-gradient-to-br from-[#D68B98]/25 via-[#FAF1F3]/40 to-[#476653]/15 blur-xl pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative w-36 h-36 sm:w-52 sm:h-52 lg:w-72 lg:h-72 rounded-full bg-white/95 p-4 sm:p-6 shadow-xl border border-[#D68B98]/35 flex items-center justify-center select-none">
                    <img
                      src="/od-lefanayich-logo.png"
                      alt="תוכנית עוד לפנייך (60+) מבית בין לבין"
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/logos/ahead-of-you.png';
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Structured Hero Copy */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5 order-2 lg:order-1">
                {/* Title & Audience Lockup */}
                <div className="space-y-1.5 text-center lg:text-right">
                  <p className="text-sm sm:text-base font-bold text-[#476653] tracking-wide">
                    תוכנית לנשים{' '}
                    <span dir="ltr" className="inline-block font-sans tabular-nums">
                      60+
                    </span>{' '}
                    מבית בין לבין
                  </p>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-[#982D49] font-display leading-[1.05] tracking-tight">
                    עוֹד לְפָנַיִךְ
                  </h1>
                </div>

                {/* Rhythmic Three-Part Headline */}
                <div className="space-y-3.5 text-center lg:text-right">
                  <h2 className="text-xl sm:text-2xl md:text-[26px] font-medium font-display leading-snug text-balance">
                    <span className="inline-block text-[#2C2422]">נשים שעוד לא הכרת.</span>{' '}
                    <span className="inline-block text-[#476653]">רעיונות שעוד לא בחנת.</span>{' '}
                    <span className="inline-block text-[#982D49]">
                      אפשרויות שעוד לא שקלת.
                    </span>
                  </h2>
                  <div className="h-1 w-24 bg-gradient-to-l from-[#982D49] via-[#D68B98] to-[#476653]/60 mx-auto lg:mx-0 rounded-full" />
                </div>

                {/* Visual Editorial Intro Card */}
                <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#D68B98]/35 shadow-md text-right space-y-4 sm:space-y-5">
                  {/* Opening Invitation */}
                  <p className="text-[16.5px] sm:text-[18px] text-[#2C2422] font-medium leading-[1.75] px-1">
                    את מגיעה עם עולם שלם של ידע וניסיון חיים. תארי לעצמך מה עוד תוכלי לגלות כשהעולם שלך יפגוש עולמות של נשים אחרות.
                  </p>

                  {/* Group & Process Callout */}
                  <div className="bg-[#FAF6F2] rounded-2xl p-4 sm:p-5 border-r-4 border-[#476653] border-y border-l border-y-[#476653]/15 border-l-[#476653]/15 shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-9 h-9 rounded-xl bg-white border border-[#476653]/20 text-[#476653] flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
                        aria-hidden="true"
                      >
                        <Users className="w-[18px] h-[18px]" />
                      </div>
                      <p className="text-[15.5px] sm:text-[17px] text-[#2C2422]/95 font-medium leading-[1.7]">
                        ארבעה מפגשים בקבוצה קטנה וקבועה, שבהם תוכלי לבחון הרגלים מזווית אחרת, לדייק את רצונותייך, להרחיב את אפשרויות הבחירה וליצור חברויות חדשות.
                      </p>
                    </div>
                  </div>

                  {/* All-in-One Program Experience Callout */}
                  <div className="bg-[#FFF9FA] rounded-2xl p-4 sm:p-5 border-r-4 border-[#D68B98] border-y border-l border-y-[#D68B98]/25 border-l-[#D68B98]/25 shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-9 h-9 rounded-xl bg-white border border-[#D68B98]/35 text-[#982D49] flex items-center justify-center shrink-0 mt-0.5 shadow-sm"
                        aria-hidden="true"
                      >
                        <Sparkles className="w-[18px] h-[18px]" />
                      </div>
                      <div className="space-y-1.5 text-[15.5px] sm:text-[17px] leading-[1.7]">
                        <p className="text-[#2C2422] font-medium">
                          הרצאות מעוררות מחשבה, התנסויות, שיח פתוח וכלי{' '}
                          <span dir="ltr" className="inline-block font-sans font-semibold">
                            NLP
                          </span>{' '}
                          מעשיים.
                        </p>
                        <p className="text-[#982D49] font-bold">
                          הכל בתוכנית אחת, בלי לחפש כל פעילות בנפרד.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Closing Bold Statements */}
                  <div className="bg-gradient-to-l from-[#FAF1F3] via-[#FDF7F8] to-[#FFFCF8] rounded-2xl px-4 py-4 sm:px-6 sm:py-5 border border-[#D68B98]/40 text-center sm:text-right space-y-2 shadow-sm">
                    <p className="text-[16px] sm:text-[17.5px] font-bold text-[#476653] leading-snug">
                      עם כל מה שכבר גילית בדרך, מעניין לגלות מה עוד לפנייך.
                    </p>
                    <p className="text-[17px] sm:text-[19px] font-black text-[#982D49] leading-snug">
                      כי יש דברים שמפגש אחד פשוט לא מספיק בשבילם.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FOUR SESSIONS GALLERY */}
        <section
          id="sessions"
          className="py-12 sm:py-16 bg-[#FFFCF8] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9 space-y-3.5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#982D49] font-display leading-tight text-balance">
                מה מחכה לך במפגשים?
              </h2>
              <p className="text-base sm:text-lg font-medium text-[#2C2422]/90 leading-relaxed">
                בכל שבוע נושא אחר, נקודת מבט חדשה ועוד סיבה לחכות למפגש הבא. הקסם האמיתי קורה דווקא בחיבור בין המפגשים. ככל שנכיר יותר, החוויה תעמיק וההיכרויות יקבלו הזדמנות להפוך לחברויות.
              </p>
              <p className="text-base sm:text-lg font-black text-[#982D49] pt-1">
                גללי לצדדים או לחצי על החצים למעבר בין המפגשים.
              </p>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            {/* Interactive Focused Session Card (Unnumbered, No Tabs) */}
            {currentSession && (
              <div className="max-w-3xl mx-auto">
                <div
                  onTouchStart={handleSessionTouchStart}
                  onTouchEnd={handleSessionTouchEnd}
                  style={{ touchAction: 'pan-y' }}
                  className={`bg-white rounded-3xl p-6 sm:p-8 md:p-10 border-2 ${currentSessionTheme.cardBorder} shadow-lg select-none transition-colors duration-200 min-h-[250px] sm:min-h-[230px] flex flex-col justify-between`}
                >
                  {/* Top Bar: Unnumbered Topic Label & Prev/Next Arrows */}
                  <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#D68B98]/20">
                    <span className="text-sm sm:text-base font-bold text-[#476653]">
                      {currentSession.topicLabel}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={goRight}
                        className={`w-11 h-11 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${currentSessionTheme.arrowHover}`}
                        title="למפגש הקודם"
                        aria-label="למפגש הקודם"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={goLeft}
                        className={`w-11 h-11 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${currentSessionTheme.arrowHover}`}
                        title="למפגש הבא"
                        aria-label="למפגש הבא"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Session Title & Short Description */}
                  <div className="space-y-4 text-right my-auto">
                    <h3
                      className={`text-2xl sm:text-3xl font-medium font-display leading-snug ${currentSessionTheme.titleText}`}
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
                          onClick={() => selectSessionDot(dotIdx)}
                          aria-label={session.title}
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
                      src="https://i.postimg.cc/6pQ7z7yD/Whats-App-Image-2026-12-02-at-23-39-02.jpg"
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
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#982D49] font-display leading-tight">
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

        {/* 4. TESTIMONIALS — WHATSAPP CHAT SHOWCASE */}
        <section
          id="testimonials"
          className="py-12 sm:py-16 bg-[#FAF4F0] border-b border-[#D68B98]/20 scroll-mt-20 text-right"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9 space-y-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#982D49] font-display">
                משתתפות ממליצות מהלב
              </h2>
              <p className="text-sm sm:text-base text-[#476653] font-semibold">
                ההמלצות מתוך סדנאות בין לבין.
              </p>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            {/* Authentic WhatsApp Chat Showcase */}
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#476653]/20 bg-[#EFEAE2]">
              {/* WhatsApp Header */}
              <div className="bg-[#075E54] text-white px-5 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-white p-1 shrink-0 overflow-hidden flex items-center justify-center">
                    <img
                      src="/od-lefanayich-logo.png"
                      alt="עוד לפנייך · בין לבין"
                      className="w-full h-full object-contain rounded-full"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = '/logos/brand-main.webp';
                      }}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-black text-white truncate">
                      עוד לפנייך · בין לבין
                    </h3>
                    <p className="text-xs sm:text-sm text-white/85 truncate">
                      הודעות ממשתתפות סדנאות בין לבין
                    </p>
                  </div>
                </div>
              </div>

              {/* Chat Messages Body */}
              <div className="p-4 sm:p-6 md:p-7 space-y-4">
                {TESTIMONIALS.map((item, idx) => {
                  const senderColors = ['text-[#075E54]', 'text-[#982D49]', 'text-[#7D3248]'];
                  const timestamps = ['21:14', '21:19', '21:24'];
                  const senderColor = senderColors[idx % senderColors.length];
                  const timestamp = timestamps[idx % timestamps.length];
                  return (
                    <div
                      key={item.author}
                      className={`flex ${idx === 1 ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`relative max-w-[92%] sm:max-w-[82%] px-4 sm:px-5 py-3.5 sm:py-4 shadow-sm ${
                          idx === 1
                            ? 'bg-[#D9FDD3] rounded-2xl rounded-tl-none'
                            : 'bg-white rounded-2xl rounded-tr-none'
                        }`}
                      >
                        <p className={`text-sm sm:text-base font-black mb-1 ${senderColor}`}>
                          {item.author}
                        </p>
                        <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-normal">
                          {item.quote}
                        </p>
                        <div className="mt-1.5 flex items-center justify-end gap-1 text-[11px] sm:text-xs text-gray-500 tabular-nums">
                          <span>{timestamp}</span>
                          {idx === 1 && (
                            <span className="text-[#53BDEB] font-bold" aria-hidden="true">
                              ✓✓
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. KFAR SABA SCHEDULE (EXCLUSIVE FOCUS) */}
        <section
          id="schedule"
          className="py-12 sm:py-16 bg-[#FAF0F2] border-b border-[#D68B98]/20 px-4 sm:px-6 text-right scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl sm:text-4xl font-semibold text-[#982D49] font-display">
                איפה ומתי ניפגש?
              </h2>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#D68B98]/35 shadow-sm space-y-5">
              <h3 className="text-2xl sm:text-3xl font-medium text-[#982D49] font-display">
                המחזור הקרוב | כפר סבא
              </h3>

              <div className="space-y-3 text-base sm:text-lg text-[#2C2422]/90 leading-relaxed">
                <p>
                  <strong className="text-[#982D49]">מועדים:</strong> ימי רביעי{' '}
                  <span dir="ltr" className="inline-block font-bold text-[#2C2422] tabular-nums">
                    13.1 | 20.1 | 27.1 | 3.2
                  </span>
                </p>
                <p>
                  <strong className="text-[#982D49]">שעות:</strong>{' '}
                  <span dir="ltr" className="inline-block font-bold text-[#2C2422] tabular-nums">
                    19:00–22:00
                  </span>
                </p>
                <p>
                  <strong className="text-[#982D49]">מיקום:</strong> כפר סבא, בחלל נעים ונגיש
                  המותאם לקבוצה קטנה.
                </p>
                <p>
                  <strong className="text-[#982D49]">מבנה:</strong> 4 מפגשים, אחת לשבוע, המשלבים
                  תוכן מקצועי, מעגלי שיח וכלי NLP יישומיים לחיי היום־יום.
                </p>
              </div>

              <p className="pt-3 border-t border-[#D68B98]/20 text-base text-[#476653] font-semibold">
                מספר המקומות מוגבל כדי לשמור על קבוצה אינטימית שבה יש מקום לכל אחת.
              </p>
            </div>
          </div>
        </section>

        {/* 6. SINGLE CENTRAL PRICING CARD */}
        <section className="py-10 sm:py-14 bg-white border-b border-[#D68B98]/20 px-4 sm:px-6 text-right">
                <div className="max-w-2xl mx-auto">
                  <div className="bg-[#FFFCF8] rounded-3xl p-5 sm:p-9 border-2 border-[#982D49]/35 shadow-lg space-y-6">
                    {/* Card Header */}
                    <div className="text-center space-y-1.5 pb-4 border-b border-[#D68B98]/25">
                      <h3 className="text-2xl sm:text-3xl font-medium text-[#982D49] font-display">
                        הרשמה ל״עוד לפנייך 60+״
                      </h3>
                      <p className="text-lg sm:text-xl font-bold text-[#476653]">
                        4 מפגשים בכפר סבא · 19:00–22:00
                      </p>
                    </div>

                    {/* Two Side-by-Side Prices (Always on the same row, mobile & desktop) */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 text-center">
                      <div className="rounded-2xl bg-white border border-[#D68B98]/35 px-3 py-4 sm:p-6 flex flex-col items-center justify-start shadow-2xs">
                        <p className="text-sm sm:text-lg font-bold text-[#476653] leading-snug">
                          הרשמה אישית
                        </p>
                        <div className="mt-2 text-3xl sm:text-5xl font-semibold text-[#982D49] font-display tracking-tight whitespace-nowrap">
                          600 ₪
                        </div>
                      </div>

                      <div className="rounded-2xl bg-[#FAF1F3]/75 border-2 border-[#982D49]/35 px-3 py-4 sm:p-6 flex flex-col items-center justify-start shadow-2xs">
                        <p className="text-sm sm:text-lg font-bold text-[#982D49] leading-snug">
                          הרשמה עם חברה
                        </p>
                        <div className="mt-2 text-3xl sm:text-5xl font-semibold text-[#982D49] font-display tracking-tight whitespace-nowrap">
                          550 ₪
                        </div>
                        <p className="mt-0.5 text-xs sm:text-base font-bold text-[#982D49]">
                          לכל אחת
                        </p>
                      </div>
                    </div>

                    {/* Primary CTA + Secondary WhatsApp CTA */}
                    <div className="pt-4 border-t border-[#D68B98]/20 space-y-4 text-center">
                      <button
                        type="button"
                        onClick={() => openKfarSabaForm()}
                        className="w-full py-4 px-6 rounded-full bg-[#982D49] hover:bg-[#7A2139] text-white font-bold text-base sm:text-lg transition-all shadow-md hover:shadow-lg cursor-pointer min-h-[52px]"
                      >
                        להרשמה ותשלום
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

        {/* 7. ADDITIONAL ENVELOPE BULLETS (NO DUPLICATION) */}
        <section
          id="what-you-get"
          className="py-10 sm:py-14 bg-[#FFFCF8] border-b border-[#D68B98]/20 scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#982D49] font-display">
                המעטפת שמחכה לך
              </h2>
              <div className="w-16 h-0.5 bg-[#D68B98] mx-auto mt-3 rounded-full" />
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#D68B98]/30 shadow-2xs text-right">
              <ul className="space-y-3.5 sm:space-y-4">
                {ENVELOPE_EXTRAS.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-1 w-6 h-6 rounded-full bg-[#EEF4F0] text-[#476653] flex items-center justify-center shrink-0">
                      <Check size={15} strokeWidth={2.75} />
                    </span>
                    <span className="text-base sm:text-lg text-[#2C2422] font-medium leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. KFAR SABA REGISTRATION FORM (OPENS WHEN CTA CLICKED) */}
        {isFormOpen && (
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
                  <h3 className="text-2xl font-medium text-[#982D49] font-display">
                    פרטייך נקלטו, {submittedLead?.fullName}!
                  </h3>
                  <div className="p-4 bg-[#FAF1F3] rounded-2xl border border-[#982D49]/30 text-center space-y-1">
                    <span className="text-sm font-semibold text-[#476653] block">
                      אפשרות ההרשמה שנבחרה:
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#982D49] block">
                      {submittedLead?.selectedPlan}
                    </span>
                    {submittedLead?.friendName && (
                      <span className="text-sm sm:text-base font-semibold text-[#2C2422] block pt-1">
                        שם החברה: {submittedLead.friendName}
                      </span>
                    )}
                  </div>
                  <p className="text-base sm:text-lg font-semibold text-[#2C2422]/90 leading-relaxed max-w-md mx-auto">
                    כדי להשלים את ההרשמה ולהבטיח את מקומך בתוכנית, יש להשלים כעת את התשלום בפייבוקס:
                  </p>

                  {/* PayBox Payment Box */}
                  <div className="p-5 sm:p-6 bg-[#FAF1F3] rounded-2xl border-2 border-[#982D49]/35 max-w-md mx-auto space-y-3.5 text-center shadow-sm">
                    <h4 className="text-lg sm:text-xl font-medium text-[#982D49] font-display">
                      השלמת הרשמה ותשלום בפייבוקס
                    </h4>
                    <div className="bg-white/95 rounded-xl p-3.5 border border-[#982D49]/25 text-right space-y-1.5">
                      <p className="text-sm sm:text-base font-black text-[#982D49] leading-snug">
                        שימי לב: שריון המקום מותנה בתשלום.
                      </p>
                      <p className="text-sm font-bold text-[#2C2422] leading-relaxed">
                        יש להקפיד לרשום את השם בטופס הפרטים ובפייבוקס באותה צורה, כדי שנוכל לשייך את התשלום אלייך.
                      </p>
                    </div>
                    <a
                      href={AHEAD_OF_YOU_PAYBOX_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 px-6 bg-[#982D49] hover:bg-[#7A2139] text-white rounded-full font-bold text-base sm:text-lg shadow-md hover:shadow-lg transition-all min-h-[50px]"
                    >
                      <CreditCard className="w-5 h-5 shrink-0" />
                      <span>מעבר לתשלום בפייבוקס</span>
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </div>

                  <div className="pt-2 p-4 bg-[#FAF6F2] rounded-2xl border border-[#D68B98]/30 max-w-md mx-auto space-y-3 text-center">
                    <p className="text-sm sm:text-base font-bold text-[#982D49]">
                      רוצה לבוא עם חברה? בהרשמה משותפת המחיר הוא 550 ₪ לכל אחת.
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
                      רישום משתתפת נוספת
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-right" noValidate>
                  <div className="text-center pb-3 border-b border-[#D68B98]/20 space-y-1.5">
                    <h3 className="text-2xl sm:text-3xl font-medium text-[#982D49] font-display">
                      שמחות שאת מצטרפת אלינו!
                    </h3>
                    <p className="text-base text-[#2C2422]/85">
                      מלאי את פרטייך, בחרי את אפשרות ההרשמה המתאימה לך והמשיכי לתשלום להבטחת מקומך בתוכנית.
                    </p>
                  </div>

                  {/* Registration Option Moved to Top of Form */}
                  <div className="pt-1 pb-2 border-b border-[#D68B98]/20">
                    <span className="block text-sm sm:text-base font-bold text-[#982D49] mb-2">
                      בחרי אפשרות הרשמה
                    </span>
                    <div className="space-y-2">
                      {REGISTRATION_OPTIONS.map((option) => {
                        const isSelected = selectedPlan === option.label;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => {
                              setSelectedPlan(option.label);
                              if (
                                option.label !== 'הרשמה עם חברה | 550 ₪ לכל אחת' &&
                                formErrors.friendName
                              ) {
                                setFormErrors({ ...formErrors, friendName: undefined });
                              }
                            }}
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

                    {isFriendPlan && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-[#FAF1F3] border border-[#982D49]/30 animate-in fade-in duration-200">
                        <label
                          htmlFor="friendName"
                          className="block text-sm sm:text-base font-semibold text-[#982D49] mb-1"
                        >
                          שם מלא של החברה <span className="text-[#982D49]">*</span>
                        </label>
                        <input
                          id="friendName"
                          type="text"
                          required
                          value={friendName}
                          onChange={(e) => {
                            setFriendName(e.target.value);
                            if (formErrors.friendName)
                              setFormErrors({ ...formErrors, friendName: undefined });
                          }}
                          placeholder="השם המלא של החברה שאיתה את נרשמת"
                          className={`w-full px-4 py-3 rounded-xl border text-base bg-white focus:outline-none transition-all ${
                            formErrors.friendName
                              ? 'border-red-400 ring-2 ring-red-100'
                              : 'border-[#D68B98]/45 focus:border-[#982D49] focus:ring-2 focus:ring-[#982D49]/10'
                          }`}
                        />
                        {formErrors.friendName && (
                          <p className="mt-1 text-sm text-red-600 flex items-center gap-1">
                            <AlertCircle size={14} />
                            <span>{formErrors.friendName}</span>
                          </p>
                        )}
                      </div>
                    )}

                    <p className="mt-2.5 text-sm text-[#476653] font-medium">
                      הסדרה כוללת 4 מפגשים בני 3 שעות כל אחד (בשתי אפשרויות ההרשמה).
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

                  <div className="bg-[#FAF1F3] rounded-2xl p-3.5 border border-[#982D49]/25 text-right space-y-1">
                    <p className="text-sm font-black text-[#982D49]">
                      שימי לב: שריון המקום מותנה בתשלום בפייבוקס (הקישור יופיע מיד לאחר שליחת הטופס).
                    </p>
                    <p className="text-xs sm:text-sm font-bold text-[#2C2422]/90">
                      יש להקפיד לרשום את השם בטופס הפרטים ובפייבוקס באותה צורה.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 text-base sm:text-lg font-bold text-white bg-[#982D49] hover:bg-[#7A2139] active:scale-[0.99] rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-70 min-h-[52px]"
                    >
                      {isSubmitting ? 'שומרת פרטים...' : 'הרשמה ומעבר לתשלום'}
                    </button>
                  </div>

                  <div className="text-center text-xs sm:text-sm text-[#2C2422]/75 pt-1 leading-relaxed space-y-1">
                    <p>
                      בלחיצה על &quot;הרשמה ומעבר לתשלום&quot; הנך מאשרת את{' '}
                      <button
                        type="button"
                        onClick={() => setActiveModal('terms')}
                        className="underline hover:text-[#982D49] transition-colors cursor-pointer font-semibold"
                      >
                        תקנון התוכנית
                      </button>
                      .
                    </p>
                    <p>
                      פרטייך ישמשו לטיפול בהרשמה וליצירת קשר לגבי התוכנית. עדכונים שיווקיים יישלחו רק למי שבחרה בכך.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}


        {/* 9. ENDING CTA */}
        <section id="ending-cta" className="py-12 sm:py-16 bg-[#982D49] text-white px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-semibold font-display text-white">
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
      <LegalModals
        activeModal={activeModal}
        closeModal={() => setActiveModal(null)}
        variant="ahead-of-you"
      />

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
              <h4 className="text-base sm:text-lg font-medium text-[#982D49] font-display">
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
