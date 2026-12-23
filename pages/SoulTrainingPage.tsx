import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Dumbbell,
  Clock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Share2,
  Menu,
  X,
  Compass,
  Calendar,
  CheckCircle2,
} from 'lucide-react';
import { ButterflyIcon } from '../components/Hero';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BrandGallerySlider } from '../components/BrandGallerySlider';
import { SoulRegistrationForm } from '../components/SoulRegistrationForm';
import { LegalModals } from '../components/LegalModals';
import { SPEAKERS } from '../constants';

const PAYBOX_URL = 'https://links.payboxapp.com/IxnnnpXV67b';

const CONCISE_SPECIALIZATIONS: Record<string, string> = {
  'מיה קדוש': 'מטפלת LICBT, מומחית בליווי תהליכי שינוי וחוסן.',
  'חגית בן ארי': 'פסיכותרפיסטית, מומחית בליווי תקופות מעבר.',
  'אנה בדוס ריכטר': 'נטורופתית, מומחית לתזונה ואורח חיים בגיל המעבר.',
  'מיכל שביט': 'מנחת קבוצות ומאמנת אישית.',
  'יעל ינאי אלי': 'מטפלת מוסמכת בתרפיה בנשימה.',
  'גולדי אברהם': 'אומנית, מרצה ומומחית בסטיילינג תרפי.',
  'סימה ביטון קצביץ': 'יועצת ארגונית ויועצת קריירה.',
  'טליה גולן': 'יועצת זוגית ומינית.',
};

const SOUL_SPEAKER_ORDER = ['מיה קדוש', 'יעל ינאי אלי', 'טליה גולן', 'חגית בן ארי'];
const SOUL_SPEAKERS = [
  ...SOUL_SPEAKER_ORDER
    .map((name) => SPEAKERS.find((s) => s.name === name))
    .filter((s): s is (typeof SPEAKERS)[number] => Boolean(s)),
  ...SPEAKERS.filter((s) => !SOUL_SPEAKER_ORDER.includes(s.name)),
];

interface SoulSessionItem {
  id: string;
  leadingValue: string;
  title: string;
  shortSummary: string;
  subtitle: string;
  paragraphs: string[];
  closingHighlight?: string;
}

// 4 Sessions Tailored for Fitness Gym Trainees (Ages 40-60)
const SOUL_SESSIONS: SoulSessionItem[] = [
  {
    id: 'change',
    leadingValue: 'קבלה',
    title: 'כשזה מתחיל להשתנות',
    shortSummary: 'תסמיני גיל המעבר והשינויים הפיזיים והרגשיים המלווים את התקופה.',
    subtitle: 'גיל המעבר: לזהות ולהבין את השינויים בגוף',
    paragraphs: [
      'השינויים ההורמונליים והפיזיים בגיל המעבר והשפעתם על השינה, האנרגיה והמשקל. זיהוי סימנים מוקדמים, ניפוץ מיתוסים וכלים להתמודדות.'
    ],
  },
  {
    id: 'breath',
    leadingValue: 'שחרור ואיזון',
    title: 'לוקחות אוויר',
    shortSummary: 'השפעת הנשימה על מתח, שינה, ויסות הגוף ואיזון בחיי היומיום.',
    subtitle: 'נשימה, שחרור ואיזון בחיי היומיום',
    paragraphs: [
      'השפעת הנשימה על מתח, שינה וויסות הגוף. טכניקות נשימה ליומיום, התנסות קצרה בנשימה מעגלית, תנועה וריקוד חופשי.'
    ],
  },
  {
    id: 'intimacy',
    leadingValue: 'קרבה',
    title: 'מגע, מרחק ומה שביניהם',
    shortSummary: 'זוגיות ואינטימיות באמצע החיים, שינויים בצרכים, תקשורת וקרבה.',
    subtitle: 'זוגיות, תשוקה ואינטימיות באמצע החיים',
    paragraphs: [
      'השפעת השינויים בגוף וברגש על הזוגיות והאינטימיות. חשק ותשוקה, תקשורת, תיאום ציפיות ויצירת קרבה מחודשת.'
    ],
  },
  {
    id: 'trust',
    leadingValue: 'אמון',
    title: 'בין חיבוק לשחרור',
    shortSummary: 'המשפחה המשתנה, תפקידים במשפחה, יחסים, גבולות והמקום שלי בתוכה.',
    subtitle: 'המשפחה המשתנה, הבחירות שלי והזמן לעצמי',
    paragraphs: [
      'השינויים בתפקידים ובמערכות היחסים במשפחה, הצבת גבולות והאיזון בין האחריות כלפי אחרים לבין הרצונות והצרכים שלנו. חיזוק האמון בעצמנו ובבחירות שלנו.'
    ],
  }
];

