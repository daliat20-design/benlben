import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  Menu,
  X,
  Quote,
  Star,
  ChevronLeft,
  ChevronRight,
  Check,
  Building2,
  User,
  Share2,
  Users,
  Flower2,
  Send,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BrandGallerySlider } from '../components/BrandGallerySlider';
import { saveInquiry } from '../utils/inquiryStorage';

const AUTHENTIC_BUTTERFLY_URL = '/butterfly-transparent.png';

const FlyingButterfly: React.FC<{
  className?: string;
  size?: number;
  flip?: boolean;
}> = ({ className = '', size = 56, flip = false }) => (
  <img
    src={AUTHENTIC_BUTTERFLY_URL}
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    loading="lazy"
    style={{ width: size, height: 'auto' }}
    className={`pointer-events-none select-none object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.22)] ${
      flip ? '-scale-x-100' : ''
    } ${className}`}
  />
);

const SoftWaveDivider: React.FC<{
  fill: string;
  bg?: string;
  flipY?: boolean;
}> = ({ fill, bg = 'transparent', flipY = false }) => (
  <div
    aria-hidden="true"
    style={{ backgroundColor: bg }}
    className={`w-full overflow-hidden leading-none pointer-events-none select-none -mt-px ${
      flipY ? 'rotate-180' : ''
    }`}
  >
    <svg
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className="block w-full h-9 sm:h-14"
    >
      <path
        d="M0,26 C260,72 560,0 880,34 C1120,58 1300,24 1440,12 L1440,72 L0,72 Z"
        fill={fill}
      />
    </svg>
  </div>
);

const MAIN_BRAND_LOGO_URL = '/logos/brand-main.webp';
const MAIN_BRAND_LOGO_FALLBACK = '/logos/brand-main.png';

const JOINT_FOUNDERS_PHOTO_URL =
  'https://i.postimg.cc/6pQ7z7yD/Whats-App-Image-2026-12-02-at-23-39-02.jpg';

export const FLOWTRIPS_LOGO_URL =
  "https://i.postimg.cc/D0CqwDT0/ms'-nsy-bsqy'h-tht-flow-Trip.png";

/**
 * Local embedded intro video of "מה נפתח?".
 */
const WHATS_OPENING_VIDEO_URL =
  '/assets/aistudio/WhatsApp_Video_2026-12-23_at_15.26.27_e8b58a2c.mp4';
const WHATS_OPENING_BOARD_PHOTO_URL =
  'https://i.postimg.cc/HkJgy5wW/Whats-App-Image-2026-12-17-at-21-02-26.jpg';

interface DirectProgramLink {
  label: string;
  to: string;
}

interface WebsiteProduct {
  id: string;
  name: string;
  nameNode?: React.ReactNode;
  tabSubtitle: string;
  subtitle?: string;
  tabInactiveStyle: string;
  tabActiveStyle: string;
  hook?: string;
  bodyParagraphs: string[];
  directLinks?: DirectProgramLink[];
  actionButtonText: string;
  actionButtonNode?: React.ReactNode;
  link?: string;
  scrollToContactOrg?: boolean;
  logoUrl?: string;
  logoFallback?: string;
  accentColor: string;
  borderStyle: string;
  buttonStyle: string;
  cardBg: string;
  hideWhatsappButton?: boolean;
  isLightCard?: boolean;
}

// 5 תוכניות לנשים פרטיות (ללא מספרי מפגשים, תאריכים, מחירים או מבצעים)
export const WOMEN_PROGRAMS: WebsiteProduct[] = [
  {
    id: 'midlife',
    name: 'אמצע החיים',
    tabSubtitle: 'סדנת הדגל | נשים 45-60',
    subtitle: 'סדנת הדגל | נשים 45-60',
    tabInactiveStyle:
      'bg-[#FDF1E8] text-[#9A4720] border-2 border-[#9E2B25]/45 hover:bg-[#F9DFCE] shadow-xs',
    tabActiveStyle:
      'bg-[#C56B3E] text-[#FFFDF9] border-2 border-[#8F3F1A] shadow-md ring-2 ring-offset-2 ring-[#C56B3E]',
    hook: 'את נכנסת לחדר ולא זוכרת למה. מתעוררת בשלוש בלילה עם רשימת משימות. רגע, מתי כל זה התחיל?',
    bodyParagraphs: [
      'סדרת מפגשים שעושה סדר בשינויים של אמצע החיים, מחברת בין ידע מקצועי לכלים מעשיים ונוגעת בגוף, בזוגיות, במשפחה ובקריירה.',
    ],
    actionButtonText: 'להכיר את אמצע החיים',
    logoUrl: '/logos/midlife.webp',
    logoFallback: '/logos/midlife.png',
    link: '/midlife-workshop?from=programs',
    accentColor: '#C56B3E',
    borderStyle:
      'border-2 border-[#9E2B25] shadow-[0_18px_45px_rgba(158,43,37,0.24)]',
    buttonStyle:
      'bg-[#FAF3E8] hover:bg-white text-[#8E3F19]',
    cardBg: 'bg-gradient-to-br from-[#C56B3E] via-[#B85E33] to-[#9E4B23]',
  },
  {
    id: 'ahead-of-you',
    name: 'עוד לפנייך',
    tabSubtitle: 'נשים 60+',
    subtitle: 'נשים 60+',
    tabInactiveStyle:
      'bg-[#FBEBF0] text-[#8E2849] border-2 border-[#B23A5F]/50 hover:bg-[#F7D6E1] shadow-xs',
    tabActiveStyle:
      'bg-[#B23A5F] text-[#FFFDF9] border-2 border-[#7E1F3E] shadow-md ring-2 ring-offset-2 ring-[#B23A5F]',
    hook: 'כבר עשית כל כך הרבה בחיים. אבל מתי בפעם האחרונה עשית משהו בפעם הראשונה?',
    bodyParagraphs: [
      'סדרת מפגשים המשלבת ידע מקצועי, התנסויות וכלים לחיי היום־יום, בקבוצה קבועה שיש בה מקום לשיחות מעניינות ולחברויות חדשות.',
    ],
    actionButtonText: 'לגלות מה עוד לפנייך',
    logoUrl: '/logos/ahead-of-you.webp',
    logoFallback: '/logos/ahead-of-you.png',
    link: '/p/ahead-of-you?from=programs',
    accentColor: '#B23A5F',
    borderStyle:
      'border-2 border-[#B23A5F] shadow-[0_18px_45px_rgba(178,58,95,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#862344]',
    cardBg: 'bg-gradient-to-br from-[#B23A5F] via-[#A23154] to-[#872444]',
  },
  {
    id: 'movement-180',
    name: 'עד 180°',
    tabSubtitle: 'סדנת שינוי חווייתית',
    subtitle: 'סדנת שינוי חווייתית',
    tabInactiveStyle:
      'bg-[#E6F4F6] text-[#09535C] border-2 border-[#0D6E7A]/50 hover:bg-[#D1EAEE] shadow-xs',
    tabActiveStyle:
      'bg-[#0D6E7A] text-[#FFFDF9] border-2 border-[#074750] shadow-md ring-2 ring-offset-2 ring-[#0D6E7A]',
    hook: 'כמה פעמים כבר אמרת לעצמך "יום אחד אני אעשה את זה"? מה קרה מאז?',
    bodyParagraphs: [
      'סדרת מפגשים מעשיים שבה נברר מה את באמת רוצה, מה משאיר אותך במקום ואיך להפוך את הרצון לצעדים ממשיים.',
    ],
    actionButtonText: 'מרעיון לתנועה',
    logoUrl: '/logos/up-to-180.webp',
    logoFallback: '/logos/up-to-180.png',
    link: '/p/up-to-180?from=programs',
    accentColor: '#0D6E7A',
    borderStyle:
      'border-2 border-[#0D6E7A] shadow-[0_18px_45px_rgba(13,110,122,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#084D56]',
    cardBg: 'bg-gradient-to-br from-[#0D6E7A] via-[#0B616C] to-[#084D56]',
  },
  {
    id: 'ma-niftach',
    name: 'מה נפתח?',
    tabSubtitle: 'משחק קבוצתי מקורי',
    subtitle: 'משחק קבוצתי מקורי',
    tabInactiveStyle:
      'bg-[#EDF2FA] text-[#2B4A80] border-2 border-[#5F77AA]/50 hover:bg-[#DCE6F5] shadow-xs',
    tabActiveStyle:
      'bg-[#4B6CA6] text-[#FFFDF9] border-2 border-[#324D7D] shadow-md ring-2 ring-offset-2 ring-[#4B6CA6]',
    hook: 'מה קורה כשקובייה, קלפים וכמה נשים נפגשים סביב שולחן אחד?',
    bodyParagraphs: [
      'משחק של שיחות, שיתופים, צחוק וגילויים קטנים. אף פעם לא באמת יודעים לאן השיחה תתפתח.',
    ],
    actionButtonText: 'בואי לגלות מה נפתח',
    logoUrl: '/logos/brand-main.webp',
    logoFallback: '/logos/brand-main.png',
    link: '/p/ma-niftach?from=programs',
    accentColor: '#4B6CA6',
    borderStyle:
      'border-2 border-[#5F77AA] shadow-[0_18px_45px_rgba(75,108,166,0.22)]',
    buttonStyle: 'bg-[#4B6CA6] hover:bg-[#3A578B] text-[#FFFDF9]',
    cardBg: 'bg-gradient-to-br from-[#F4E7DA] via-[#EEDCD0] to-[#DFE5E8]',
    isLightCard: true,
  },
  {
    id: 'flowtrips',
    name: 'FlowTrips',
    nameNode: (
      <span dir="ltr" className="inline-block font-black">
        FlowTrips
      </span>
    ),
    tabSubtitle: 'חוויות דרך וריטריטים',
    subtitle: 'חוויות דרך וריטריטים',
    tabInactiveStyle:
      'bg-[#EBF6F0] text-[#265E40] border-2 border-[#48996B]/55 hover:bg-[#D7ECE0] shadow-xs',
    tabActiveStyle:
      'bg-[#387F58] text-[#FFFDF9] border-2 border-[#23563A] shadow-md ring-2 ring-offset-2 ring-[#387F58]',
    hook: 'חוויה שבונה את הדרך שלך',
    bodyParagraphs: [
      'חוויות דרך בתנועה וריטריטים המאפשרים לעצור ולהעמיק, בחיבור בין טבע, תוכן, אנשים, טעמים וזמן לעצמך.',
    ],
    actionButtonText: 'לגלות את חוויות הדרך שלנו',
    logoUrl: FLOWTRIPS_LOGO_URL,
    link: '/p/flowtrips?from=programs',
    accentColor: '#387F58',
    borderStyle:
      'border-2 border-[#387F58] shadow-[0_18px_45px_rgba(56,127,88,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#1F5437]',
    cardBg: 'bg-gradient-to-br from-[#408B62] via-[#357A54] to-[#276041]',
  },
];

// 5 כרטיסים לקהילות ולארגונים
export const ORG_PROGRAMS: WebsiteProduct[] = [
  {
    id: 'programs-for-you',
    name: 'התוכניות שלנו אצלכם',
    tabSubtitle: 'התאמה לקהילה וארגון',
    tabInactiveStyle:
      'bg-[#EAF0FA] text-[#193B70] border-2 border-[#204C8E]/50 hover:bg-[#D6E2F5] shadow-xs',
    tabActiveStyle:
      'bg-[#204C8E] text-[#FFFDF9] border-2 border-[#133262] shadow-md ring-2 ring-offset-2 ring-[#204C8E]',
    bodyParagraphs: [
      'מגוון התוכניות שלנו בהתאמת התכנים, מספר המפגשים ומבנה הפעילות לקהילה או לארגון שלכם.',
    ],
    directLinks: [
      { label: 'אמצע החיים', to: '/midlife-workshop?from=programs' },
      { label: 'עוד לפנייך', to: '/p/ahead-of-you?from=programs' },
      { label: 'עד 180°', to: '/p/up-to-180?from=programs' },
      { label: 'FlowTrips וריטריטים', to: '/p/flowtrips?from=programs' },
    ],
    actionButtonText: 'בואו נדבר',
    scrollToContactOrg: true,
    accentColor: '#204C8E',
    borderStyle:
      'border-2 border-[#204C8E] shadow-[0_18px_45px_rgba(32,76,142,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#153566]',
    cardBg: 'bg-gradient-to-br from-[#204C8E] via-[#1B427D] to-[#153566]',
  },
  {
    id: 'ma-niftach-org',
    name: 'מה נפתח?',
    tabSubtitle: 'ערב משחק קבוצתי',
    tabInactiveStyle:
      'bg-[#EDF2FA] text-[#2B4A80] border-2 border-[#5F77AA]/50 hover:bg-[#DCE6F5] shadow-xs',
    tabActiveStyle:
      'bg-[#4B6CA6] text-[#FFFDF9] border-2 border-[#324D7D] shadow-md ring-2 ring-offset-2 ring-[#4B6CA6]',
    hook: 'רוצים להכיר אותנו לפני שבוחרים תוכנית?',
    bodyParagraphs: [
      'ערב חווייתי סביב משחק מקורי שפיתחנו. פעילות קבוצתית בפני עצמה והזדמנות להכיר את אופי המרחבים שלנו.',
    ],
    actionButtonText: 'להכיר את מה נפתח?',
    logoUrl: '/logos/brand-main.webp',
    logoFallback: '/logos/brand-main.png',
    link: '/p/ma-niftach?from=programs',
    accentColor: '#4B6CA6',
    borderStyle:
      'border-2 border-[#5F77AA] shadow-[0_18px_45px_rgba(75,108,166,0.22)]',
    buttonStyle: 'bg-[#4B6CA6] hover:bg-[#3A578B] text-[#FFFDF9]',
    cardBg: 'bg-gradient-to-br from-[#F4E7DA] via-[#EEDCD0] to-[#DFE5E8]',
    isLightCard: true,
  },
  {
    id: 'highlights',
    name: 'היילייטס',
    tabSubtitle: 'נשים בעולם העבודה',
    subtitle: 'נשים בעולם העבודה',
    tabInactiveStyle:
      'bg-[#EAF0FA] text-[#193B70] border-2 border-[#204C8E]/50 hover:bg-[#D6E2F5] shadow-xs',
    tabActiveStyle:
      'bg-[#204C8E] text-[#FFFDF9] border-2 border-[#133262] shadow-md ring-2 ring-offset-2 ring-[#204C8E]',
    bodyParagraphs: [
      'תוכניות המשלבות רווחה אישית, התפתחות מקצועית, נוכחות והשפעה, בהתאם לאג\'נדה ולמטרות הארגון.',
    ],
    actionButtonText: 'להכיר את היילייטס',
    logoUrl: '/logos/highlights.webp',
    logoFallback: '/logos/highlights.png',
    link: '/p/highlights?from=programs',
    accentColor: '#204C8E',
    borderStyle:
      'border-2 border-[#204C8E] shadow-[0_18px_45px_rgba(32,76,142,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#153566]',
    cardBg: 'bg-gradient-to-br from-[#204C8E] via-[#1B427D] to-[#153566]',
  },
  {
    id: 'the-tent',
    name: 'האוהל',
    tabSubtitle: 'מנהיגות בקהילות',
    subtitle: 'מנהיגות בקהילות',
    tabInactiveStyle:
      'bg-[#F9EFE5] text-[#7D4514] border-2 border-[#A8672A]/50 hover:bg-[#F2DFCB] shadow-xs',
    tabActiveStyle:
      'bg-[#9B5C21] text-[#FFFDF9] border-2 border-[#6D3D11] shadow-md ring-2 ring-offset-2 ring-[#9B5C21]',
    bodyParagraphs: [
      'תוכנית המחברת בין החוזקות האישיות של נשים לבין יוזמה, מנהיגות ועשייה משותפת בקהילה.',
    ],
    actionButtonText: 'להכיר את האוהל',
    logoUrl: '/logos/the-tent.webp',
    logoFallback: '/logos/the-tent.png',
    link: '/p/the-tent?from=programs',
    accentColor: '#9B5C21',
    borderStyle:
      'border-2 border-[#9B5C21] shadow-[0_18px_45px_rgba(155,92,33,0.28)]',
    buttonStyle: 'bg-[#FAF3E8] hover:bg-white text-[#6D3B10]',
    cardBg: 'bg-gradient-to-br from-[#A66527] via-[#93561E] to-[#7A4414]',
  },
  {
    id: 'custom-space',
    name: 'מרחב בהתאמה אישית',
    tabSubtitle: 'פיתוח פעילות ייחודית',
    tabInactiveStyle:
      'bg-[#FDF1E8] text-[#9A4720] border-2 border-[#9E2B25]/45 hover:bg-[#F9DFCE] shadow-xs',
    tabActiveStyle:
      'bg-[#C56B3E] text-[#FFFDF9] border-2 border-[#8F3F1A] shadow-md ring-2 ring-offset-2 ring-[#C56B3E]',
    bodyParagraphs: [
      'יש לכם קהל, רעיון או נושא שתרצו לקדם? נפתח יחד פעילות מתאימה, ממפגש אחד ועד סדרת מפגשים או יום חווייתי.',
    ],
    actionButtonText: 'בואו נדבר',
    scrollToContactOrg: true,
    accentColor: '#C56B3E',
    borderStyle:
      'border-2 border-[#9E2B25] shadow-[0_18px_45px_rgba(158,43,37,0.24)]',
    buttonStyle:
      'bg-[#FAF3E8] hover:bg-white text-[#8E3F19]',
    cardBg: 'bg-gradient-to-br from-[#C56B3E] via-[#B85E33] to-[#9E4B23]',
    hideWhatsappButton: true,
  },
];

export const WEBSITE_PRODUCTS: WebsiteProduct[] = [
  ...WOMEN_PROGRAMS,
  ...ORG_PROGRAMS,
];

interface WebsiteTestimonial {
  id: string;
  quote: string;
  author: string;
  program: string;
  programColor: string;
}

const WEBSITE_TESTIMONIALS: WebsiteTestimonial[] = [
  {
    id: '1',
    quote:
      'לקחתי איתי את האהבה, מאור הפנים, החברויות החדשות, התכנים והידע, ובעיקר את הרצון להמשיך ולממש את היכולות שלי וליהנות מהדרך.',
    author: "ענבל ס'",
    program: 'סדנת אמצע החיים',
    programColor: 'bg-[#C56B3E]/10 text-[#C56B3E] border-[#C56B3E]/30',
  },
  {
    id: '2',
    quote:
      'סדנה מושקעת, חווייתית ומוצלחת שהשאירה טעם של עוד. חברותא מעולה וצוות מדהים שפותח את הלב ונותן מקום אמיתי לכל אחת.',
    author: 'איילת',
    program: 'סדנת הדגל',
    programColor: 'bg-[#2D5043]/10 text-[#2D5043] border-[#2D5043]/30',
  },
  {
    id: '3',
    quote:
      'הסדנה הייתה מעשירה, מעניינת, מחברת ומלאת ידע. המרצות היו מרתקות ומחוברות לגיל ולמצב, והמנחות פשוט מקסימות ומעוררות השראה.',
    author: 'לימור',
    program: 'סדנת אמצע החיים',
    programColor: 'bg-[#204C8E]/10 text-[#204C8E] border-[#204C8E]/30',
  },
  {
    id: '4',
    quote:
      'למדתי שאני לא לבד בתהליך הזה. פגשתי נשים מקסימות וחמות, חיכיתי בכל פעם מחדש למפגש הבא. קיבלתי עוגנים ומשמעות עמוקה.',
    author: "ענת י'",
    program: 'עוֹד לְפָנַיִךְ (60+)',
    programColor: 'bg-[#b23a5f]/10 text-[#b23a5f] border-[#b23a5f]/30',
  },
  {
    id: '5',
    quote:
      'המרחב שדלית ואלסי יצרו אפשר לי לנשום באמת, לשחרר את העומס של היומיום ולחזור לעצמי עם אנרגיות חדשות, שקט פנימי וחיבור עמוק.',
    author: "שרון ק'",
    program: 'FLOWTRIPS וריטריטים',
    programColor: 'bg-amber-600/10 text-amber-700 border-amber-600/30',
  },
  {
    id: '6',
    quote:
      'ההשקעה הורגשה בכל התחומים: המיקום הנעים, הכיבוד המפנק, הנושאים הכי רלוונטיים וההרצאות המצוינות. מקום בטוח, מקצועי ומאפשר.',
    author: 'אנונימית',
    program: 'סדנת אמצע החיים',
    programColor: 'bg-[#C56B3E]/10 text-[#C56B3E] border-[#C56B3E]/30',
  },
  {
    id: '7',
    quote:
      'התוכנית פתחה בי משהו. למדתי לסמוך, להרגיש את העוצמה הנשית, לקבל החלטות מדויקות ולחזק את הביטחון האישי והתעסוקתי שלי.',
    author: "אלונה ש'",
    program: 'עד 180° - מרעיון לתנועה',
    programColor: 'bg-[#204C8E]/10 text-[#204C8E] border-[#204C8E]/30',
  },
  {
    id: '8',
    quote:
      'תודה על האווירה המאפשרת, הנתינה האינסופית, המחשבה על כל פרט קטן, החיוך, החיבוק והתכנים המרתקים שמלווים אותי מאז בכל יום.',
    author: "ליטל א'",
    program: 'מרחבי בין לבין',
    programColor: 'bg-[#2D5043]/10 text-[#2D5043] border-[#2D5043]/30',
  },
];

const PRIVATE_PROGRAM_OPTIONS = [
  'אמצע החיים',
  'עוד לפנייך',
  'עד 180°',
  'מה נפתח?',
  'FlowTrips וריטריטים',
  'עדיין לא החלטתי',
];

const ORG_PROGRAM_OPTIONS = [
  'הזמנת אמצע החיים',
  'הזמנת עוד לפנייך',
  'הזמנת עד 180°',
  'FlowTrips וריטריטים',
  'מה נפתח?',
  'היילייטס',
  'האוהל',
  'מרחב בהתאמה אישית',
  'נשמח להתייעץ',
];