// Authentic Testimonials from Midlife Workshop participants
const SOUL_TESTIMONIALS = [
  {
    id: '1',
    quote: "לקחתי איתי את האהבה, מאור הפנים, החברויות החדשות, התכנים והידע, ובעיקר את הרצון להמשיך ולממש את היכולות שלי וליהנות מהדרך.",
    author: "ענבל ס'",
    program: "סדנת אמצע החיים",
    programColor: "bg-[#0E7490]/10 text-[#0E7490] border-[#0E7490]/30"
  },
  {
    id: '2',
    quote: "הסדנה הייתה מעשירה, מעניינת, מחברת ומלאת ידע. המרצות היו מרתקות ומחוברות לגיל ולמצב, והמנחות פשוט מקסימות ומעוררות השראה.",
    author: "לימור",
    program: "סדנת אמצע החיים",
    programColor: "bg-[#C56B3E]/10 text-[#C56B3E] border-[#C56B3E]/30"
  },
  {
    id: '3',
    quote: "סדנה מושקעת, חווייתית ומוצלחת שהשאירה טעם של עוד. חברותא מעולה וצוות מדהים שפותח את הלב ונותן מקום אמיתי לכל אחת.",
    author: "איילת",
    program: "סדנת הדגל",
    programColor: "bg-[#0E7490]/10 text-[#0E7490] border-[#0E7490]/30"
  },
  {
    id: '4',
    quote: "למדתי שאני לא לבד בתהליך הזה. פגשתי נשים מקסימות וחמות, חיכיתי בכל פעם מחדש למפגש הבא. קיבלתי עוגנים ומשמעות עמוקה.",
    author: "ענת י'",
    program: "סדנת אמצע החיים",
    programColor: "bg-[#C56B3E]/10 text-[#C56B3E] border-[#C56B3E]/30"
  },
  {
    id: '5',
    quote: "ההשקעה הורגשה בכל התחומים: המיקום הנעים, הכיבוד המפנק, הנושאים הכי רלוונטיים וההרצאות המצוינות. מקום בטוח, מקצועי ומאפשר.",
    author: "משתתפת בסדנה",
    program: "סדנת אמצע החיים",
    programColor: "bg-[#0E7490]/10 text-[#0E7490] border-[#0E7490]/30"
  },
  {
    id: '6',
    quote: "המרחב שדלית ואלסי יצרו אפשר לי לנשום באמת, לשחרר את העומס של היומיום ולחזור לעצמי עם אנרגיות חדשות, שקט פנימי וחיבור עמוק.",
    author: "שרון ק'",
    program: "מרחבי בין לבין",
    programColor: "bg-[#C56B3E]/10 text-[#C56B3E] border-[#C56B3E]/30"
  }
];

export const SoulTrainingPage: React.FC = () => {
  // Mobile & In-Page Dropdown Navigation
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Sessions Carousel State
  const [activeSessionIdx, setActiveSessionIdx] = useState(0);
  const [expandedSessions, setExpandedSessions] = useState<Record<string, boolean>>({});
  const sessionTouchStartXRef = useRef<number | null>(null);

  // Speakers Carousel Gallery State
  const [activeSpeakerIdx, setActiveSpeakerIdx] = useState(0);
  const [expandedBios, setExpandedBios] = useState<Record<number, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);

  // Registration Form Toggle (opens only after clicking CTA)
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Legal modal state
  const [activeLegalModal, setActiveLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const toggleSessionDetails = (id: string) => {
    setExpandedSessions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSpeakerBio = (idx: number) => {
    setExpandedBios(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const nextSession = () => {
    setActiveSessionIdx(prev => (prev === SOUL_SESSIONS.length - 1 ? 0 : prev + 1));
  };

  const prevSession = () => {
    setActiveSessionIdx(prev => (prev === 0 ? SOUL_SESSIONS.length - 1 : prev - 1));
  };

  const nextSpeaker = () => {
    setActiveSpeakerIdx(prev => (prev === SOUL_SPEAKERS.length - 1 ? 0 : prev + 1));
  };

  const prevSpeaker = () => {
    setActiveSpeakerIdx(prev => (prev === 0 ? SOUL_SPEAKERS.length - 1 : prev - 1));
  };

  const handleSessionTouchStart = (e: React.TouchEvent) => {
    sessionTouchStartXRef.current = e.touches[0].clientX;
  };

  const handleSessionTouchEnd = (e: React.TouchEvent) => {
    if (sessionTouchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - sessionTouchStartXRef.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        prevSession();
      } else {
        nextSession();
      }
    }
    sessionTouchStartXRef.current = null;
  };

  const handleSpeakerTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleSpeakerTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchEndX - touchStartXRef.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        prevSpeaker();
      } else {
        nextSpeaker();
      }
    }
    touchStartXRef.current = null;
  };

  useEffect(() => {
    document.title = "אמצע החיים - אימון לנשמה | בשיתוף הסטודיו של רעות | בין לבין";
    try {
      window.scrollTo(0, 0);
    } catch {}
    
    // Ensure mobile browser bar (Android/WhatsApp) is white and seamless
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', '#ffffff');
    }
  }, []);

  const whatsappMessage = encodeURIComponent(
    "היי דלית ואלסי, קראתי על סדנת 'אמצע החיים - אימון לנשמה' בשיתוף הסטודיו של רעות ואשמח לשמוע פרטים נוספים!"
  );
  const whatsappUrl = `https://wa.me/972508353731?text=${whatsappMessage}`;

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    if (id === 'soul-interest') {
      handleOpenRegistrationForm();
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenRegistrationForm = () => {
    setIsMenuOpen(false);
    setIsFormOpen(true);
    setTimeout(() => {
      const el = document.getElementById('soul-interest');
      if (el) {
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 90);
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "אמצע החיים - אימון לנשמה | בשיתוף הסטודיו של רעות",
          text: "את משקיעה באימון לגוף כל השנה – מתי השקעת באימון לנפש? סדנה בת 4 מפגשים לנשים \u200E40-60\u200E מבית בין לבין.",
          url,
        });
      } catch {
        // user cancelled
      }
    } else {
      navigator.clipboard.writeText(url);
      alert('הקישור הועתק ללוח!');
    }
  };

  const navMenuItems = [
    { label: '4 המפגשים', id: 'soul-sessions' },
    { label: 'הרבה יותר מהרצאה · המרצות', id: 'speakers' },
    { label: 'גלריית תמונות', id: 'gallery' },
    { label: 'דלית ואלסי', id: 'team' },
    { label: 'המלצות', id: 'testimonials' },
    { label: 'מחיר ומועדים', id: 'pricing-dates' },
    { label: 'הרשמה ותשלום', id: 'soul-interest', isHighlight: true },
  ];

  const currentSpeaker = SOUL_SPEAKERS[activeSpeakerIdx];
  const isCurrentBioExpanded = !!expandedBios[activeSpeakerIdx];
  const cleanCurrentBio = currentSpeaker ? currentSpeaker.bio.replace(/<[^>]+>/g, '') : '';
  const speakerSpecialization = currentSpeaker
    ? CONCISE_SPECIALIZATIONS[currentSpeaker.name] || currentSpeaker.title
    : '';

  return (
    <div className="min-h-screen font-sans selection:bg-[#0E7490]/20 selection:text-[#083344] bg-[#F8FAFC] text-slate-800 overflow-x-clip" dir="rtl">
      
      {/* 1. TOP STICKY NAVBAR - Clean title without "בשיתוף מכון הכושר..." */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#0E7490]/20 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 sm:h-20 flex items-center justify-between gap-3">
          
          {/* Logos & Clean Title */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="flex items-center -space-x-2 space-x-reverse shrink-0">
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white p-1 border-2 border-[#54634f]/40 shadow-xs flex items-center justify-center relative z-10">
                <img
                  src="/logos/brand-main.webp"
                  alt="לוגו בין לבין"
                  className="w-full h-full object-contain rounded-full"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (!target.src.endsWith('/logos/brand-main.png')) {
                      target.src = '/logos/brand-main.png';
                    }
                  }}
                />
              </div>
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white p-1 border-2 border-[#0E7490]/30 shadow-xs flex items-center justify-center">
                <img
                  src="/logos/midlife.webp"
                  alt="לוגו אמצע החיים"
                  className="w-full h-full object-contain rounded-full"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/logos/midlife.png';
                  }}
                />
              </div>
            </div>
            <div className="text-right">
              {/* Mobile: two distinct stacked lines */}
              <div className="flex flex-col sm:hidden text-right leading-tight">
                <span className="text-xs font-black text-[#0E7490] tracking-tight">אמצע החיים</span>
                <span className="text-[11px] font-black text-[#C56B3E] tracking-tight">אימון לנשמה</span>
              </div>
              {/* Desktop: single line with separator */}
              <div className="hidden sm:flex items-center gap-1.5 text-xl lg:text-2xl font-black text-[#0E7490] tracking-tight whitespace-nowrap">
                <span>אמצע החיים</span>
                <span className="text-[#C56B3E]">✦</span>
                <span className="text-[#C56B3E]">אימון לנשמה</span>
              </div>
            </div>
          </div>

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-slate-600">
            <button onClick={() => scrollToSection('soul-sessions')} className="hover:text-[#0E7490] transition-colors cursor-pointer">
              4 המפגשים
            </button>
            <button onClick={() => scrollToSection('speakers')} className="hover:text-[#0E7490] transition-colors cursor-pointer">
              נבחרת המרצות
            </button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-[#0E7490] transition-colors cursor-pointer">
              גלריה
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-[#0E7490] transition-colors cursor-pointer">
              המלצות
            </button>
            <button onClick={() => scrollToSection('pricing-dates')} className="hover:text-[#0E7490] transition-colors cursor-pointer">
              מחיר ומועדים
            </button>
          </nav>

          {/* Action Buttons & Dropdown Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            
            {/* Dropdown Menu Toggle Button */}
            <button
              onClick={() => setIsMenuOpen(prev => !prev)}
              aria-label="תפריט התמצאות בדף"
              className="p-1.5 sm:px-3 sm:py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold transition-all flex items-center gap-1 cursor-pointer border border-slate-200"
            >
              {isMenuOpen ? <X size={16} className="text-[#0E7490]" /> : <Menu size={16} className="text-[#0E7490]" />}
              <span className="hidden sm:inline">תפריט הדף</span>
              <ChevronDown size={13} className={`transition-transform duration-200 ${isMenuOpen ? 'rotate-180 text-[#0E7490]' : 'text-slate-400'}`} />
            </button>

            <button
              onClick={handleShare}
              className="p-1.5 sm:px-3 sm:py-2 rounded-full bg-[#0E7490]/10 hover:bg-[#0E7490]/20 text-[#0E7490] text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
              title="שתפי חברה"
              aria-label="שתפי חברה"
            >
              <Share2 size={15} />
              <span className="hidden sm:inline">שתפי חברה</span>
            </button>

            <button
              onClick={handleOpenRegistrationForm}
              className="px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#0E7490] to-[#0891B2] hover:from-[#0891B2] hover:to-[#0E7490] text-white text-xs sm:text-sm font-black shadow-md hover:shadow-lg transition-all cursor-pointer whitespace-nowrap"
            >
              <span className="hidden sm:inline">שמרי לי מקום</span>
              <span className="sm:hidden">שמרי מקום</span>
            </button>
          </div>
        </div>

        {/* Dropdown Menu Panel */}
        {isMenuOpen && (
          <div className="border-t border-[#0E7490]/20 bg-white/98 shadow-xl backdrop-blur-md animate-in slide-in-from-top-3 duration-200">
            <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100 text-xs font-bold text-slate-400">
                <span className="flex items-center gap-1.5 text-[#0E7490]">
                  <Compass size={15} />
                  <span>התמצאות מהירה בדף הסדנה</span>
                </span>
                <span>לחצי למעבר ישיר</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {navMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-right p-3 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-between ${
                      item.isHighlight 
                        ? 'bg-[#0E7490] text-white shadow-xs hover:bg-[#0891B2]' 
                        : 'bg-slate-50 hover:bg-[#0E7490]/10 text-slate-700 hover:text-[#0E7490]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] opacity-70">←</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative pt-8 sm:pt-12 pb-10 sm:pb-14 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#E8F5F7] via-[#F3FAFB] to-[#E6F4F3] border-b border-[#0E7490]/15">
        
        {/* Background Ambience */}
        <ButterflyIcon size={240} className="absolute -top-10 -right-20 opacity-[0.04] text-[#0E7490] pointer-events-none" />
        <ButterflyIcon size={220} className="absolute bottom-10 -left-10 opacity-[0.04] text-[#C56B3E] pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-5">
            
            {/* Bein Levein Main Brand Logo + Collaboration Details */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white p-2 border-2 border-[#54634f]/30 shadow-md flex items-center justify-center overflow-hidden">
                <img
                  src="/logos/brand-main.webp"
                  alt="לוגו בין לבין - מרחבים לנשים"
                  className="w-full h-full object-contain rounded-full"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement;
                    if (!target.src.endsWith('/logos/brand-main.png')) {
                      target.src = '/logos/brand-main.png';
                    }
                  }}
                />
              </div>
              <span className="text-base sm:text-xl font-black text-[#54634f] tracking-tight">
                בין לבין | מרחבים לנשים
              </span>
            </div>

            {/* Collaboration Tag */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white border-2 border-[#0E7490]/30 shadow-xs text-xs sm:text-sm font-black text-[#0E7490]">
              <Dumbbell className="w-4 h-4 text-[#C56B3E]" />
              <span>בשיתוף הסטודיו של רעות</span>
              <span className="text-slate-300">•</span>
              <span className="text-[#C56B3E]">
                לנשים בגילאי <span dir="ltr">40–60</span>
              </span>
            </div>

            {/* H1 Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-[#0E7490] tracking-tight leading-[1.1]">
              אימון לנשמה
            </h1>

            {/* Main Punchy Motto */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#0E7490]/10 via-[#C56B3E]/10 to-[#0E7490]/10 rounded-3xl border border-[#0E7490]/20 max-w-2xl mx-auto shadow-xs">
              <p className="text-lg sm:text-2xl font-black text-[#083344] leading-snug">
                את משקיעה באימון לגוף כל השנה.{' '}
                <span className="text-[#0E7490] underline decoration-[#C56B3E] decoration-wavy underline-offset-8 block sm:inline mt-1 sm:mt-0">
                  מתי השקעת באימון לנפש?
                </span>
              </p>
            </div>

            {/* Concise Intro Copy */}
            <div className="bg-white/85 rounded-3xl p-5 sm:p-6 border border-[#0E7490]/15 shadow-xs space-y-3 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto">
              <p>
                את כבר יודעת איך לפנות זמן לאימון. הפעם אנחנו מזמינות אותך להקדיש את הזמן הזה גם למה שקורה מחוץ לחדר הכושר.
              </p>
              <p className="text-slate-600">
                השינויים בגוף ובשינה, הזוגיות, הילדים שמתבגרים והמקום שלך בתוך כל אלה.
              </p>
              <p className="pt-2 border-t border-[#0E7490]/15 text-slate-800">
                <strong className="font-black text-[#0E7490]">
                  ארבעה מפגשים שמשלבים ידע מקצועי, התנסות, כלים מעולם ה-NLP ומעגלי שיח.
                </strong>{' '}
                הזדמנות להבין קצת יותר את מה שמשתנה באמצע החיים, לפגוש נשים שנמצאות בשלב דומה ולקחת איתך כלים ותובנות לחיים.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FOUR SESSIONS. FOUR VALUES. (COMPACT CARD + EXPANDABLE FULL DETAILS) */}
      <section id="soul-sessions" className="py-10 sm:py-14 px-4 sm:px-6 bg-white border-b border-[#0E7490]/15 scroll-mt-20 text-right">
        <div className="max-w-5xl mx-auto">

          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-7 space-y-2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0E7490] tracking-tight">
              ארבעה מפגשים. ארבעה ערכים.
            </h2>
            <p className="text-base sm:text-lg font-black text-[#C56B3E] pt-1">
              גללי לצדדים להיכרות עם כל מפגש
            </p>
            <div className="h-1 w-16 bg-[#0E7490] mx-auto rounded-full opacity-80" />
          </div>

          {/* Interactive Session Detail Card */}
          {(() => {
            const session = SOUL_SESSIONS[activeSessionIdx];
            if (!session) return null;
            const isExpanded = !!expandedSessions[session.id];
            const isTeal = activeSessionIdx % 2 === 0;
            const cardBorder = isTeal
              ? 'border-[#0E7490]/40 border-t-[8px] border-t-[#0E7490]'
              : 'border-[#C56B3E]/40 border-t-[8px] border-t-[#C56B3E]';
            const valueBg = isTeal
              ? 'bg-[#E6F4F6] text-[#0E7490] border-[#0E7490]/35'
              : 'bg-[#F8ECE0] text-[#934B24] border-[#C56B3E]/35';
            const titleText = isTeal ? 'text-[#0E7490]' : 'text-[#C56B3E]';
            const boxBg = isTeal
              ? 'bg-[#EDF7F9] border-r-[5px] border-[#0E7490]'
              : 'bg-[#FFF9F4] border-r-[5px] border-[#C56B3E]';
            const arrowHover = isTeal
              ? 'hover:bg-[#0E7490] text-[#0E7490] border-[#0E7490]/35'
              : 'hover:bg-[#C56B3E] text-[#934B24] border-[#C56B3E]/35';
            const toggleBtnClass = isTeal
              ? 'bg-[#E6F4F6] hover:bg-[#0E7490] text-[#0E7490] hover:text-white border-[#0E7490]/25'
              : 'bg-[#FFF9F4] hover:bg-[#C56B3E] text-[#C56B3E] hover:text-white border-[#C56B3E]/30';

            return (
              <div className="max-w-3xl mx-auto">
                <div
                  key={session.id}
                  onTouchStart={handleSessionTouchStart}
                  onTouchEnd={handleSessionTouchEnd}
                  style={{ touchAction: 'pan-y' }}
                  className={`bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-8 border-2 ${cardBorder} shadow-lg relative select-none transition-colors duration-300 flex flex-col justify-between`}
                >
                  <div>
                    {/* Top Bar Inside Card: Leading Value + Arrows */}
                    <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200/80">
                      <span className={`text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-full border transition-colors ${valueBg}`}>
                        ערך מוביל: {session.leadingValue}
                      </span>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={prevSession}
                          aria-label="למפגש הקודם"
                          title="למפגש הקודם"
                          className={`w-10 h-10 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${arrowHover}`}
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={nextSession}
                          aria-label="למפגש הבא"
                          title="למפגש הבא"
                          className={`w-10 h-10 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${arrowHover}`}
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Concise Default View + Click to Expand Full Details */}
                    <div
                      onClick={() => toggleSessionDetails(session.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleSessionDetails(session.id);
                        }
                      }}
                      aria-expanded={isExpanded}
                      className="space-y-3 text-right cursor-pointer group"
                    >
                      <h3 className={`text-2xl sm:text-3xl font-black tracking-tight leading-snug transition-colors ${titleText}`}>
                        {session.title}
                      </h3>
                      <p className="text-base sm:text-xl font-bold text-[#083344]">
                        {session.shortSummary}
                      </p>

                      {isExpanded && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className={`mt-4 p-4 sm:p-5 rounded-2xl text-gray-800 text-base sm:text-lg leading-relaxed font-normal space-y-2.5 ${boxBg}`}
                        >
                          <p className="font-black text-[#083344]">
                            {session.subtitle}
                          </p>
                          {session.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                          {session.closingHighlight && (
                            <p className="font-black text-[#0E7490] pt-0.5">
                              {session.closingHighlight}
                            </p>
                          )}
                        </div>
                      )}

                      <div className="pt-2">
                        <span className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all border ${toggleBtnClass}`}>
                          <span>{isExpanded ? 'סגירת הפירוט' : 'לפירוט המלא על המפגש'}</span>
                          <ChevronDown
                            size={14}
                            className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Dots Indicator */}
                  <div className="flex items-center justify-center gap-2 mt-5 pt-4 border-t border-slate-100">
                    {SOUL_SESSIONS.map((s, dotIdx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveSessionIdx(dotIdx)}
                        aria-label={`${s.title} | ${s.leadingValue}`}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          activeSessionIdx === dotIdx
                            ? dotIdx % 2 === 0
                              ? 'w-8 bg-[#0E7490]'
                              : 'w-8 bg-[#C56B3E]'
                            : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      </section>

      {/* 4. UNIFIED INTRO + SPEAKERS GALLERY */}
      <section id="speakers" className="py-10 sm:py-14 px-4 sm:px-6 bg-[#E8F5F7]/70 border-b border-[#0E7490]/15 scroll-mt-20">
        <div className="max-w-5xl mx-auto text-right">

          {/* Unified Heading & Intro ("הרבה יותר מהרצאה") */}
          <div className="text-center mb-6 sm:mb-8 max-w-3xl mx-auto space-y-2.5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0E7490] tracking-tight">
              הרבה יותר מהרצאה
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
              בכל מפגש נפגוש אשת מקצוע מומחית בתחומה, שתביא איתה ידע וניסיון. לצד התוכן המקצועי נשלב התנסויות מעשיות, כלים מעולם ה-NLP ומעגלי שיח באווירה פתוחה ונעימה.
            </p>
            <p className="text-[#083344] text-base sm:text-lg font-bold">
              הרכב המרצות בכל מחזור מותאם לתכני הסדנה.
            </p>
            <p className="text-base sm:text-lg font-black text-[#C56B3E] pt-1">
              גללי לצדדים להיכרות עם כל המרצות
            </p>
            <div className="h-1 w-16 bg-[#0E7490] mx-auto rounded-full opacity-80" />
          </div>

          {/* Focused Speaker Card (Main View: Photo, Name, Specialization; Click opens Full Bio) */}
          {currentSpeaker && (
            <div className="max-w-3xl mx-auto">
              <div
                onTouchStart={handleSpeakerTouchStart}
                onTouchEnd={handleSpeakerTouchEnd}
                style={{ touchAction: 'pan-y' }}
                className="bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-8 border-2 border-[#0E7490]/25 shadow-lg relative select-none"
              >
                {/* Top Bar (No numbering, swipe hint + prev/next arrows) */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <span className="text-sm sm:text-base font-black text-[#0E7490]">
                    גללי לצדדים או עברי עם החצים
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={prevSpeaker}
                      aria-label="למרצה הקודמת"
                      className="w-10 h-10 rounded-full bg-white hover:bg-[#0E7490] text-slate-700 hover:text-white border border-slate-200 shadow-2xs flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={nextSpeaker}
                      aria-label="למרצה הבאה"
                      className="w-10 h-10 rounded-full bg-white hover:bg-[#0E7490] text-slate-700 hover:text-white border border-slate-200 shadow-2xs flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  </div>
                </div>

                {/* Clickable Card Body */}
                <div
                  onClick={() => toggleSpeakerBio(activeSpeakerIdx)}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSpeakerBio(activeSpeakerIdx);
                    }
                  }}
                  aria-expanded={isCurrentBioExpanded}
                >
                  {/* Photo */}
                  <div className="md:col-span-5 flex justify-center">
                    <div className="w-full max-w-[230px] aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#F0F9FA] border-2 border-[#0E7490]/15 shadow-sm">
                      {currentSpeaker.image ? (
                        <img
                          src={currentSpeaker.image}
                          alt={currentSpeaker.name}
                          className="w-full h-full object-cover"
                          style={{ objectPosition: currentSpeaker.imagePosition || 'top' }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-4xl font-black text-[#0E7490]">
                          {currentSpeaker.name.charAt(0)}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Name, Concise Specialization, & Toggle */}
                  <div className="md:col-span-7 space-y-3 text-center md:text-right">
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {currentSpeaker.name}
                    </h3>
                    <p className="text-base sm:text-lg font-bold text-[#0E7490] leading-relaxed">
                      {speakerSpecialization}
                    </p>

                    {isCurrentBioExpanded && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="pt-3 mt-3 border-t border-slate-200 text-right"
                      >
                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal whitespace-pre-line">
                          {cleanCurrentBio}
                        </p>
                      </div>
                    )}

                    <div className="pt-1">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E6F4F6] group-hover:bg-[#0E7490] text-[#0E7490] group-hover:text-white text-xs sm:text-sm font-black transition-all border border-[#0E7490]/25">
                        <span>{isCurrentBioExpanded ? 'סגירת הביוגרפיה' : 'עוד על המרצה'}</span>
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${isCurrentBioExpanded ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dots Indicator */}
                <div className="flex items-center justify-center gap-2 pt-5 mt-5 border-t border-slate-100">
                  {SOUL_SPEAKERS.map((sp, dotIdx) => (
                    <button
                      key={sp.name}
                      type="button"
                      onClick={() => setActiveSpeakerIdx(dotIdx)}
                      aria-label={sp.name}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        activeSpeakerIdx === dotIdx ? 'w-8 bg-[#0E7490]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* 6. AUTHENTIC PHOTO GALLERY WINDOW (BELOW SPEAKERS) */}
      <BrandGallerySlider title="טעימה מהסדנאות והריטריטים שלנו" />

      {/* 7. FOUNDERS TEAM (DALIT & ELSIE — UNIFIED CARD LIKE MIDLIFE) */}
      <section id="team" className="py-10 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-[#E6F4F3] via-[#F3FAFB] to-[#E8F5F7] border-t border-[#0E7490]/15 scroll-mt-20 text-right">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-7 md:p-8 border border-[#0E7490]/20 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
              {/* Joint Photo (Top on Mobile, Side on Desktop) */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-[#F0F9FA] border border-[#0E7490]/20 shadow-sm aspect-[4/3.3]">
                  <img
                    src="https://i.postimg.cc/kg8QZ3x6/Whats-App-Image-2026-12-02-at-23-39-01.jpg"
                    alt="דלית כורה ואלסי זיסלמן"
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/dalit-and-elsie.png';
                    }}
                  />
                </div>
              </div>

              {/* Unified Story Text */}
              <div className="lg:col-span-7 space-y-3 text-right">
                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0E7490] tracking-tight">
                    נעים להכיר, אנחנו דלית ואלסי
                  </h2>
                  <p className="text-sm sm:text-base font-bold text-[#083344]">
                    שותפות ומייסדות ״בין לבין | מרחבים לנשים״.
                  </p>
                  <div className="h-1 w-16 bg-[#C56B3E] rounded-full opacity-80" />
                </div>

                <div className="space-y-2.5 text-base sm:text-lg text-gray-800 leading-relaxed font-normal">
                  <p>
                    <strong className="font-black text-[#C56B3E]">דלית כורה</strong> מביאה ניסיון בניהול פרויקטים, הפקת תוכן ויצירת חוויות ומפגשים מוקפדים.
                  </p>
                  <p>
                    <strong className="font-black text-[#0E7490]">אלסי זיסלמן</strong>, מנחה ומרצה, טריינרית NLP, מתמחה בליווי תהליכי שינוי ובהקניית כלים מעשיים.
                  </p>
                  <p>
                    יחד אנחנו יוצרות מפגשים שמחברים בין תוכן מקצועי, חוויה ואנשים, עם מחשבה על כל פרט ועל מה שכל אחת לוקחת איתה הלאה.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS — WHATSAPP CHAT SHOWCASE (ALL 6 PRESERVED) */}
      <section id="testimonials" className="py-10 sm:py-14 px-4 sm:px-6 bg-white border-t border-[#C56B3E]/15 scroll-mt-20 text-right">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-6 sm:mb-7 space-y-2">
            <h2 className="text-3xl sm:text-4xl font-black text-[#C56B3E] tracking-tight">
              ממליצות עלינו באהבה
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-medium">
              רשמים וחוויות מתוך סדנת אמצע החיים והמפגשים של ״בין לבין״
            </p>
            <div className="h-1 w-16 bg-[#C56B3E] mx-auto rounded-full opacity-80" />
          </div>

          {/* Authentic WhatsApp Chat Showcase */}
          <div className="rounded-3xl overflow-hidden shadow-xl border border-[#0E7490]/20 bg-[#EFEAE2]">
            {/* WhatsApp Header */}
            <div className="bg-[#075E54] text-white px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-white p-1 shrink-0 overflow-hidden flex items-center justify-center">
                  <img
                    src="/logos/midlife.webp"
                    alt="אימון לנשמה · בין לבין"
                    className="w-full h-full object-contain rounded-full"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/logos/brand-main.webp';
                    }}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-black text-white truncate">
                    אמצע החיים · אימון לנשמה
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 truncate">
                    הודעות ממשתתפות סדנאות בין לבין
                  </p>
                </div>
              </div>
            </div>

            {/* Chat Messages Body */}
            <div className="p-4 sm:p-6 space-y-3.5">
              {SOUL_TESTIMONIALS.map((item, idx) => {
                const senderColors = ['text-[#075E54]', 'text-[#C56B3E]', 'text-[#0E7490]'];
                const timestamps = ['21:08', '21:14', '21:19', '21:24', '21:29', '21:35'];
                const isOutgoing = idx % 3 === 1;
                const senderColor = senderColors[idx % senderColors.length];
                const timestamp = timestamps[idx % timestamps.length];
                return (
                  <div
                    key={item.id}
                    className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`relative max-w-[92%] sm:max-w-[82%] px-4 sm:px-5 py-3 sm:py-3.5 shadow-sm ${
                        isOutgoing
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
                        {isOutgoing && (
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

      {/* 8.5 PRICING, DATES & LOCATION, INCLUDED ITEMS & REGISTRATION CTA */}
      <section id="pricing-dates" className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-[#E6F4F3] via-[#E8F5F7] to-[#E6F4F3] border-t border-[#0E7490]/15 scroll-mt-20">
        <div className="max-w-5xl mx-auto text-right">

          <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-8 md:p-10 border-2 border-[#C56B3E]/30 shadow-xl space-y-8">
            {/* Section 6: Intro Pricing Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C56B3E]/10 text-[#C56B3E] text-xs sm:text-sm font-black border border-[#C56B3E]/25">
                <Sparkles className="w-4 h-4" />
                <span>מחיר היכרות למחזור הראשון</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-[#083344] tracking-tight">
                מתחילות משהו חדש ביחד!
              </h2>

              <p className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed">
                לרגל שיתוף הפעולה הראשון בין הסטודיו של רעות ל״בין לבין״, מחכה לך מחיר היכרות מיוחד למחזור הראשון.
              </p>
            </div>

            {/* Price Highlight + Dates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
              {/* Price Box (Terracotta emphasis) */}
              <div className="md:col-span-6 bg-[#FFF9F4] p-6 sm:p-7 rounded-3xl border-2 border-[#C56B3E]/35 flex flex-col justify-center text-center space-y-3 shadow-xs">
                <div className="inline-flex flex-wrap items-baseline justify-center gap-2 px-5 py-3 rounded-2xl bg-[#C56B3E] text-white shadow-sm">
                  <span className="text-2xl sm:text-3xl font-black">500 ₪ לכל ארבעת המפגשים</span>
                </div>

                <div className="text-base sm:text-lg font-black text-[#C56B3E]">
                  במקום <span className="line-through text-slate-500 font-bold">600 ₪</span>
                </div>

                <p className="text-base sm:text-lg font-bold text-[#083344] pt-1 border-t border-[#C56B3E]/15">
                  125 ₪ למפגש במקום <span className="line-through text-slate-500 font-medium">150 ₪</span>.
                </p>
              </div>

              {/* Section 8: Dates & Location Box */}
              <div className="md:col-span-6 bg-[#E8F5F7]/70 p-6 sm:p-7 rounded-3xl border-2 border-[#0E7490]/25 flex flex-col justify-center space-y-3.5 shadow-xs">
                <div className="flex items-center gap-2 text-[#0E7490] font-black text-xl sm:text-2xl">
                  <Calendar className="w-5 h-5 shrink-0" />
                  <h3>מתי ואיפה נפגשות?</h3>
                </div>

                <div className="bg-white border border-[#0E7490]/25 rounded-2xl px-4 py-3 text-center shadow-2xs" dir="ltr">
                  <span className="text-base sm:text-xl font-black text-[#0E7490] tracking-wide">
                    9.1 | 16.1 | 23.1 | 30.1.2027
                  </span>
                </div>

                <div className="space-y-1.5 text-sm sm:text-base text-[#083344]">
                  <div className="flex items-center gap-2 font-bold">
                    <Clock className="w-4 h-4 text-[#C56B3E] shrink-0" />
                    <span>מוצאי שבת, <span dir="ltr">19:00–22:00</span></span>
                  </div>
                  <p className="font-medium text-slate-700">
                    בסטודיו של רעות, בקבוצה קטנה ובמספר מקומות מוגבל.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 9: What Is Included (Compact & Spaced, No Heavy Cards) */}
            <div className="pt-6 border-t border-slate-100 max-w-2xl mx-auto">
              <h3 className="text-xl sm:text-2xl font-black text-[#0E7490] text-center mb-4">
                מה כלול בסדנה?
              </h3>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#083344] font-medium">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C56B3E] shrink-0 mt-0.5" />
                  <span>12 שעות של תוכן מקצועי, התנסויות ומעגלי שיח.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C56B3E] shrink-0 mt-0.5" />
                  <span>ליווי והנחיה של דלית ואלסי, כולל כלים מעולם ה-NLP.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C56B3E] shrink-0 mt-0.5" />
                  <span>ערכת וולקאם אישית וחומרי תוכן.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C56B3E] shrink-0 mt-0.5" />
                  <span>אירוח נעים, כיבוד קל ומפנק.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C56B3E] shrink-0 mt-0.5" />
                  <span>קבוצת וואטסאפ ייעודית לליווי ולקשר בין המפגשים.</span>
                </li>
              </ul>
            </div>

            {/* Section 10: Registration & Payment CTA */}
            <div className="pt-6 border-t border-slate-200 text-center space-y-4">
              <div className="space-y-2 max-w-xl mx-auto">
                <h3 className="text-2xl sm:text-3xl font-black text-[#083344]">
                  מצטרפת אלינו?
                </h3>
                <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed">
                  ממלאים את טופס ההרשמה, מאשרים את התקנון ומשלימים תשלום בפייבוקס.
                </p>
                <p className="text-sm sm:text-base font-black text-[#C56B3E]">
                  המקום בסדנה משוריין לאחר השלמת התשלום.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={handleOpenRegistrationForm}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-4 rounded-2xl bg-[#C56B3E] hover:bg-[#B25A2E] text-white font-black text-base sm:text-lg shadow-lg hover:shadow-xl transition-all cursor-pointer"
                >
                  <span>להרשמה, אישור תקנון ותשלום בפייבוקס</span>
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 9. REGISTRATION FORM (ONLY SHOWN AFTER CLICKING REGISTRATION BUTTON) */}
      {isFormOpen && (
        <section id="soul-interest" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#0E7490] via-[#0891B2] to-[#0E7490] text-white relative scroll-mt-20 animate-in fade-in duration-300">
          <div className="max-w-3xl mx-auto relative z-10 text-right">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                טופס הרשמה | בין לבין - אימון לנשמה
              </h2>
            </div>

            <SoulRegistrationForm
              whatsappUrl={whatsappUrl}
              payboxUrl={PAYBOX_URL}
              onOpenTerms={() => setActiveLegalModal('terms')}
            />

            {/* Direct WhatsApp Prompt */}
            <div className="mt-8 text-center space-y-2 text-white">
              <p className="text-sm font-medium">מעדיפה לשוחח ישירות בוואטסאפ?</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-[#0E7490] hover:bg-slate-100 rounded-full font-bold text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>שיחה עם דלית ואלסי בוואטסאפ</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 10. FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 text-center text-xs sm:text-sm space-y-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3 text-right">
            <div className="w-11 h-11 rounded-full bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="/logos/brand-main.webp"
                alt="לוגו בין לבין"
                className="w-full h-full object-contain rounded-full"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.src.endsWith('/logos/brand-main.png')) {
                    target.src = '/logos/brand-main.png';
                  }
                }}
              />
            </div>
            <div>
              <div className="text-lg font-black text-white">
                אמצע החיים ✦ אימון לנשמה
              </div>
              <div className="text-xs text-slate-400">
                בשיתוף הסטודיו של רעות &amp; &quot;בין לבין | מרחבים לנשים&quot;
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 size={14} />
              <span>שתפי חברה</span>
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
              <span>וואטסאפ</span>
            </a>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 text-xs">
          <button
            type="button"
            onClick={() => setActiveLegalModal('terms')}
            className="underline hover:text-white transition-colors cursor-pointer"
          >
            תקנון התוכנית ותנאי הרשמה
          </button>
          <span>•</span>
          <button
            type="button"
            onClick={() => setActiveLegalModal('privacy')}
            className="underline hover:text-white transition-colors cursor-pointer"
          >
            מדיניות פרטיות
          </button>
        </div>

        <p>© {new Date().getFullYear()} "בין לבין | מרחבים לנשים" & מכון הכושר של רעות. כל הזכויות שמורות.</p>
        <p className="text-slate-500 text-xs">
          דף נחיתה ייעודי לשיתוף פעולה. הסדנה מיועדת לנשים בגילאי <span dir="ltr">40-60</span>.
        </p>
      </footer>

      <LegalModals
        activeModal={activeLegalModal}
        closeModal={() => setActiveLegalModal(null)}
        variant="soul"
      />
    </div>
  );
};

export default SoulTrainingPage;