export const MainWebsite: React.FC = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const [activeWomenProductIdx, setActiveWomenProductIdx] = useState(0);
  const [activeOrgProductIdx, setActiveOrgProductIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const [activeCatalog, setActiveCatalog] = useState<'private' | 'organization'>(
    'private'
  );
  const [audienceType, setAudienceType] = useState<'private' | 'organization'>(
    'private'
  );

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [privateProgram, setPrivateProgram] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgRole, setOrgRole] = useState('');
  const [orgInterest, setOrgInterest] = useState('');

  const [isWaPickerOpen, setIsWaPickerOpen] = useState(false);
  const [waTargetContact, setWaTargetContact] = useState<
    'any' | 'dalit' | 'elsie'
  >('any');
  const [waSelectedProgram, setWaSelectedProgram] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSharedCopied, setIsSharedCopied] = useState(false);

  const location = useLocation();

  useEffect(() => {
    document.title = 'בין לבין | מרחבים לנשים - אתר הבית';
  }, []);

  // גלילה חלקה אוטומטית ובחירה מראש של לשונית/תוכנית מתוך פרמטרים בקישור
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const section = params.get('section');
    const audience = params.get('audience');
    const program = params.get('program');

    if (audience === 'organization') {
      setActiveCatalog('organization');
      setAudienceType('organization');
      if (program && ORG_PROGRAM_OPTIONS.includes(program)) {
        setOrgInterest(program);
      }
    } else if (audience === 'private') {
      setActiveCatalog('private');
      setAudienceType('private');
      if (program && PRIVATE_PROGRAM_OPTIONS.includes(program)) {
        setPrivateProgram(program);
      }
    }

    if (section === 'contact' || window.location.hash.includes('section=contact')) {
      setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (section === 'organizations') {
      setActiveCatalog('organization');
      setAudienceType('organization');
      setTimeout(() => {
        document
          .getElementById('organizations')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (
      section === 'programs' ||
      window.location.hash.includes('programs')
    ) {
      setActiveCatalog('private');
      setAudienceType('private');
      setTimeout(() => {
        document
          .getElementById('programs')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else if (
      section === 'testimonials' ||
      window.location.hash.includes('testimonials')
    ) {
      setTimeout(() => {
        document
          .getElementById('testimonials')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [location.search]);

  // מחוות החלקה לגלריית תוכניות נשים
  const womenTouchStartX = useRef<number | null>(null);
  const womenTouchEndX = useRef<number | null>(null);

  const handleWomenTouchStart = (e: React.TouchEvent) => {
    womenTouchEndX.current = null;
    womenTouchStartX.current = e.targetTouches[0].clientX;
  };
  const handleWomenTouchMove = (e: React.TouchEvent) => {
    womenTouchEndX.current = e.targetTouches[0].clientX;
  };
  const handleWomenTouchEnd = () => {
    if (womenTouchStartX.current === null || womenTouchEndX.current === null)
      return;
    const distance = womenTouchStartX.current - womenTouchEndX.current;
    if (distance > 40) {
      setActiveWomenProductIdx((prev) =>
        prev === WOMEN_PROGRAMS.length - 1 ? 0 : prev + 1
      );
    } else if (distance < -40) {
      setActiveWomenProductIdx((prev) =>
        prev === 0 ? WOMEN_PROGRAMS.length - 1 : prev - 1
      );
    }
  };

  // מחוות החלקה לגלריית קהילות וארגונים
  const orgTouchStartX = useRef<number | null>(null);
  const orgTouchEndX = useRef<number | null>(null);

  const handleOrgTouchStart = (e: React.TouchEvent) => {
    orgTouchEndX.current = null;
    orgTouchStartX.current = e.targetTouches[0].clientX;
  };
  const handleOrgTouchMove = (e: React.TouchEvent) => {
    orgTouchEndX.current = e.targetTouches[0].clientX;
  };
  const handleOrgTouchEnd = () => {
    if (orgTouchStartX.current === null || orgTouchEndX.current === null)
      return;
    const distance = orgTouchStartX.current - orgTouchEndX.current;
    if (distance > 40) {
      setActiveOrgProductIdx((prev) =>
        prev === ORG_PROGRAMS.length - 1 ? 0 : prev + 1
      );
    } else if (distance < -40) {
      setActiveOrgProductIdx((prev) =>
        prev === 0 ? ORG_PROGRAMS.length - 1 : prev - 1
      );
    }
  };

  // מחוות החלקה לגלריית המלצות
  const testTouchStartX = useRef<number | null>(null);
  const testTouchEndX = useRef<number | null>(null);

  const handleTestTouchStart = (e: React.TouchEvent) => {
    testTouchEndX.current = null;
    testTouchStartX.current = e.targetTouches[0].clientX;
  };
  const handleTestTouchMove = (e: React.TouchEvent) => {
    testTouchEndX.current = e.targetTouches[0].clientX;
  };
  const handleTestTouchEnd = () => {
    if (testTouchStartX.current === null || testTouchEndX.current === null)
      return;
    const distance = testTouchStartX.current - testTouchEndX.current;
    if (distance > 40) {
      setActiveTestimonialIdx((prev) =>
        prev === WEBSITE_TESTIMONIALS.length - 1 ? 0 : prev + 1
      );
    } else if (distance < -40) {
      setActiveTestimonialIdx((prev) =>
        prev === 0 ? WEBSITE_TESTIMONIALS.length - 1 : prev - 1
      );
    }
  };

  const scrollToSection = (id: string) => {
    setIsNavOpen(false);
    if (id === 'programs') {
      setActiveCatalog('private');
      setAudienceType('private');
      setTimeout(() => {
        document
          .getElementById('programs')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    if (id === 'organizations') {
      setActiveCatalog('organization');
      setAudienceType('organization');
      setTimeout(() => {
        document
          .getElementById('organizations')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToOrgContact = (preselect?: string) => {
    setIsNavOpen(false);
    setAudienceType('organization');
    setErrorMessage(null);
    if (preselect && ORG_PROGRAM_OPTIONS.includes(preselect)) {
      setOrgInterest(preselect);
    }
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShareSite = async () => {
    const shareTitle = 'בין לבין | מרחבים לנשים';
    const shareText =
      'בין לבין - מרחבים לנשים: סדנאות, תוכניות עומק, משחקים קבוצתיים, חוויות דרך וריטריטים.';
    const shareUrl =
      window.location.origin +
      (window.location.pathname === '/' ? '' : window.location.pathname);

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // המשתמש ביטל או שהשיתוף לא נתמך
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setIsSharedCopied(true);
      setTimeout(() => setIsSharedCopied(false), 3000);
    } catch {
      const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareTitle}\n${shareText}\n${shareUrl}`)}`;
      window.open(waUrl, '_blank');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage('נא להזין שם מלא');
      return;
    }

    if (audienceType === 'organization' && !orgName.trim()) {
      setErrorMessage('נא להזין את שם הקהילה או הארגון');
      return;
    }

    const cleanPhone = phone.trim().replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setErrorMessage('נא להזין מספר טלפון תקין');
      return;
    }

    if (audienceType === 'private' && !privateProgram) {
      setErrorMessage('נא לבחור קודם באיזו תוכנית את מתעניינת');
      return;
    }

    if (audienceType === 'organization' && !orgInterest) {
      setErrorMessage('נא לבחור קודם מה מעניין אתכן בארגון או בקהילה');
      return;
    }

    setIsSubmitting(true);

    try {
      const chosenProgram =
        audienceType === 'private' ? privateProgram : orgInterest;
      await saveInquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        programs: [chosenProgram],
        notes: notes.trim(),
        audienceType,
        organizationName:
          audienceType === 'organization' ? orgName.trim() : undefined,
        role: audienceType === 'organization' ? orgRole.trim() : undefined,
        source:
          audienceType === 'organization'
            ? 'אתר הבית - פנייה מקהילה/ארגון'
            : 'אתר הבית - פנייה פרטית',
        submittedAt: new Date().toISOString(),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Error saving inquiry:', err);
      setErrorMessage('אירעה שגיאה קלה בשליחה. נשמח לשוחח איתך בוואטסאפ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openWaPicker = (
    contact: 'any' | 'dalit' | 'elsie' = 'any',
    preselectedProgram?: string
  ) => {
    setWaTargetContact(contact);
    setWaSelectedProgram(preselectedProgram || '');
    setIsWaPickerOpen(true);
  };

  const buildHomeWaUrl = (recipient: 'dalit' | 'elsie', programLabel: string) => {
    const phoneNum = recipient === 'dalit' ? '972508353731' : '972547458668';
    const greeting = recipient === 'dalit' ? 'היי דלית' : 'היי אלסי';
    const msg = `${greeting}, הגעתי דרך אתר הבית של בין לבין, אני מתעניינת ב"${programLabel}" ואשמח לשמוע פרטים נוספים.`;
    return `https://wa.me/${phoneNum}?text=${encodeURIComponent(msg)}`;
  };

  const navItems = [
    { id: 'programs', label: 'המרחבים שלנו' },
    { id: 'organizations', label: 'קהילות וארגונים' },
    { id: 'team', label: 'נעים להכיר' },
    { id: 'gallery', label: 'רגעים בתמונות' },
    { id: 'testimonials', label: 'המלצות' },
    { id: 'contact', label: 'יצירת קשר' },
  ];

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#1F3A2F] font-sans overflow-x-hidden selection:bg-[#D98C45]/25 selection:text-[#1F3A2F]"
      dir="rtl"
    >
      {/* 1. תפריט ניווט עליון */}
      <header className="sticky top-0 z-50 bg-[#FAF3E8]/95 backdrop-blur-md border-b border-[#E6D7C1] shadow-xs">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-2.5 hover:opacity-95 transition-opacity group shrink-0"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-full border-2 border-[#D98C45]/60 shadow-xs flex items-center justify-center overflow-hidden bg-[#FFFDF8] p-1 group-hover:scale-105 transition-transform">
              <img
                src={MAIN_BRAND_LOGO_URL}
                alt="לוגו בין לבין"
                className="w-full h-full object-contain rounded-full"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== MAIN_BRAND_LOGO_FALLBACK) {
                    target.src = MAIN_BRAND_LOGO_FALLBACK;
                  }
                }}
              />
            </div>
            <div className="flex flex-col text-right">
              <span className="font-display text-xl sm:text-[26px] font-semibold text-[#1F3A2F] tracking-tight leading-none">
                בין לבין
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-[#9E2B25] tracking-normal mt-0.5">
                מרחבים לנשים
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-[15px] font-bold text-[#264236]">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-[#C56B3E] transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleShareSite}
              className="inline-flex items-center gap-1.5 text-sm font-bold bg-[#F3E4CE] hover:bg-[#C56B3E] text-[#9A4720] hover:text-white border border-[#D98C45]/50 py-1.5 px-2.5 sm:py-2 sm:px-3.5 rounded-full transition-all cursor-pointer"
              title="שיתוף אתר הבית"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isSharedCopied ? 'הקישור הועתק!' : 'שיתוף האתר'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => openWaPicker('any')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#1F3A2F] hover:bg-[#25D366] text-[#FAF3E8] hover:text-white border border-[#1F3A2F] py-1.5 px-2.5 sm:py-2 sm:px-3.5 rounded-full transition-all cursor-pointer whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
              <span className="hidden sm:inline">שיחה בוואטסאפ</span>
              <span className="sm:hidden">וואטסאפ</span>
            </button>

            <button
              type="button"
              onClick={() => setIsNavOpen(!isNavOpen)}
              className="lg:hidden p-1.5 sm:p-2 rounded-full border border-[#D9C7AE] text-[#1F3A2F] hover:text-[#C56B3E] hover:bg-[#F3E6D3] transition-colors cursor-pointer"
              aria-label="תפריט"
            >
              {isNavOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* תפריט נייד נפתח */}
        {isNavOpen && (
          <div className="lg:hidden border-t border-[#E6D7C1] bg-[#FAF3E8] px-5 py-4 space-y-1 text-right shadow-xl">
            <button
              type="button"
              onClick={() => {
                setIsNavOpen(false);
                handleShareSite();
              }}
              className="flex items-center gap-2 w-full py-2.5 text-base font-bold text-[#C56B3E] border-b border-[#E6D7C1] text-right cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{isSharedCopied ? 'הקישור הועתק!' : 'שיתוף האתר'}</span>
            </button>
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`block w-full py-2.5 text-base font-bold text-right cursor-pointer ${
                  idx < navItems.length - 1
                    ? 'text-[#1F3A2F] hover:text-[#C56B3E] border-b border-[#E6D7C1]'
                    : 'text-[#1F3A2F] hover:text-[#C56B3E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 2. הפתיח הראשי — ירוק עמוק, קרם וזהב עם פרפר מרחף ומסלול נקודות */}
        <section className="relative pt-7 sm:pt-14 pb-10 sm:pb-16 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#1C362B] via-[#244437] to-[#2B5041] text-[#FAF3E6]">
          {/* הילה זהובה רכה ברקע */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(240,189,104,0.18),transparent_62%)] pointer-events-none"
          />

          {/* מסלול נקודות מקווקו של מעוף הפרפר */}
          <svg
            aria-hidden="true"
            viewBox="0 0 900 320"
            fill="none"
            className="absolute top-6 left-1/2 -translate-x-1/2 w-[920px] max-w-none h-auto opacity-45 pointer-events-none select-none"
          >
            <path
              d="M780,55 C690,15 620,125 530,90 C440,55 370,190 250,150 C165,120 110,205 60,255"
              stroke="#F0BD68"
              strokeWidth="2.2"
              strokeDasharray="4 9"
              strokeLinecap="round"
            />
          </svg>

          {/* הפרפר המקורי שלנו במעוף רך */}
          <FlyingButterfly
            size={84}
            className="absolute top-3 right-2 sm:top-10 sm:right-12 md:right-20 animate-butterfly-glide w-11 sm:w-20 md:w-24 opacity-95"
          />
          <FlyingButterfly
            size={64}
            flip
            className="absolute bottom-4 left-2 sm:bottom-12 sm:left-14 md:left-24 animate-butterfly-glide-alt w-9 sm:w-16 md:w-20 opacity-90"
          />

          <div className="max-w-2xl mx-auto text-center relative z-10">
            {/* שם העסק */}
            <div className="mb-4 sm:mb-6">
              <p className="font-display text-3xl sm:text-5xl font-semibold text-[#FAF3E6] tracking-tight leading-none">
                בין לבין
              </p>
              <p className="text-sm sm:text-lg font-bold text-[#F0BD68] mt-1 sm:mt-1.5 tracking-wide">
                מרחבים לנשים
              </p>
            </div>

            {/* כותרת ראשית ענקית ובולטת בשתי שורות: קרם וזהב */}
            <h1 className="font-display text-[28px] sm:text-6xl md:text-[66px] font-semibold tracking-tight leading-[1.18] sm:leading-[1.12] mb-5 sm:mb-6 text-balance">
              <span className="block text-[#FAF3E6]">לא סופרות שנים.</span>
              <span className="inline-block bg-[#FAF3E8]/95 text-[#9E2B25] px-3 sm:px-6 py-1 sm:py-1.5 rounded-2xl shadow-[0_10px_28px_rgba(0,0,0,0.22)] mt-2 sm:mt-2.5">
                משתמשות בהן לטובתנו.
              </span>
            </h1>

            {/* תוכן חם, קריא ומרווח */}
            <div className="space-y-3 sm:space-y-4 text-[15px] sm:text-lg text-[#ECE4D5] leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto">
              <p>
                סדנאות, תוכניות עומק וחוויות לנשים, סביב השאלות, השינויים והאפשרויות שמביאה איתה כל תקופת חיים.
              </p>

              <p className="font-display font-medium text-lg sm:text-2xl text-[#F0BD68] tracking-wide py-0.5">
                מפגש. תוכן. חוויה.
              </p>

              <p className="text-[#E1D8C7]">
                כל מרחב קצת אחר. בכולם יש מקום לידע מקצועי שפותח את הראש, להתנסויות מפתיעות ולשיחות עם נשים מעניינות.
              </p>
            </div>

            {/* שני כפתורי בחירה עגולים ומלאים */}
            <div className="space-y-3 sm:space-y-3.5 pt-4 sm:pt-5 border-t border-[#F0BD68]/25">
              <p className="text-sm sm:text-base font-bold text-[#F3DFBC]">
                לנשים פרטיות, לקהילות ולארגונים
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('programs')}
                  aria-pressed={activeCatalog === 'private'}
                  className={`w-full py-3.5 px-5 sm:py-4 sm:px-6 bg-[#D9843B] hover:bg-[#C56B3E] text-[#FFFDF9] font-black text-[15px] sm:text-[17px] rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    activeCatalog === 'private'
                      ? 'ring-2 ring-offset-2 ring-offset-[#264739] ring-[#F0BD68]'
                      : 'opacity-95 hover:opacity-100'
                  }`}
                >
                  אני מחפשת חוויה לעצמי
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('organizations')}
                  aria-pressed={activeCatalog === 'organization'}
                  className={`w-full py-3.5 px-5 sm:py-4 sm:px-6 bg-[#FAF3E8] hover:bg-white text-[#1F3A2F] font-black text-[15px] sm:text-[17px] rounded-full shadow-[0_10px_28px_rgba(0,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    activeCatalog === 'organization'
                      ? 'ring-2 ring-offset-2 ring-offset-[#264739] ring-[#F0BD68]'
                      : 'opacity-95 hover:opacity-100'
                  }`}
                >
                  אני מחפשת פעילות לקהילה או לארגון
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* גל רך מירוק עמוק אל סרט התנועה */}
        <SoftWaveDivider fill="#F3E6D3" bg="#2B5041" />

        {/* סרט נע אופקי עם המילים מפגש, תוכן, חוויה */}
        <div
          aria-hidden="true"
          className="bg-[#F3E6D3] border-b border-[#E3CFAF] py-2.5 sm:py-3.5 overflow-hidden marquee-wrapper"
          dir="ltr"
        >
          <div className="animate-marquee-track items-center gap-6 sm:gap-8 text-[#1F3A2F] font-display text-base sm:text-2xl font-medium tracking-wide select-none">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0 pr-8" dir="rtl">
                <span>מפגש</span>
                <span className="text-[#9E2B25] text-base">✦</span>
                <span>תוכן</span>
                <span className="text-[#B23A5F] text-base">✦</span>
                <span>חוויה</span>
                <span className="text-[#0D6E7A] text-base">✦</span>
                <span>מפגש</span>
                <span className="text-[#C56B3E] text-base">✦</span>
                <span>תוכן</span>
                <span className="text-[#387F58] text-base">✦</span>
                <span>חוויה</span>
                <span className="text-[#9E2B25] text-base">✦</span>
                <span>מפגש</span>
                <span className="text-[#B23A5F] text-base">✦</span>
                <span>תוכן</span>
                <span className="text-[#0D6E7A] text-base">✦</span>
                <span>חוויה</span>
                <span className="text-[#387F58] text-base">✦</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. גלריית התוכניות לנשים (מוצגת רק בבחירת נשים פרטיות) */}
        {activeCatalog === 'private' && (
        <section
          id="programs"
          className="py-10 sm:py-16 px-3.5 sm:px-6 bg-[#FAF3E8] relative scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-10 max-w-3xl mx-auto space-y-2.5 sm:space-y-3.5 relative">
              <div className="inline-flex items-center justify-center gap-3">
                <FlyingButterfly
                  size={44}
                  className="animate-butterfly-glide w-10 sm:w-12 shrink-0 hidden sm:block"
                />
                <h2 className="font-display text-[26px] sm:text-5xl md:text-[54px] font-semibold text-[#1F3A2F] tracking-tight leading-[1.18] sm:leading-[1.12] text-balance">
                  לכל אחת יש את הבין לבין שלה
                </h2>
              </div>
              <p className="text-[17px] sm:text-2xl font-black text-[#9E2B25]">
                מה מעסיק אותך בתקופה הזו בחיים?
              </p>
              <ul className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 sm:gap-y-2.5 text-right text-[15px] sm:text-base text-[#2D453B] font-medium pt-1">
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C56B3E] shrink-0" />
                  <span>להבין את השינויים של אמצע החיים</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B23A5F] shrink-0" />
                  <span>לגלות אפשרויות חדשות</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0D6E7A] shrink-0" />
                  <span>לקדם שינוי שכבר מזמן חשבת עליו</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#387F58] shrink-0" />
                  <span>פשוט לצאת מהשגרה ולחוות משהו אחר</span>
                </li>
              </ul>
              <p className="text-base sm:text-xl font-bold text-[#1F3A2F] pt-1">
                מוזמנת להכיר את המרחבים שיצרנו.
              </p>
            </div>

            {/* חלון גלריה מאוחד הכולל את הלשוניות בפנים וגושי צבע מלאים */}
            {(() => {
              const prod = WOMEN_PROGRAMS[activeWomenProductIdx];
              const prevIdx =
                activeWomenProductIdx === 0
                  ? WOMEN_PROGRAMS.length - 1
                  : activeWomenProductIdx - 1;
              const nextIdx =
                activeWomenProductIdx === WOMEN_PROGRAMS.length - 1
                  ? 0
                  : activeWomenProductIdx + 1;
              const productWhatsappUrl = `https://wa.me/972508353731?text=${encodeURIComponent(
                `היי דלית ואלסי, הגעתי דרך אתר הבית של בין לבין, אני מתעניינת בתוכנית "${prod.name}" ואשמח לשמוע פרטים נוספים.`
              )}`;

              return (
                <div className={`relative max-w-4xl mx-auto rounded-[1.65rem] sm:rounded-[2rem] bg-[#FFFDF8] ${prod.borderStyle} overflow-hidden transition-all duration-300`}>
                  {/* לשוניות בחירה בתוך חלון הגלריה */}
                  <div className="bg-[#FAF3E8] border-b border-[#E4D4BE] p-2.5 sm:p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5">
                      {WOMEN_PROGRAMS.map((item, idx) => {
                        const isActive = activeWomenProductIdx === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveWomenProductIdx(idx)}
                            className={`p-2 sm:py-3 sm:px-2.5 rounded-2xl text-center transition-all flex flex-col justify-center cursor-pointer ${
                              isActive ? item.tabActiveStyle : item.tabInactiveStyle
                            } ${idx === WOMEN_PROGRAMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                          >
                            <span className="text-[13px] sm:text-[15px] font-black tracking-tight leading-tight">
                              {item.nameNode || item.name}
                            </span>
                            <span
                              className={`text-[11px] sm:text-xs font-bold leading-tight mt-0.5 ${
                                isActive ? 'text-[#FFFDF9]/95' : 'opacity-90'
                              }`}
                            >
                              {item.tabSubtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* גוש צבע מלא לתוכנית הפעילה בתוך החלון */}
                  <div
                    onTouchStart={handleWomenTouchStart}
                    onTouchMove={handleWomenTouchMove}
                    onTouchEnd={handleWomenTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                    className={`${prod.cardBg} ${
                      prod.isLightCard ? 'text-[#1F3A2F]' : 'text-[#FFFDF9]'
                    } p-4 sm:p-9 text-right relative select-none`}
                  >
                    {/* סרגל מעבר בין כרטיסים */}
                    <div
                      className={`flex items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b ${
                        prod.isLightCard
                          ? 'border-[#5F77AA]/30'
                          : 'border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                        {prod.logoUrl && (
                          <div
                            className={`w-12 h-12 sm:w-18 sm:h-18 rounded-full bg-[#FFFDF9] p-1 sm:p-1.5 border-2 ${
                              prod.isLightCard
                                ? 'border-[#5F77AA]/50'
                                : 'border-[#FDE8C4]/80'
                            } shadow-md flex items-center justify-center shrink-0 overflow-hidden`}
                          >
                            <img
                              src={prod.logoUrl}
                              alt={`לוגו ${prod.name}`}
                              className="w-full h-full object-contain rounded-full"
                              onError={(e) => {
                                const target = e.currentTarget;
                                if (
                                  prod.logoFallback &&
                                  target.src !== prod.logoFallback
                                ) {
                                  target.src = prod.logoFallback;
                                }
                              }}
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3
                            className={`font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-tight ${
                              prod.isLightCard
                                ? 'text-[#1F3A2F]'
                                : 'text-[#FFFDF9]'
                            }`}
                          >
                            {prod.nameNode || prod.name}
                          </h3>
                          {prod.subtitle && (
                            <p
                              className={`text-xs sm:text-base font-bold mt-0.5 ${
                                prod.isLightCard
                                  ? 'text-[#3B5B96]'
                                  : 'text-[#FDE8C4]'
                              }`}
                            >
                              {prod.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveWomenProductIdx(prevIdx)}
                          className={`p-1.5 sm:px-3.5 sm:py-2 rounded-full border shadow-xs transition-all cursor-pointer flex items-center gap-1 text-sm font-bold ${
                            prod.isLightCard
                              ? 'bg-white/75 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/40'
                              : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/35'
                          }`}
                          title="לתוכנית הקודמת"
                          aria-label="לתוכנית הקודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span className="hidden sm:inline">הקודמת</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveWomenProductIdx(nextIdx)}
                          className={`p-1.5 sm:px-3.5 sm:py-2 rounded-full border shadow-xs transition-all cursor-pointer flex items-center gap-1 text-sm font-bold ${
                            prod.isLightCard
                              ? 'bg-white/75 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/40'
                              : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/35'
                          }`}
                          title="לתוכנית הבאה"
                          aria-label="לתוכנית הבאה"
                        >
                          <span className="hidden sm:inline">הבאה</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {prod.hook && (
                      <div
                        className={`mb-4 sm:mb-5 backdrop-blur-xs p-3.5 sm:p-5 rounded-2xl border ${
                          prod.isLightCard
                            ? 'bg-white/65 border-[#B55745]/30'
                            : 'bg-white/15 border-white/25'
                        }`}
                      >
                        <p
                          className={`font-display text-[17px] sm:text-2xl font-medium leading-snug ${
                            prod.isLightCard
                              ? 'text-[#1F3A2F]'
                              : 'text-[#FFFDF9]'
                          }`}
                        >
                          {prod.hook}
                        </p>
                      </div>
                    )}

                    <div
                      className={`space-y-2.5 sm:space-y-3 text-[15px] sm:text-lg leading-relaxed font-medium mb-5 sm:mb-7 ${
                        prod.isLightCard
                          ? 'text-[#2D453B]'
                          : 'text-[#FAF3E8]'
                      }`}
                    >
                      {prod.bodyParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    <div
                      className={`pt-4 sm:pt-5 border-t flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5 ${
                        prod.isLightCard
                          ? 'border-[#5F77AA]/30'
                          : 'border-white/25'
                      }`}
                    >
                      <Link
                        to={prod.link || '/'}
                        className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-4 sm:py-4 sm:px-6 rounded-full text-[15px] sm:text-lg font-black transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer text-center`}
                      >
                        <span>{prod.actionButtonNode || prod.actionButtonText}</span>
                        <ArrowLeft className="w-4 h-4 shrink-0" />
                      </Link>

                      <a
                        href={productWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 sm:py-4 sm:px-6 rounded-full font-bold text-[15px] sm:text-base border-2 transition-all cursor-pointer ${
                          prod.isLightCard
                            ? 'bg-white/80 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/45'
                            : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/45'
                        }`}
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current" />
                        <span>שאלי אותנו על תוכנית זו</span>
                      </a>
                    </div>

                    {/* נקודות דפדוף בתחתית חלון הגלריה */}
                    <div className="flex items-center justify-center gap-2.5 mt-4 sm:mt-6 pt-2">
                      {WOMEN_PROGRAMS.map((p, dotIdx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveWomenProductIdx(dotIdx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeWomenProductIdx === dotIdx
                              ? prod.isLightCard
                                ? 'w-9 bg-[#4B6CA6]'
                                : 'w-9 bg-[#F0BD68]'
                              : prod.isLightCard
                                ? 'w-2.5 bg-[#5F77AA]/30 hover:bg-[#5F77AA]/55'
                                : 'w-2.5 bg-white/40 hover:bg-white/70'
                          }`}
                          title={p.name}
                          aria-label={p.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
        )}

        {/* 6. גלריית הקהילות והארגונים (מוצגת רק בבחירת קהילות וארגונים) */}
        {activeCatalog === 'organization' && (
        <section
          id="organizations"
          className="py-10 sm:py-16 px-3.5 sm:px-6 bg-[#FAF3E8] relative scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-10 max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
              <div className="inline-flex items-center justify-center gap-3">
                <FlyingButterfly
                  size={44}
                  className="animate-butterfly-glide w-10 sm:w-12 shrink-0 hidden sm:block"
                />
                <h2 className="font-display text-[26px] sm:text-5xl md:text-[54px] font-semibold text-[#1F3A2F] tracking-tight leading-[1.18] sm:leading-[1.12] text-balance">
                  את המרחבים שלנו אנחנו מביאות גם אליכם
                </h2>
              </div>
              <p className="text-[16px] sm:text-xl font-black text-[#204C8E]">
                למועצות, עיריות, מרכזים קהילתיים, קהילות, חברות וארגונים.
              </p>
              <p className="text-[15px] sm:text-lg text-[#2D453B] leading-relaxed">
                מחפשים תוכן איכותי לנשות הקהילה או הארגון? מתוך מגוון המרחבים שפיתחנו, נבחר יחד את התכנים ואת מבנה הפעילות בהתאם לקהל, לצרכים ולמטרות שתרצו לקדם.
              </p>
            </div>

            {/* חלון גלריה מאוחד לקהילות וארגונים הכולל את הלשוניות בפנים וגושי צבע מלאים */}
            {(() => {
              const prod = ORG_PROGRAMS[activeOrgProductIdx];
              const prevIdx =
                activeOrgProductIdx === 0
                  ? ORG_PROGRAMS.length - 1
                  : activeOrgProductIdx - 1;
              const nextIdx =
                activeOrgProductIdx === ORG_PROGRAMS.length - 1
                  ? 0
                  : activeOrgProductIdx + 1;
              const productWhatsappUrl = `https://wa.me/972508353731?text=${encodeURIComponent(
                `היי דלית ואלסי, הגעתי דרך אתר הבית של בין לבין, אני פונה מטעם קהילה או ארגון ומתעניינת ב"${prod.name}". אשמח לשמוע פרטים נוספים.`
              )}`;

              return (
                <div className={`relative max-w-4xl mx-auto rounded-[1.65rem] sm:rounded-[2rem] bg-[#FFFDF8] ${prod.borderStyle} overflow-hidden transition-all duration-300`}>
                  {/* לשוניות בחירה בתוך חלון הגלריה */}
                  <div className="bg-[#FAF3E8] border-b border-[#E4D4BE] p-2.5 sm:p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5">
                      {ORG_PROGRAMS.map((item, idx) => {
                        const isActive = activeOrgProductIdx === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveOrgProductIdx(idx)}
                            className={`p-2 sm:py-3 sm:px-2.5 rounded-2xl text-center transition-all flex flex-col justify-center cursor-pointer ${
                              isActive ? item.tabActiveStyle : item.tabInactiveStyle
                            } ${idx === ORG_PROGRAMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                          >
                            <span className="text-[13px] sm:text-[15px] font-black tracking-tight leading-tight">
                              {item.nameNode || item.name}
                            </span>
                            <span
                              className={`text-[11px] sm:text-xs font-bold leading-tight mt-0.5 ${
                                isActive ? 'text-[#FFFDF9]/95' : 'opacity-90'
                              }`}
                            >
                              {item.tabSubtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* גוש צבע מלא לתוכנית הפעילה בתוך החלון */}
                  <div
                    onTouchStart={handleOrgTouchStart}
                    onTouchMove={handleOrgTouchMove}
                    onTouchEnd={handleOrgTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                    className={`${prod.cardBg} ${
                      prod.isLightCard ? 'text-[#1F3A2F]' : 'text-[#FFFDF9]'
                    } p-4 sm:p-9 text-right relative select-none`}
                  >
                    {/* סרגל מעבר בין כרטיסים */}
                    <div
                      className={`flex items-center justify-between gap-2 sm:gap-3 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b ${
                        prod.isLightCard
                          ? 'border-[#5F77AA]/30'
                          : 'border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                        {prod.logoUrl && (
                          <div
                            className={`w-12 h-12 sm:w-18 sm:h-18 rounded-full bg-[#FFFDF9] p-1 sm:p-1.5 border-2 ${
                              prod.isLightCard
                                ? 'border-[#5F77AA]/50'
                                : 'border-[#FDE8C4]/80'
                            } shadow-md flex items-center justify-center shrink-0 overflow-hidden`}
                          >
                            <img
                              src={prod.logoUrl}
                              alt={`לוגו ${prod.name}`}
                              className="w-full h-full object-contain rounded-full"
                              onError={(e) => {
                                const target = e.currentTarget;
                                if (
                                  prod.logoFallback &&
                                  target.src !== prod.logoFallback
                                ) {
                                  target.src = prod.logoFallback;
                                }
                              }}
                            />
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3
                            className={`font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-tight ${
                              prod.isLightCard
                                ? 'text-[#1F3A2F]'
                                : 'text-[#FFFDF9]'
                            }`}
                          >
                            {prod.nameNode || prod.name}
                          </h3>
                          {prod.subtitle && (
                            <p
                              className={`text-xs sm:text-base font-bold mt-0.5 ${
                                prod.isLightCard
                                  ? 'text-[#3B5B96]'
                                  : 'text-[#FDE8C4]'
                              }`}
                            >
                              {prod.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveOrgProductIdx(prevIdx)}
                          className={`p-1.5 sm:px-3.5 sm:py-2 rounded-full border shadow-xs transition-all cursor-pointer flex items-center gap-1 text-sm font-bold ${
                            prod.isLightCard
                              ? 'bg-white/75 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/40'
                              : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/35'
                          }`}
                          title="לתוכנית הקודמת"
                          aria-label="לתוכנית הקודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span className="hidden sm:inline">הקודמת</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveOrgProductIdx(nextIdx)}
                          className={`p-1.5 sm:px-3.5 sm:py-2 rounded-full border shadow-xs transition-all cursor-pointer flex items-center gap-1 text-sm font-bold ${
                            prod.isLightCard
                              ? 'bg-white/75 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/40'
                              : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/35'
                          }`}
                          title="לתוכנית הבאה"
                          aria-label="לתוכנית הבאה"
                        >
                          <span className="hidden sm:inline">הבאה</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {prod.hook && (
                      <div
                        className={`mb-4 sm:mb-5 backdrop-blur-xs p-3.5 sm:p-5 rounded-2xl border ${
                          prod.isLightCard
                            ? 'bg-white/65 border-[#B55745]/30'
                            : 'bg-white/15 border-white/25'
                        }`}
                      >
                        <p
                          className={`font-display text-[17px] sm:text-2xl font-medium leading-snug ${
                            prod.isLightCard
                              ? 'text-[#1F3A2F]'
                              : 'text-[#FFFDF9]'
                          }`}
                        >
                          {prod.hook}
                        </p>
                      </div>
                    )}

                    <div
                      className={`space-y-2.5 sm:space-y-3 text-[15px] sm:text-lg leading-relaxed font-medium mb-5 sm:mb-6 ${
                        prod.isLightCard
                          ? 'text-[#2D453B]'
                          : 'text-[#FAF3E8]'
                      }`}
                    >
                      {prod.bodyParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* רשימת קישורים ישירים ל-4 התוכניות הקיימות בכרטיס 1 */}
                    {prod.directLinks && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
                        {prod.directLinks.map((dl) => (
                          <Link
                            key={dl.to}
                            to={dl.to}
                            className="flex items-center justify-between gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#FAF3E8]/95 hover:bg-white text-[#1F3A2F] font-bold text-[15px] sm:text-base shadow-sm transition-all group"
                          >
                            <span>{dl.label}</span>
                            <ArrowLeft className="w-4 h-4 shrink-0 text-[#C56B3E] group-hover:-translate-x-1 transition-transform" />
                          </Link>
                        ))}
                      </div>
                    )}

                    <div
                      className={`pt-4 sm:pt-5 border-t flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5 ${
                        prod.isLightCard
                          ? 'border-[#5F77AA]/30'
                          : 'border-white/25'
                      }`}
                    >
                      {prod.scrollToContactOrg ? (
                        <button
                          type="button"
                          onClick={() =>
                            scrollToOrgContact(
                              prod.id === 'custom-space'
                                ? 'מרחב בהתאמה אישית'
                                : undefined
                            )
                          }
                          className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-4 sm:py-4 sm:px-6 rounded-full text-[15px] sm:text-lg font-black transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer text-center`}
                        >
                          <span>{prod.actionButtonText}</span>
                          <ArrowLeft className="w-4 h-4 shrink-0" />
                        </button>
                      ) : (
                        <Link
                          to={prod.link || '/'}
                          className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-4 sm:py-4 sm:px-6 rounded-full text-[15px] sm:text-lg font-black transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5 cursor-pointer text-center`}
                        >
                          <span>{prod.actionButtonText}</span>
                          <ArrowLeft className="w-4 h-4 shrink-0" />
                        </Link>
                      )}

                      {!prod.hideWhatsappButton && (
                        <a
                          href={productWhatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-4 sm:py-4 sm:px-6 rounded-full font-bold text-[15px] sm:text-base border-2 transition-all cursor-pointer ${
                            prod.isLightCard
                              ? 'bg-white/80 hover:bg-white text-[#1F3A2F] border-[#5F77AA]/45'
                              : 'bg-white/15 hover:bg-white/25 text-[#FFFDF9] border-white/45'
                          }`}
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-current" />
                          <span>דברו איתנו על תוכנית זו</span>
                        </a>
                      )}
                    </div>

                    {/* נקודות דפדוף בתחתית חלון הגלריה */}
                    <div className="flex items-center justify-center gap-2.5 mt-4 sm:mt-6 pt-2">
                      {ORG_PROGRAMS.map((p, dotIdx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveOrgProductIdx(dotIdx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeOrgProductIdx === dotIdx
                              ? prod.isLightCard
                                ? 'w-9 bg-[#4B6CA6]'
                                : 'w-9 bg-[#F0BD68]'
                              : prod.isLightCard
                                ? 'w-2.5 bg-[#5F77AA]/30 hover:bg-[#5F77AA]/55'
                                : 'w-2.5 bg-white/40 hover:bg-white/70'
                          }`}
                          title={p.name}
                          aria-label={p.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </section>
        )}

        {/* 6.5. ערב היכרות "מה נפתח?" + סרטון מוטמע — מוצג מתחת לתוכניות גם לפרטיות וגם לארגונים */}
        <section
          id="intro-video"
          className="py-10 sm:py-16 px-3.5 sm:px-6 bg-[#F2E6D4] border-y border-[#E3CFAF]/70 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto relative rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden border-2 border-[#9E2B25]/35 shadow-[0_14px_40px_rgba(158,43,37,0.12)] bg-[#FAF3E8]">
            {/* תמונת לוח המשחק כרקע דהוי */}
            <img
              src={WHATS_OPENING_BOARD_PHOTO_URL}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-65 pointer-events-none select-none"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#FAF3E8]/30 pointer-events-none"
            />

            <div className="relative z-10 p-4 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
              {/* קובייה בגוונים דהויים מלוח המשחק למלל */}
              <div className="md:col-span-7 bg-gradient-to-br from-[#F7EFE7]/95 via-[#F2E3D7]/95 to-[#E6ECEF]/95 backdrop-blur-xs rounded-[1.5rem] sm:rounded-[1.75rem] p-4 sm:p-8 border-2 border-[#5F77AA]/40 shadow-md text-right space-y-3 sm:space-y-4">
                <p className="text-xs sm:text-base font-black text-[#3B5B96]">
                  מה נפתח? | ערב היכרות חווייתי
                </p>
                <h2 className="font-display text-[24px] sm:text-4xl font-semibold text-[#1F3A2F] tracking-tight leading-[1.2] sm:leading-snug text-balance">
                  רוצה להכיר אותנו קצת יותר מקרוב?
                </h2>
                <p className="text-[15px] sm:text-[17px] text-[#2D453B] leading-relaxed">
                  בואי לערב קליל ומהנה סביב משחק השיחות והשיתופים שפיתחנו. הזדמנות לפגוש נשים מעניינות, לצחוק, לשתף ולקבל טעימה קטנה מעולם התוכן של בין לבין.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorMessage(null);
                      if (activeCatalog === 'organization') {
                        setAudienceType('organization');
                        setOrgInterest('מה נפתח?');
                      } else {
                        setAudienceType('private');
                        setPrivateProgram('מה נפתח?');
                      }
                      document
                        .getElementById('contact')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full sm:w-auto px-5 py-3 sm:px-6 rounded-full font-black text-[15px] sm:text-base text-[#FFFDF9] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer text-center ${
                      activeCatalog === 'organization'
                        ? 'bg-[#1F3A2F] hover:bg-[#2D5043]'
                        : 'bg-[#4B6CA6] hover:bg-[#3A578B]'
                    }`}
                  >
                    {activeCatalog === 'private'
                      ? 'רוצה לשמוע על ערב "מה נפתח?"'
                      : 'להזמנת ערב היכרות "מה נפתח?"'}
                  </button>
                  <Link
                    to="/p/ma-niftach?from=programs"
                    className="w-full sm:w-auto text-center px-5 py-3 rounded-full font-bold text-[15px] sm:text-base text-[#1F3A2F] bg-white/80 hover:bg-white border-2 border-[#5F77AA]/35 transition-colors"
                  >
                    לפרטים על המשחק
                  </Link>
                </div>
              </div>

              {/* מסגרת סרטון קומפקטית — מוטמעת בדף בלבד, ללא הפעלה אוטומטית וללא יציאה מהאתר */}
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-[210px] sm:max-w-[250px] rounded-[1.75rem] overflow-hidden border-4 border-[#FAF3E8] shadow-xl bg-[#16201b]">
                  <div className="relative aspect-[9/16] max-h-[380px] sm:max-h-[400px] w-full">
                    <video
                      src={`${WHATS_OPENING_VIDEO_URL}#t=0.1`}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-contain block"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. גלריית התמונות */}
        <section
          id="gallery"
          className="pt-10 sm:pt-16 bg-[#FAF5EC] scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-display text-[26px] sm:text-5xl md:text-[52px] font-semibold text-[#1F3A2F] tracking-tight leading-[1.18] text-balance">
              רגעים מתוך המרחבים שלנו
            </h2>
          </div>
          <BrandGallerySlider variant="editorial" />
        </section>

        {/* גל רך מגלריית התמונות אל נעים להכיר */}
        <SoftWaveDivider fill="#EDE7DA" bg="#FAF5EC" />

        {/* 8. נעים להכיר — כרטיס משותף אחד עם מסגרת קשת חמה */}
        <section
          id="team"
          className="py-8 sm:py-14 px-3.5 sm:px-6 bg-[#EDE7DA] scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto">
            {/* כרטיס היכרות משותף אחד — נקי, אישי וקומפקטי */}
            <div className="bg-[#FFFDF8] rounded-[1.75rem] sm:rounded-[2.25rem] p-4 sm:p-9 border-2 border-[#9E2B25]/35 shadow-[0_14px_40px_rgba(31,58,47,0.08)] space-y-5 sm:space-y-6 relative overflow-hidden">
              <div className="text-center space-y-2 sm:space-y-2.5 max-w-2xl mx-auto">
                <div className="inline-flex items-center justify-center gap-2 sm:gap-2.5">
                  <FlyingButterfly
                    size={40}
                    className="animate-butterfly-glide w-7 sm:w-11 shrink-0"
                  />
                  <h2 className="font-display text-[28px] sm:text-5xl font-semibold text-[#1F3A2F] tracking-tight leading-[1.15]">
                    נעים להכיר
                  </h2>
                </div>
                <p className="text-[15px] sm:text-lg text-[#2D453B] leading-relaxed">
                  אנחנו דלית ואלסי, מייסדות בין לבין. שנים של הובלת קהילות נשים, יכולות משלימות וסקרנות משותפת הן הבסיס לכל מה שאנחנו יוצרות.
                </p>
              </div>

              {/* התמונה המשותפת בתוך קשת חמה ללא חיתוך פנים (דלית מימין, אלסי משמאל) */}
              <div className="max-w-[240px] sm:max-w-[330px] mx-auto rounded-t-[165px] rounded-b-3xl overflow-hidden shadow-lg border-4 border-[#9E2B25]/75 bg-[#FAF3E8]">
                <img
                  src={JOINT_FOUNDERS_PHOTO_URL}
                  alt="דלית כורה ואלסי זיסלמן - בין לבין"
                  className="w-full h-auto block transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      '/dalit-and-elsie.png';
                  }}
                />
              </div>

              {/* שני טורים קצרים בהתאם למיקומן בתמונה המשותפת: דלית בימין, אלסי בשמאל */}
              <div className="grid grid-cols-2 gap-3 sm:gap-8 pt-4 sm:pt-5 border-t border-[#E6D7C1] text-right">
                {/* טור ימין — דלית כורה */}
                <div className="flex flex-col justify-between gap-3 sm:gap-4 pl-2.5 sm:pl-5 border-l border-[#E6D7C1]">
                  <div className="space-y-1 sm:space-y-1.5">
                    <h3 className="font-display text-lg sm:text-2xl font-medium text-[#1F3A2F] leading-tight">
                      דלית כורה
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#387F58] leading-snug">
                      פיתוח תוכן, קהילות והפקת חוויות
                    </p>
                    <p className="text-[13px] sm:text-base text-[#2D453B] leading-snug sm:leading-relaxed pt-0.5">
                      מחברת בין רעיונות ואנשים והופכת מחשבות לתוכניות ולחוויות.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openWaPicker('dalit')}
                      className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#1F3A2F] hover:bg-[#387F58] text-[#FFFDF9] font-bold text-[12px] sm:text-sm shadow-sm transition-all cursor-pointer whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                      <span>שיחה עם דלית</span>
                    </button>
                  </div>
                </div>

                {/* טור שמאל — אלסי זיסלמן */}
                <div className="flex flex-col justify-between gap-3 sm:gap-4">
                  <div className="space-y-1 sm:space-y-1.5">
                    <h3 className="font-display text-lg sm:text-2xl font-medium text-[#1F3A2F] leading-tight">
                      אלסי זיסלמן
                    </h3>
                    <p className="text-xs sm:text-sm font-bold text-[#C56B3E] leading-snug">
                      הנחיה, הרצאות וליווי תהליכים
                    </p>
                    <p className="text-[13px] sm:text-base text-[#2D453B] leading-snug sm:leading-relaxed pt-0.5">
                      מנחה, מרצה וטריינרית NLP, משלבת כלים מעשיים וזוויות מבט חדשות.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openWaPicker('elsie')}
                      className="inline-flex items-center gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#C56B3E] hover:bg-[#A6532B] text-[#FFFDF9] font-bold text-[12px] sm:text-sm shadow-sm transition-all cursor-pointer whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                      <span>שיחה עם אלסי</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* גל רך אל רצועת ההמלצות הירוקה */}
        <SoftWaveDivider fill="#233E32" bg="#EDE7DA" />

        {/* 9. גלריית ההמלצות — רצועה עשירה בירוק עמוק עם כרטיס קרם חם */}
        <section
          id="testimonials"
          className="py-10 sm:py-16 px-3.5 sm:px-6 bg-[#233E32] text-[#FAF3E8] relative overflow-hidden scroll-mt-20"
        >
          <FlyingButterfly
            size={64}
            flip
            className="absolute top-8 left-6 sm:left-16 animate-butterfly-glide-alt w-12 sm:w-16 opacity-80 hidden sm:block"
          />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-10">
              <FlyingButterfly
                size={46}
                className="animate-butterfly-glide w-7 sm:w-12 shrink-0"
              />
              <h2 className="font-display text-[26px] sm:text-5xl md:text-[54px] font-semibold text-[#FAF3E6] tracking-tight text-center leading-[1.18] text-balance">
                משתתפות ממליצות מהלב
              </h2>
            </div>

            {(() => {
              const currentT = WEBSITE_TESTIMONIALS[activeTestimonialIdx];
              const prevTIdx =
                activeTestimonialIdx === 0
                  ? WEBSITE_TESTIMONIALS.length - 1
                  : activeTestimonialIdx - 1;
              const nextTIdx =
                activeTestimonialIdx === WEBSITE_TESTIMONIALS.length - 1
                  ? 0
                  : activeTestimonialIdx + 1;

              return (
                <div className="max-w-2xl mx-auto">
                  <div
                    onTouchStart={handleTestTouchStart}
                    onTouchMove={handleTestTouchMove}
                    onTouchEnd={handleTestTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                    className="bg-[#FAF3E8] rounded-[1.65rem] sm:rounded-[2rem] p-4 sm:p-9 border-2 border-[#F0BD68]/55 shadow-[0_18px_48px_rgba(0,0,0,0.28)] text-right relative flex flex-col justify-between min-h-[220px] sm:min-h-[270px] select-none"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5 pb-3 sm:pb-3.5 border-b border-[#E3D3BC]">
                      <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                        <span
                          className={`text-xs sm:text-sm font-black px-2.5 sm:px-3.5 py-1 rounded-full border ${currentT.programColor}`}
                        >
                          {currentT.program}
                        </span>
                        <div className="flex items-center gap-0.5 text-[#D98C45]">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveTestimonialIdx(prevTIdx)}
                          className="p-1.5 sm:p-2 rounded-full bg-[#EFE3D0] hover:bg-[#C56B3E] text-[#1F3A2F] hover:text-white transition-colors cursor-pointer"
                          title="המלצה קודמת"
                          aria-label="המלצה קודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="text-xs sm:text-sm font-black text-[#4A5A4E] px-1 sm:px-1.5">
                          {activeTestimonialIdx + 1}/
                          {WEBSITE_TESTIMONIALS.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTestimonialIdx(nextTIdx)}
                          className="p-1.5 sm:p-2 rounded-full bg-[#EFE3D0] hover:bg-[#C56B3E] text-[#1F3A2F] hover:text-white transition-colors cursor-pointer"
                          title="המלצה הבאה"
                          aria-label="המלצה הבאה"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-5 sm:mb-6 space-y-2 sm:space-y-2.5">
                      <Quote className="w-6 h-6 sm:w-7 sm:h-7 text-[#9E2B25]/55 rotate-180" />
                      <p className="font-display text-[17px] sm:text-2xl text-[#1F3A2F] leading-relaxed font-medium">
                        &quot;{currentT.quote}&quot;
                      </p>
                    </div>

                    <div className="pt-3 sm:pt-3.5 border-t border-[#E3D3BC] flex items-center justify-end">
                      <span className="text-base sm:text-xl font-black text-[#9E2B25]">
                        {currentT.author}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2.5 mt-5 sm:mt-6">
                    {WEBSITE_TESTIMONIALS.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => setActiveTestimonialIdx(dotIdx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          activeTestimonialIdx === dotIdx
                            ? 'w-9 bg-[#F0BD68]'
                            : 'w-2.5 bg-white/35 hover:bg-white/65'
                        }`}
                        title={`מעבר להמלצה ${dotIdx + 1}`}
                        aria-label={`מעבר להמלצה ${dotIdx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </section>

        {/* גל רך מההמלצות אל אזור יצירת הקשר */}
        <SoftWaveDivider fill="#FAF3E8" bg="#233E32" />

        {/* 10. יצירת קשר */}
        <section
          id="contact"
          className="py-10 sm:py-16 px-3.5 sm:px-6 bg-[#FAF3E8] relative scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto bg-[#FFFDF8] rounded-[1.75rem] sm:rounded-[2.25rem] p-5 sm:p-10 border-2 border-[#9E2B25]/40 shadow-[0_14px_40px_rgba(158,43,37,0.10)] text-right space-y-5 sm:space-y-6">
            <h2 className="font-display text-[26px] sm:text-5xl md:text-[54px] font-semibold text-[#1F3A2F] tracking-tight text-center leading-[1.18] text-balance">
              אז איפה נפגשות?
            </h2>

            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 p-1 sm:p-1.5 bg-[#F2E6D4] rounded-full border border-[#DFC9AA] max-w-lg mx-auto">
              <button
                type="button"
                onClick={() => {
                  setAudienceType('private');
                  setErrorMessage(null);
                }}
                className={`py-2.5 px-2 sm:py-3 sm:px-4 rounded-full font-black text-[12px] sm:text-sm leading-tight text-center transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer ${
                  audienceType === 'private'
                    ? 'bg-[#C56B3E] text-[#FFFDF9] shadow-sm'
                    : 'text-[#1F3A2F] hover:text-[#C56B3E]'
                }`}
              >
                <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>אני מתעניינת לעצמי</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAudienceType('organization');
                  setErrorMessage(null);
                }}
                className={`py-2.5 px-2 sm:py-3 sm:px-4 rounded-full font-black text-[12px] sm:text-sm leading-tight text-center transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer ${
                  audienceType === 'organization'
                    ? 'bg-[#1F3A2F] text-[#FFFDF9] shadow-sm'
                    : 'text-[#1F3A2F] hover:bg-white/60'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>אני פונה מטעם קהילה או ארגון</span>
              </button>
            </div>

            {audienceType === 'private' ? (
              <div className="bg-[#FAF3E8] p-3.5 sm:p-5 rounded-2xl border border-[#9E2B25]/35 text-center">
                <p className="text-[15px] sm:text-lg font-bold text-[#1F3A2F] leading-relaxed">
                  מצאת משהו שמעניין אותך? נשמח להכיר ולספר לך עוד.
                </p>
              </div>
            ) : (
              <div className="bg-[#EDE7DA] p-3.5 sm:p-5 rounded-2xl border border-[#1F3A2F]/20 text-center">
                <p className="text-[15px] sm:text-lg font-bold text-[#1F3A2F] leading-relaxed">
                  ספרי לנו על הקבוצה, הנושאים שתרצו לקדם והפעילות שאת מחפשת. נחשוב יחד מה יכול להתאים.
                </p>
              </div>
            )}

            {isSubmitted ? (
              <div className="bg-[#FDF1E8] border-2 border-[#9E2B25]/45 rounded-2xl p-8 text-center space-y-3">
                <h3 className="font-display text-3xl font-semibold text-[#1F3A2F]">
                  תודה רבה, הפרטים נשלחו בהצלחה!
                </h3>
                <p className="text-base text-[#2D453B]">
                  נשמח ליצור איתך קשר בהקדם לשיחה אישית נעימה ומענה לכל שאלה.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="text-sm font-bold text-[#9E2B25] underline cursor-pointer pt-2"
                >
                  שליחת פנייה נוספת
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-base font-bold p-3 rounded-xl text-right">
                    {errorMessage}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="site-fullName"
                    className="block text-base font-bold text-[#1F3A2F]"
                  >
                    שם מלא *
                  </label>
                  <input
                    id="site-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="השם שלך"
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#9E2B25] focus:ring-1 focus:ring-[#9E2B25] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                  />
                </div>

                {audienceType === 'organization' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="site-orgName"
                        className="block text-base font-bold text-[#1F3A2F]"
                      >
                        שם הקהילה או הארגון *
                      </label>
                      <input
                        id="site-orgName"
                        type="text"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                        placeholder="שם הקהילה / חברה / ארגון"
                        className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#1F3A2F] focus:ring-1 focus:ring-[#1F3A2F] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="site-orgRole"
                        className="block text-base font-bold text-[#1F3A2F]"
                      >
                        תפקיד
                      </label>
                      <input
                        id="site-orgRole"
                        type="text"
                        value={orgRole}
                        onChange={(e) => setOrgRole(e.target.value)}
                        placeholder="תפקידך בארגון / בקהילה"
                        className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#1F3A2F] focus:ring-1 focus:ring-[#1F3A2F] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="site-phone"
                      className="block text-base font-bold text-[#1F3A2F]"
                    >
                      טלפון נייד *
                    </label>
                    <input
                      id="site-phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="050-0000000"
                      className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#9E2B25] focus:ring-1 focus:ring-[#9E2B25] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="site-email"
                      className="block text-base font-bold text-[#1F3A2F]"
                    >
                      דוא״ל
                    </label>
                    <input
                      id="site-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#9E2B25] focus:ring-1 focus:ring-[#9E2B25] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                    />
                  </div>
                </div>

                {audienceType === 'private' ? (
                  <div className="space-y-2 pt-1">
                    <label className="block text-base font-bold text-[#1F3A2F]">
                      איזו תוכנית מעניינת אותך? *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {PRIVATE_PROGRAM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setPrivateProgram(option);
                            setErrorMessage(null);
                          }}
                          className={`py-2 px-2.5 sm:py-2.5 sm:px-3.5 rounded-full text-[13px] sm:text-sm font-bold border transition-all text-center cursor-pointer ${
                            privateProgram === option
                              ? 'bg-[#C56B3E] text-[#FFFDF9] border-[#C56B3E] shadow-xs'
                              : 'bg-[#FAF5EC] text-[#2D453B] border-[#DFCBB0] hover:border-[#9E2B25]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 pt-1">
                    <label className="block text-base font-bold text-[#1F3A2F]">
                      מה מעניין אתכן? *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                      {ORG_PROGRAM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setOrgInterest(option);
                            setErrorMessage(null);
                          }}
                          className={`py-2 px-2.5 sm:py-2.5 sm:px-3.5 rounded-full text-[13px] sm:text-sm font-bold border transition-all text-right cursor-pointer flex items-center justify-between gap-1 ${
                            orgInterest === option
                              ? 'bg-[#1F3A2F] text-[#FFFDF9] border-[#1F3A2F] shadow-xs'
                              : 'bg-[#FAF5EC] text-[#2D453B] border-[#DFCBB0] hover:border-[#1F3A2F]'
                          }`}
                        >
                          <span>{option}</span>
                          {orgInterest === option && (
                            <Check className="w-3.5 h-3.5 shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-1.5 pt-1">
                  <label
                    htmlFor="site-notes"
                    className="block text-base font-bold text-[#1F3A2F]"
                  >
                    {audienceType === 'private'
                      ? 'משהו שתרצי לשאול או לספר לנו? (טקסט חופשי)'
                      : 'ספרי לנו קצת על מה שאתן מחפשות (טקסט חופשי)'}
                  </label>
                  <textarea
                    id="site-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      audienceType === 'private'
                        ? 'נשמח לשמוע מה מביא אותך אלינו...'
                        : 'ספרי לנו על הקבוצה, הצרכים, מסגרת הזמן או המטרות...'
                    }
                    className="w-full px-4 py-3.5 rounded-2xl border border-[#D8C5AC] focus:border-[#9E2B25] focus:ring-1 focus:ring-[#9E2B25] bg-[#FAF5EC] text-base outline-none text-right transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3.5 sm:py-4 px-6 text-[#FFFDF9] font-black text-base sm:text-lg rounded-full shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-50 ${
                      audienceType === 'private'
                        ? 'bg-[#C56B3E] hover:bg-[#A6532B]'
                        : 'bg-[#1F3A2F] hover:bg-[#2D5043]'
                    }`}
                  >
                    {isSubmitting ? 'שולח...' : 'בואי נדבר'}
                  </button>
                </div>
              </form>
            )}

            <div className="pt-5 border-t border-[#E6D7C1] flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
              <span className="text-sm font-bold text-[#2D453B]">
                מעדיפה פנייה ישירה בוואטסאפ?
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    openWaPicker(
                      'dalit',
                      audienceType === 'private' ? privateProgram : orgInterest
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBF6F0] hover:bg-[#387F58] text-[#1F5136] hover:text-white text-sm font-bold border border-[#48996B]/45 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>שיחה עם דלית</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openWaPicker(
                      'elsie',
                      audienceType === 'private' ? privateProgram : orgInterest
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#EBF6F0] hover:bg-[#387F58] text-[#1F5136] hover:text-white text-sm font-bold border border-[#48996B]/45 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>שיחה עם אלסי</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* גל רך אל תחתית האתר בירוק עמוק */}
      <SoftWaveDivider fill="#1F3A2F" bg="#FAF3E8" />

      {/* 11. תחתית האתר */}
      <footer className="bg-[#1F3A2F] text-[#EAE2D3] py-10 pb-24 lg:pb-12 px-4 text-center text-sm space-y-3.5">
        <p className="font-display font-semibold text-2xl text-[#FAF3E6]">
          בין לבין | מרחבים לנשים
        </p>
        <p className="font-display text-lg font-medium text-[#F0BD68]">
          מפגש. תוכן. חוויה.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={handleShareSite}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#D9843B] text-[#FAF3E6] font-bold text-sm border border-[#F0BD68]/45 transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>
              {isSharedCopied ? 'הקישור הועתק בהצלחה!' : 'שתפי את האתר עם חברות'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => openWaPicker('any')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1FB857] text-white font-bold text-sm shadow-sm transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current" />
            <span>שיחה בוואטסאפ</span>
          </button>
        </div>
        <p className="text-sm text-[#D6CCBA] pt-1">
          דלית כורה:{' '}
          <a href="tel:0508353731" dir="ltr" className="font-bold text-[#FAF3E6] hover:text-[#F0BD68]">
            050-8353731
          </a>{' '}
          | אלסי זיסלמן:{' '}
          <a href="tel:0547458668" dir="ltr" className="font-bold text-[#FAF3E6] hover:text-[#F0BD68]">
            054-7458668
          </a>
        </p>
        <p className="text-xs text-[#B5AB9A]">
          © {new Date().getFullYear()} כל הזכויות שמורות לבין לבין.
        </p>
      </footer>

      {/* כפתור וואטסאפ צף ובולט במחשב */}
      <button
        type="button"
        onClick={() => openWaPicker('any')}
        className="hidden lg:inline-flex fixed bottom-6 left-6 z-50 items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB857] text-white font-black text-base px-5 py-3.5 rounded-full shadow-[0_12px_32px_rgba(31,58,47,0.32)] border-2 border-[#FAF3E8] transition-all hover:scale-105 cursor-pointer"
        aria-label="שיחה בוואטסאפ"
      >
        <WhatsAppIcon className="w-5 h-5 fill-white shrink-0" />
        <span>שיחה בוואטסאפ</span>
      </button>

      {/* סרגל ניווט תחתון בנייד — בגוון קרם חם תואם */}
      <nav
        aria-label="סרגל ניווט תחתון מהיר"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FAF3E8]/95 backdrop-blur-md border-t border-[#DFCCB0] py-1.5 px-1 shadow-xl flex items-center justify-around text-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('programs')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#C56B3E]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">המרחבים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('organizations')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Building2 className="w-4 h-4 text-[#1F3A2F]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">ארגונים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('team')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Users className="w-4 h-4 text-[#1F3A2F]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">הצוות</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('gallery')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Flower2 className="w-4 h-4 text-[#1F3A2F]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">רגעים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('testimonials')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Quote className="w-4 h-4 text-[#1F3A2F]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">המלצות</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="flex flex-col items-center gap-0.5 text-[#1F3A2F] hover:text-[#C56B3E] py-1 px-1 rounded-xl transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#1F3A2F]" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">קשר</span>
        </button>

        <button
          type="button"
          onClick={() => openWaPicker('any')}
          className="flex flex-col items-center gap-0.5 bg-[#25D366] text-white py-1 px-2 rounded-full shadow-xs transition-transform active:scale-95 cursor-pointer"
          title="וואטסאפ"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white" />
          <span className="text-[10px] font-black leading-tight whitespace-nowrap">וואטסאפ</span>
        </button>
      </nav>

      {/* חלון בחירת תוכנית לפני פנייה בוואטסאפ */}
      {isWaPickerOpen && (
        <div
          className="fixed inset-0 z-[160] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          dir="rtl"
          onClick={() => setIsWaPickerOpen(false)}
        >
          <div
            className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border-2 border-brand-orange/30 text-right space-y-5 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsWaPickerOpen(false)}
              className="absolute top-4 left-4 p-2 rounded-full bg-brand-cream hover:bg-brand-beige text-brand-green transition-colors cursor-pointer"
              aria-label="סגירה"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-beige text-brand-green text-xs font-black border border-brand-green/20">
                <WhatsAppIcon className="w-3.5 h-3.5 fill-brand-green" />
                <span>שיחה בוואטסאפ • אתר הבית בין לבין</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-brand-green">
                באיזו תוכנית את מתעניינת?
              </h3>
              <p className="text-xs sm:text-sm text-[#5e6a5b]">
                בחרי קודם את התוכנית הרלוונטית כדי שנדע לענות לך בצורה המדויקת ביותר:
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-[11px] font-black text-brand-orange mb-1.5">
                  תוכניות לנשים פרטיות
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PRIVATE_PROGRAM_OPTIONS.map((prog) => {
                    const active = waSelectedProgram === prog;
                    return (
                      <button
                        key={`p-${prog}`}
                        type="button"
                        onClick={() => setWaSelectedProgram(prog)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-right cursor-pointer flex items-center justify-between gap-1 ${
                          active
                            ? 'bg-brand-orange text-white border-brand-orange shadow-xs'
                            : 'bg-brand-cream text-[#4a5547] border-brand-orange/20 hover:border-brand-orange/50'
                        }`}
                      >
                        <span>{prog}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-black text-brand-green mb-1.5">
                  קהילות וארגונים
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {ORG_PROGRAM_OPTIONS.map((prog) => {
                    const active = waSelectedProgram === prog;
                    return (
                      <button
                        key={`o-${prog}`}
                        type="button"
                        onClick={() => setWaSelectedProgram(prog)}
                        className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-right cursor-pointer flex items-center justify-between gap-1 ${
                          active
                            ? 'bg-brand-green text-white border-brand-green shadow-xs'
                            : 'bg-brand-beige/60 text-[#4a5547] border-brand-green/20 hover:border-brand-green/50'
                        }`}
                      >
                        <span>{prog}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 space-y-2.5">
              {!waSelectedProgram ? (
                <p className="text-center text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl py-2.5 px-3">
                  בחרי קודם תוכנית מהרשימה למעלה כדי לפתוח שיחה בוואטסאפ
                </p>
              ) : (
                <div className="space-y-2">
                  {(waTargetContact === 'any' || waTargetContact === 'dalit') && (
                    <a
                      href={buildHomeWaUrl('dalit', waSelectedProgram)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsWaPickerOpen(false)}
                      className="w-full py-3 px-4 rounded-2xl bg-[#25D366] hover:bg-[#1fb857] text-white font-black text-sm flex items-center justify-between shadow-sm transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <WhatsAppIcon className="w-4 h-4 fill-white" />
                        <span>שיחה עם דלית כורה בוואטסאפ</span>
                      </span>
                      <span className="text-xs opacity-90">←</span>
                    </a>
                  )}
                  {(waTargetContact === 'any' || waTargetContact === 'elsie') && (
                    <a
                      href={buildHomeWaUrl('elsie', waSelectedProgram)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsWaPickerOpen(false)}
                      className="w-full py-3 px-4 rounded-2xl bg-brand-green hover:bg-[#1e3d31] text-white font-black text-sm flex items-center justify-between shadow-sm transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <WhatsAppIcon className="w-4 h-4 fill-white" />
                        <span>שיחה עם אלסי זיסלמן בוואטסאפ</span>
                      </span>
                      <span className="text-xs opacity-90">←</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainWebsite;
