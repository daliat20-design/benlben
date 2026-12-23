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
import { ButterflyIcon } from '../components/Hero';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { BrandGallerySlider } from '../components/BrandGallerySlider';
import { saveInquiry } from '../utils/inquiryStorage';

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
}

// 5 תוכניות לנשים פרטיות (ללא מספרי מפגשים, תאריכים, מחירים או מבצעים)
export const WOMEN_PROGRAMS: WebsiteProduct[] = [
  {
    id: 'midlife',
    name: 'אמצע החיים',
    tabSubtitle: 'סדנת הדגל | נשים 45-60',
    subtitle: 'סדנת הדגל | נשים 45-60',
    tabInactiveStyle:
      'bg-[#FFF3EB] text-[#C56B3E] border-2 border-[#C56B3E] hover:bg-[#FFE5D2] shadow-xs',
    tabActiveStyle:
      'bg-[#C56B3E] text-white border-2 border-[#9F4F24] shadow-md ring-2 ring-offset-2 ring-[#C56B3E]',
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
      'border-2 border-brand-orange/60 shadow-[0_10px_35px_rgba(197,107,62,0.12)] hover:border-brand-orange hover:shadow-xl',
    buttonStyle:
      'bg-gradient-to-r from-[#C56B3E] to-[#B85D19] hover:from-[#B85D19] hover:to-[#93542B] text-white',
    cardBg: 'bg-gradient-to-b from-[#fffbf7] via-[#fff7ef] to-[#ffeedd]',
  },
  {
    id: 'ahead-of-you',
    name: 'עוד לפנייך',
    tabSubtitle: 'נשים 60+',
    subtitle: 'נשים 60+',
    tabInactiveStyle:
      'bg-[#FDF2F5] text-[#b23a5f] border-2 border-[#b23a5f] hover:bg-[#FCE1E8] shadow-xs',
    tabActiveStyle:
      'bg-[#b23a5f] text-white border-2 border-[#831f3e] shadow-md ring-2 ring-offset-2 ring-[#b23a5f]',
    hook: 'כבר עשית כל כך הרבה בחיים. אבל מתי בפעם האחרונה עשית משהו בפעם הראשונה?',
    bodyParagraphs: [
      'סדרת מפגשים המשלבת ידע מקצועי, התנסויות וכלים לחיי היום־יום, בקבוצה קבועה שיש בה מקום לשיחות מעניינות ולחברויות חדשות.',
    ],
    actionButtonText: 'לגלות מה עוד לפנייך',
    logoUrl: '/logos/ahead-of-you.webp',
    logoFallback: '/logos/ahead-of-you.png',
    link: '/p/ahead-of-you?from=programs',
    accentColor: '#b23a5f',
    borderStyle:
      'border-2 border-[#b23a5f]/40 hover:border-[#b23a5f] shadow-[0_8px_30px_rgba(178,58,95,0.08)] hover:shadow-xl',
    buttonStyle: 'bg-[#b23a5f] hover:bg-[#8f2847] text-white',
    cardBg: 'bg-gradient-to-b from-[#ffffff] via-[#fffbfc] to-[#fcedf0]',
  },
  {
    id: 'movement-180',
    name: 'עד 180°',
    tabSubtitle: 'סדנת שינוי חווייתית',
    subtitle: 'סדנת שינוי חווייתית',
    tabInactiveStyle:
      'bg-[#EFF5FC] text-[#204C8E] border-2 border-[#204C8E] hover:bg-[#DDE9F8] shadow-xs',
    tabActiveStyle:
      'bg-[#204C8E] text-white border-2 border-[#143564] shadow-md ring-2 ring-offset-2 ring-[#204C8E]',
    hook: 'כמה פעמים כבר אמרת לעצמך "יום אחד אני אעשה את זה"? מה קרה מאז?',
    bodyParagraphs: [
      'סדרת מפגשים מעשיים שבה נברר מה את באמת רוצה, מה משאיר אותך במקום ואיך להפוך את הרצון לצעדים ממשיים.',
    ],
    actionButtonText: 'מרעיון לתנועה',
    logoUrl: '/logos/up-to-180.webp',
    logoFallback: '/logos/up-to-180.png',
    link: '/p/up-to-180?from=programs',
    accentColor: '#204C8E',
    borderStyle:
      'border-2 border-[#204C8E]/40 hover:border-[#204C8E] shadow-[0_8px_30px_rgba(32,76,142,0.1)] hover:shadow-xl',
    buttonStyle: 'bg-[#204C8E] hover:bg-[#183a6d] text-white',
    cardBg: 'bg-gradient-to-b from-[#f8faff] via-[#f0f4fc] to-[#e8effa]',
  },
  {
    id: 'ma-niftach',
    name: 'מה נפתח?',
    tabSubtitle: 'משחק קבוצתי מקורי',
    subtitle: 'משחק קבוצתי מקורי',
    tabInactiveStyle:
      'bg-[#F1F5EF] text-[#3F533B] border-2 border-[#54634f] hover:bg-[#E4ECE0] shadow-xs',
    tabActiveStyle:
      'bg-[#54634f] text-white border-2 border-[#2D5043] shadow-md ring-2 ring-offset-2 ring-[#54634f]',
    hook: 'מה קורה כשקובייה, קלפים וכמה נשים נפגשים סביב שולחן אחד?',
    bodyParagraphs: [
      'משחק של שיחות, שיתופים, צחוק וגילויים קטנים. אף פעם לא באמת יודעים לאן השיחה תתפתח.',
    ],
    actionButtonText: 'בואי לגלות מה נפתח',
    logoUrl: '/logos/brand-main.webp',
    logoFallback: '/logos/brand-main.png',
    link: '/p/ma-niftach?from=programs',
    accentColor: '#54634f',
    borderStyle:
      'border-2 border-[#54634f]/40 hover:border-[#54634f] shadow-[0_8px_30px_rgba(84,99,79,0.1)] hover:shadow-xl',
    buttonStyle: 'bg-[#54634f] hover:bg-[#2D5043] text-white',
    cardBg: 'bg-gradient-to-b from-[#fcfdf9] via-[#f3f6f0] to-[#e8eee4]',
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
      'bg-[#FFFBEB] text-[#b45309] border-2 border-[#d97706] hover:bg-[#FEF3C7] shadow-xs',
    tabActiveStyle:
      'bg-[#d97706] text-white border-2 border-[#92400e] shadow-md ring-2 ring-offset-2 ring-[#d97706]',
    hook: 'חוויה שבונה את הדרך שלך',
    bodyParagraphs: [
      'חוויות דרך בתנועה וריטריטים המאפשרים לעצור ולהעמיק, בחיבור בין טבע, תוכן, אנשים, טעמים וזמן לעצמך.',
    ],
    actionButtonText: 'לגלות את חוויות הדרך שלנו',
    logoUrl: FLOWTRIPS_LOGO_URL,
    link: '/p/flowtrips?from=programs',
    accentColor: '#d97706',
    borderStyle:
      'border-2 border-amber-400/50 hover:border-amber-500 shadow-[0_8px_30px_rgba(217,119,6,0.1)] hover:shadow-xl',
    buttonStyle: 'bg-amber-600 hover:bg-amber-700 text-white',
    cardBg: 'bg-gradient-to-b from-[#fffefc] via-[#fffbf2] to-[#fef3c7]/40',
  },
];

// 5 כרטיסים לקהילות ולארגונים
export const ORG_PROGRAMS: WebsiteProduct[] = [
  {
    id: 'programs-for-you',
    name: 'התוכניות שלנו אצלכם',
    tabSubtitle: 'התאמה לקהילה וארגון',
    tabInactiveStyle:
      'bg-[#EFF4F9] text-[#1e3d59] border-2 border-[#204c8e] hover:bg-[#DFEAF3] shadow-xs',
    tabActiveStyle:
      'bg-[#204c8e] text-white border-2 border-[#112435] shadow-md ring-2 ring-offset-2 ring-[#204c8e]',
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
    accentColor: '#204c8e',
    borderStyle:
      'border-2 border-[#204c8e]/35 hover:border-[#204c8e] shadow-[0_8px_30px_rgba(32,76,142,0.08)] hover:shadow-xl',
    buttonStyle: 'bg-[#204c8e] hover:bg-[#183a6d] text-white',
    cardBg: 'bg-gradient-to-b from-[#f9fafc] via-[#f1f4f9] to-[#e4eaf3]',
  },
  {
    id: 'ma-niftach-org',
    name: 'מה נפתח?',
    tabSubtitle: 'ערב משחק קבוצתי',
    tabInactiveStyle:
      'bg-[#F1F5EF] text-[#3F533B] border-2 border-[#54634f] hover:bg-[#E4ECE0] shadow-xs',
    tabActiveStyle:
      'bg-[#54634f] text-white border-2 border-[#2D5043] shadow-md ring-2 ring-offset-2 ring-[#54634f]',
    hook: 'רוצים להכיר אותנו לפני שבוחרים תוכנית?',
    bodyParagraphs: [
      'ערב חווייתי סביב משחק מקורי שפיתחנו. פעילות קבוצתית בפני עצמה והזדמנות להכיר את אופי המרחבים שלנו.',
    ],
    actionButtonText: 'להכיר את מה נפתח?',
    logoUrl: '/logos/brand-main.webp',
    logoFallback: '/logos/brand-main.png',
    link: '/p/ma-niftach?from=programs',
    accentColor: '#54634f',
    borderStyle:
      'border-2 border-[#54634f]/40 hover:border-[#54634f] shadow-[0_8px_30px_rgba(84,99,79,0.1)] hover:shadow-xl',
    buttonStyle: 'bg-[#54634f] hover:bg-[#2D5043] text-white',
    cardBg: 'bg-gradient-to-b from-[#fcfdf9] via-[#f3f6f0] to-[#e8eee4]',
  },
  {
    id: 'highlights',
    name: 'היילייטס',
    tabSubtitle: 'נשים בעולם העבודה',
    subtitle: 'נשים בעולם העבודה',
    tabInactiveStyle:
      'bg-[#EFF4F9] text-[#1e3d59] border-2 border-[#1e3d59] hover:bg-[#DFEAF3] shadow-xs',
    tabActiveStyle:
      'bg-[#1e3d59] text-white border-2 border-[#112435] shadow-md ring-2 ring-offset-2 ring-[#1e3d59]',
    bodyParagraphs: [
      'תוכניות המשלבות רווחה אישית, התפתחות מקצועית, נוכחות והשפעה, בהתאם לאג\'נדה ולמטרות הארגון.',
    ],
    actionButtonText: 'להכיר את היילייטס',
    logoUrl: '/logos/highlights.webp',
    logoFallback: '/logos/highlights.png',
    link: '/p/highlights?from=programs',
    accentColor: '#204c8e',
    borderStyle:
      'border-2 border-[#204c8e]/30 hover:border-[#204c8e] shadow-[0_8px_30px_rgba(32,76,142,0.08)] hover:shadow-xl',
    buttonStyle: 'bg-[#204c8e] hover:bg-[#183a6d] text-white',
    cardBg: 'bg-gradient-to-b from-[#f9fafc] via-[#f1f4f9] to-[#e4eaf3]',
  },
  {
    id: 'the-tent',
    name: 'האוהל',
    tabSubtitle: 'מנהיגות בקהילות',
    subtitle: 'מנהיגות בקהילות',
    tabInactiveStyle:
      'bg-[#FBF6F0] text-[#a8672a] border-2 border-[#a8672a] hover:bg-[#F5E8DC] shadow-xs',
    tabActiveStyle:
      'bg-[#a8672a] text-white border-2 border-[#734316] shadow-md ring-2 ring-offset-2 ring-[#a8672a]',
    bodyParagraphs: [
      'תוכנית המחברת בין החוזקות האישיות של נשים לבין יוזמה, מנהיגות ועשייה משותפת בקהילה.',
    ],
    actionButtonText: 'להכיר את האוהל',
    logoUrl: '/logos/the-tent.webp',
    logoFallback: '/logos/the-tent.png',
    link: '/p/the-tent?from=programs',
    accentColor: '#a8672a',
    borderStyle:
      'border-2 border-[#a8672a]/30 hover:border-[#a8672a] shadow-[0_8px_30px_rgba(168,103,42,0.08)] hover:shadow-xl',
    buttonStyle: 'bg-[#a8672a] hover:bg-[#8c5421] text-white',
    cardBg: 'bg-gradient-to-b from-[#fffcf9] via-[#fdf7f0] to-[#f7ece0]',
  },
  {
    id: 'custom-space',
    name: 'מרחב בהתאמה אישית',
    tabSubtitle: 'פיתוח פעילות ייחודית',
    tabInactiveStyle:
      'bg-[#FFF3EB] text-[#C56B3E] border-2 border-[#C56B3E] hover:bg-[#FFE5D2] shadow-xs',
    tabActiveStyle:
      'bg-[#C56B3E] text-white border-2 border-[#9F4F24] shadow-md ring-2 ring-offset-2 ring-[#C56B3E]',
    bodyParagraphs: [
      'יש לכם קהל, רעיון או נושא שתרצו לקדם? נפתח יחד פעילות מתאימה, ממפגש אחד ועד סדרת מפגשים או יום חווייתי.',
    ],
    actionButtonText: 'בואו נדבר',
    scrollToContactOrg: true,
    accentColor: '#C56B3E',
    borderStyle:
      'border-2 border-brand-orange/45 hover:border-brand-orange shadow-[0_8px_30px_rgba(197,107,62,0.08)] hover:shadow-xl',
    buttonStyle:
      'bg-gradient-to-r from-[#C56B3E] to-[#B85D19] hover:from-[#B85D19] hover:to-[#93542B] text-white',
    cardBg: 'bg-gradient-to-b from-[#fffbf7] via-[#fff7ef] to-[#ffeedd]',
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
      className="min-h-screen bg-brand-cream text-gray-800 font-sans selection:bg-brand-orange/20 selection:text-brand-green"
      dir="rtl"
    >
      {/* 1. תפריט ניווט עליון */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-beige/90 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 hover:opacity-95 transition-opacity group shrink-0"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 border-brand-green/30 shadow-xs flex items-center justify-center overflow-hidden bg-white p-1 group-hover:scale-105 transition-transform">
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
              <span className="text-xl sm:text-2xl font-black text-brand-green tracking-tight leading-none">
                בין לבין
              </span>
              <span className="text-xs font-bold text-brand-orange tracking-normal mt-0.5">
                מרחבים לנשים
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-bold text-gray-700">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="hover:text-brand-orange transition-colors cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleShareSite}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-brand-orange/10 hover:bg-brand-orange text-brand-orange hover:text-white border border-brand-orange/30 py-2 px-3 sm:px-3.5 rounded-full transition-all cursor-pointer"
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
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-[#25D366]/15 hover:bg-[#25D366] text-brand-green hover:text-white border border-[#25D366]/40 py-2 px-3 sm:px-3.5 rounded-full transition-all cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">שיחה בוואטסאפ</span>
              <span className="sm:hidden">וואטסאפ</span>
            </button>

            <button
              type="button"
              onClick={() => setIsNavOpen(!isNavOpen)}
              className="lg:hidden p-2 rounded-full border border-gray-200 text-gray-700 hover:text-brand-orange hover:bg-gray-50 transition-colors cursor-pointer"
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
          <div className="lg:hidden border-t border-brand-beige bg-white px-5 py-4 space-y-1 text-right shadow-xl">
            <button
              type="button"
              onClick={() => {
                setIsNavOpen(false);
                handleShareSite();
              }}
              className="flex items-center gap-2 w-full py-2.5 text-base font-bold text-brand-orange border-b border-gray-100 text-right cursor-pointer"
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
                    ? 'text-gray-800 hover:text-brand-orange border-b border-gray-100'
                    : 'text-brand-green hover:text-brand-orange'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 2. הפתיח הראשי */}
        <section className="relative pt-8 sm:pt-12 pb-8 sm:pb-10 px-4 sm:px-6 overflow-hidden bg-brand-cream">
          <ButterflyIcon
            size={240}
            className="absolute -top-14 -right-20 opacity-5 animate-drift pointer-events-none hidden md:block"
          />
          <ButterflyIcon
            size={180}
            className="absolute -bottom-12 -left-16 opacity-5 animate-float pointer-events-none hidden md:block"
          />

          <div className="max-w-4xl mx-auto text-center relative z-10 space-y-4 sm:space-y-5">
            <div className="flex justify-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 border-4 border-brand-green/30 shadow-lg flex items-center justify-center">
                <img
                  src={MAIN_BRAND_LOGO_URL}
                  alt="בין לבין לוגו"
                  className="w-full h-full object-contain rounded-full"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== MAIN_BRAND_LOGO_FALLBACK) {
                      target.src = MAIN_BRAND_LOGO_FALLBACK;
                    }
                  }}
                />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-4xl sm:text-5xl md:text-6xl font-black text-brand-green tracking-tight leading-none">
                בין לבין
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl font-extrabold text-brand-orange tracking-tight">
                מרחבים לנשים
              </p>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-[42px] font-black text-gray-900 tracking-tight leading-[1.2] text-center pt-1">
              <span className="block">לא סופרות שנים.</span>
              <span className="block text-brand-orange mt-1">
                משתמשות בהן לטובתנו.
              </span>
            </h1>

            <p className="text-base sm:text-xl md:text-2xl font-extrabold text-[#2D5043] leading-snug max-w-3xl mx-auto">
              סדנאות, תוכניות עומק וחוויות לנשים, סביב השאלות, השינויים והאפשרויות שמביאה איתה כל תקופת חיים.
            </p>

            <p className="font-black text-2xl sm:text-3xl md:text-4xl text-brand-green tracking-wide">
              מפגש. תוכן. חוויה.
            </p>

            <div className="max-w-3xl mx-auto bg-white/95 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-brand-orange/30 shadow-sm text-center">
              <p className="text-base sm:text-lg md:text-xl font-bold text-gray-800 leading-relaxed">
                כל מרחב קצת אחר. בכולם יש מקום לידע מקצועי שפותח את הראש, להתנסויות מפתיעות ולשיחות עם נשים מעניינות.
              </p>
            </div>

            <p className="text-base sm:text-lg font-black text-brand-green pt-1">
              לנשים פרטיות, לקהילות ולארגונים
            </p>

            {/* שני כפתורי בחירה לפי קהל יעד */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 max-w-2xl mx-auto">
              <button
                type="button"
                onClick={() => scrollToSection('programs')}
                aria-pressed={activeCatalog === 'private'}
                className={`w-full py-3.5 sm:py-4 px-5 bg-brand-orange hover:bg-brand-green text-white font-black text-base sm:text-lg rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  activeCatalog === 'private'
                    ? 'ring-2 ring-offset-2 ring-brand-orange'
                    : 'opacity-90 hover:opacity-100'
                }`}
              >
                אני מחפשת חוויה לעצמי
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('organizations')}
                aria-pressed={activeCatalog === 'organization'}
                className={`w-full py-3.5 sm:py-4 px-5 bg-[#204c8e] hover:bg-[#143564] text-white font-black text-base sm:text-lg rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer ${
                  activeCatalog === 'organization'
                    ? 'ring-2 ring-offset-2 ring-[#204c8e]'
                    : 'opacity-90 hover:opacity-100'
                }`}
              >
                אני מחפשת פעילות לקהילה או לארגון
              </button>
            </div>
          </div>
        </section>

        {/* 5. גלריית התוכניות לנשים (מוצגת רק בבחירת נשים פרטיות) */}
        {activeCatalog === 'private' && (
        <section
          id="programs"
          className="py-10 sm:py-14 px-4 sm:px-6 bg-white border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 max-w-3xl mx-auto space-y-3">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-green tracking-tight leading-tight">
                לכל אחת יש את הבין לבין שלה
              </h2>
              <p className="text-lg sm:text-xl font-black text-brand-orange">
                מה מעסיק אותך בתקופה הזו בחיים?
              </p>
              <ul className="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-right text-sm sm:text-base text-gray-700 font-medium pt-0.5">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>להבין את השינויים של אמצע החיים</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>לגלות אפשרויות חדשות</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>לקדם שינוי שכבר מזמן חשבת עליו</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                  <span>פשוט לצאת מהשגרה ולחוות משהו אחר</span>
                </li>
              </ul>
              <p className="text-base sm:text-lg font-bold text-gray-800 pt-1">
                מוזמנת להכיר את המרחבים שיצרנו.
              </p>
            </div>

            {/* חלון גלריה מאוחד הכולל את הלשוניות בפנים */}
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
                <div className="relative max-w-4xl mx-auto rounded-3xl bg-white border-2 border-brand-green/20 shadow-lg overflow-hidden">
                  {/* לשוניות בחירה בתוך חלון הגלריה */}
                  <div className="bg-brand-cream/80 border-b border-gray-200/80 p-2.5 sm:p-3">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                      {WOMEN_PROGRAMS.map((item, idx) => {
                        const isActive = activeWomenProductIdx === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveWomenProductIdx(idx)}
                            className={`p-2 sm:py-2.5 sm:px-2 rounded-2xl text-center transition-all flex flex-col justify-center cursor-pointer ${
                              isActive ? item.tabActiveStyle : item.tabInactiveStyle
                            } ${idx === WOMEN_PROGRAMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                          >
                            <span className="text-xs sm:text-sm font-black tracking-tight">
                              {item.nameNode || item.name}
                            </span>
                            <span
                              className={`text-[10px] sm:text-[11px] font-bold leading-tight mt-0.5 ${
                                isActive ? 'text-white/95' : 'opacity-90'
                              }`}
                            >
                              {item.tabSubtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* תוכן התוכנית הפעילה בתוך החלון */}
                  <div
                    onTouchStart={handleWomenTouchStart}
                    onTouchMove={handleWomenTouchMove}
                    onTouchEnd={handleWomenTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                    className={`${prod.cardBg} p-5 sm:p-8 text-right relative select-none`}
                  >
                    {/* סרגל מעבר בין כרטיסים */}
                    <div className="flex items-center justify-between gap-3 mb-5 pb-3.5 border-b border-gray-200/60">
                      <div className="flex items-center gap-3 min-w-0">
                        {prod.logoUrl && (
                          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 border-2 border-gray-200 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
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
                          <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                            {prod.nameNode || prod.name}
                          </h3>
                          {prod.subtitle && (
                            <p className="text-xs sm:text-sm font-bold text-gray-600 mt-0.5">
                              {prod.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveWomenProductIdx(prevIdx)}
                          className="p-2 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-brand-orange border border-gray-200 shadow-xs transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                          title="לתוכנית הקודמת"
                          aria-label="לתוכנית הקודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span className="hidden sm:inline">הקודמת</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveWomenProductIdx(nextIdx)}
                          className="p-2 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-brand-orange border border-gray-200 shadow-xs transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                          title="לתוכנית הבאה"
                          aria-label="לתוכנית הבאה"
                        >
                          <span className="hidden sm:inline">הבאה</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {prod.hook && (
                      <div className="mb-4 bg-white/85 p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                        <p className="text-base sm:text-lg text-gray-900 font-black leading-snug">
                          {prod.hook}
                        </p>
                      </div>
                    )}

                    <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed font-medium mb-6">
                      {prod.bodyParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-200/70 flex flex-col sm:flex-row items-center gap-3">
                      <Link
                        to={prod.link || '/'}
                        className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black transition-all shadow-sm hover:shadow-md cursor-pointer text-center`}
                      >
                        <span>{prod.actionButtonNode || prod.actionButtonText}</span>
                        <ArrowLeft className="w-4 h-4 shrink-0" />
                      </Link>

                      <a
                        href={productWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm sm:text-base border border-gray-300 shadow-xs transition-colors cursor-pointer"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-emerald-600" />
                        <span>שאלי אותנו על תוכנית זו</span>
                      </a>
                    </div>

                    {/* נקודות דפדוף בתחתית חלון הגלריה */}
                    <div className="flex items-center justify-center gap-2 mt-5 pt-2">
                      {WOMEN_PROGRAMS.map((p, dotIdx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveWomenProductIdx(dotIdx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeWomenProductIdx === dotIdx
                              ? 'w-8 bg-brand-orange'
                              : 'w-2.5 bg-gray-300 hover:bg-gray-400'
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
          className="py-10 sm:py-14 px-4 sm:px-6 bg-[#f7f9fc] border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 max-w-3xl mx-auto space-y-2.5">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1e3d59] tracking-tight leading-tight">
                את המרחבים שלנו אנחנו מביאות גם אליכם
              </h2>
              <p className="text-base sm:text-lg font-black text-[#204c8e]">
                למועצות, עיריות, מרכזים קהילתיים, קהילות, חברות וארגונים.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                מחפשים תוכן איכותי לנשות הקהילה או הארגון? מתוך מגוון המרחבים שפיתחנו, נבחר יחד את התכנים ואת מבנה הפעילות בהתאם לקהל, לצרכים ולמטרות שתרצו לקדם.
              </p>
            </div>

            {/* חלון גלריה מאוחד לקהילות וארגונים הכולל את הלשוניות בפנים */}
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
                <div className="relative max-w-4xl mx-auto rounded-3xl bg-white border-2 border-[#204c8e]/20 shadow-lg overflow-hidden">
                  {/* לשוניות בחירה בתוך חלון הגלריה */}
                  <div className="bg-[#eef3fa]/90 border-b border-gray-200/80 p-2.5 sm:p-3">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                      {ORG_PROGRAMS.map((item, idx) => {
                        const isActive = activeOrgProductIdx === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveOrgProductIdx(idx)}
                            className={`p-2 sm:py-2.5 sm:px-2 rounded-2xl text-center transition-all flex flex-col justify-center cursor-pointer ${
                              isActive ? item.tabActiveStyle : item.tabInactiveStyle
                            } ${idx === ORG_PROGRAMS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                          >
                            <span className="text-xs sm:text-sm font-black tracking-tight leading-snug">
                              {item.nameNode || item.name}
                            </span>
                            <span
                              className={`text-[10px] sm:text-[11px] font-bold leading-tight mt-0.5 ${
                                isActive ? 'text-white/95' : 'opacity-90'
                              }`}
                            >
                              {item.tabSubtitle}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* תוכן התוכנית הפעילה בתוך החלון */}
                  <div
                    onTouchStart={handleOrgTouchStart}
                    onTouchMove={handleOrgTouchMove}
                    onTouchEnd={handleOrgTouchEnd}
                    style={{ touchAction: 'pan-y' }}
                    className={`${prod.cardBg} p-5 sm:p-8 text-right relative select-none`}
                  >
                    {/* סרגל מעבר בין כרטיסים */}
                    <div className="flex items-center justify-between gap-3 mb-5 pb-3.5 border-b border-gray-200/60">
                      <div className="flex items-center gap-3 min-w-0">
                        {prod.logoUrl && (
                          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white p-1.5 border-2 border-gray-200 shadow-sm flex items-center justify-center shrink-0 overflow-hidden">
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
                          <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                            {prod.nameNode || prod.name}
                          </h3>
                          {prod.subtitle && (
                            <p className="text-xs sm:text-sm font-bold text-gray-600 mt-0.5">
                              {prod.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveOrgProductIdx(prevIdx)}
                          className="p-2 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-[#204c8e] border border-gray-200 shadow-xs transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                          title="לתוכנית הקודמת"
                          aria-label="לתוכנית הקודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                          <span className="hidden sm:inline">הקודמת</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveOrgProductIdx(nextIdx)}
                          className="p-2 rounded-full bg-white/95 hover:bg-white text-gray-700 hover:text-[#204c8e] border border-gray-200 shadow-xs transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                          title="לתוכנית הבאה"
                          aria-label="לתוכנית הבאה"
                        >
                          <span className="hidden sm:inline">הבאה</span>
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {prod.hook && (
                      <div className="mb-4 bg-white/85 p-4 rounded-2xl border border-gray-200/80 shadow-xs">
                        <p className="text-base sm:text-lg text-gray-900 font-black leading-snug">
                          {prod.hook}
                        </p>
                      </div>
                    )}

                    <div className="space-y-3 text-sm sm:text-base text-gray-700 leading-relaxed font-medium mb-5">
                      {prod.bodyParagraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* רשימת קישורים ישירים ל-4 התוכניות הקיימות בכרטיס 1 */}
                    {prod.directLinks && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                        {prod.directLinks.map((dl) => (
                          <Link
                            key={dl.to}
                            to={dl.to}
                            className="flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-white hover:bg-[#204c8e] text-[#1e3d59] hover:text-white border border-[#204c8e]/25 font-bold text-sm sm:text-base shadow-xs transition-all group"
                          >
                            <span>{dl.label}</span>
                            <ArrowLeft className="w-4 h-4 shrink-0 text-[#204c8e] group-hover:text-white transition-colors" />
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="pt-4 border-t border-gray-200/70 flex flex-col sm:flex-row items-center gap-3">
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
                          className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black transition-all shadow-sm hover:shadow-md cursor-pointer text-center`}
                        >
                          <span>{prod.actionButtonText}</span>
                          <ArrowLeft className="w-4 h-4 shrink-0" />
                        </button>
                      ) : (
                        <Link
                          to={prod.link || '/'}
                          className={`w-full sm:flex-1 inline-flex items-center justify-center gap-2 ${prod.buttonStyle} py-3.5 px-5 rounded-2xl text-sm sm:text-base font-black transition-all shadow-sm hover:shadow-md cursor-pointer text-center`}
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
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl bg-white hover:bg-gray-50 text-gray-800 font-bold text-sm sm:text-base border border-gray-300 shadow-xs transition-colors cursor-pointer"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-emerald-600" />
                          <span>דברו איתנו על תוכנית זו</span>
                        </a>
                      )}
                    </div>

                    {/* נקודות דפדוף בתחתית חלון הגלריה */}
                    <div className="flex items-center justify-center gap-2 mt-5 pt-2">
                      {ORG_PROGRAMS.map((p, dotIdx) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setActiveOrgProductIdx(dotIdx)}
                          className={`h-2.5 rounded-full transition-all cursor-pointer ${
                            activeOrgProductIdx === dotIdx
                              ? 'w-8 bg-[#204c8e]'
                              : 'w-2.5 bg-gray-300 hover:bg-gray-400'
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
          className="py-10 sm:py-12 px-4 sm:px-6 bg-brand-cream border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden border border-brand-green/20 shadow-sm bg-brand-cream">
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
              className="absolute inset-0 bg-brand-cream/30 pointer-events-none"
            />

            <div className="relative z-10 p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* קובייה עם רקע לבן למלל */}
              <div className="md:col-span-7 bg-white/95 rounded-2xl p-5 sm:p-7 border border-brand-green/15 shadow-sm text-right space-y-3.5">
                <p className="text-xs sm:text-sm font-black text-brand-orange">
                  מה נפתח? | ערב היכרות חווייתי
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-brand-green tracking-tight leading-snug">
                  רוצה להכיר אותנו קצת יותר מקרוב?
                </h2>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                  בואי לערב קליל ומהנה סביב משחק השיחות והשיתופים שפיתחנו. הזדמנות לפגוש נשים מעניינות, לצחוק, לשתף ולקבל טעימה קטנה מעולם התוכן של בין לבין.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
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
                    className={`px-5 py-2.5 rounded-xl font-black text-sm text-white shadow-sm hover:shadow-md transition-all cursor-pointer ${
                      activeCatalog === 'organization'
                        ? 'bg-[#204c8e] hover:bg-[#143564]'
                        : 'bg-brand-orange hover:bg-brand-green'
                    }`}
                  >
                    {activeCatalog === 'private'
                      ? 'רוצה לשמוע על ערב "מה נפתח?"'
                      : 'להזמנת ערב היכרות "מה נפתח?"'}
                  </button>
                  <Link
                    to="/p/ma-niftach?from=programs"
                    className="px-4 py-2.5 rounded-xl font-bold text-sm text-brand-green bg-brand-cream hover:bg-brand-beige/70 border border-brand-green/20 transition-colors"
                  >
                    לפרטים על המשחק
                  </Link>
                </div>
              </div>

              {/* מסגרת סרטון קומפקטית — מוטמעת בדף בלבד, ללא הפעלה אוטומטית וללא יציאה מהאתר */}
              <div className="md:col-span-5 flex justify-center">
                <div className="w-full max-w-[230px] sm:max-w-[245px] rounded-2xl overflow-hidden border-2 border-white/90 shadow-lg bg-[#16201b]">
                  <div className="relative aspect-[9/16] max-h-[400px] w-full">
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
          className="pt-10 sm:pt-12 bg-[#fbf8f4] border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand-green">
              רגעים מתוך המרחבים שלנו
            </h2>
          </div>
          <BrandGallerySlider />
        </section>

        {/* 8. נעים להכיר — גרסה תמציתית וקומפקטית */}
        <section
          id="team"
          className="py-8 sm:py-10 px-4 sm:px-6 bg-white border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto">
            {/* כרטיס היכרות משותף אחד — נקי, אישי וקומפקטי */}
            <div className="bg-brand-cream/70 rounded-3xl p-5 sm:p-8 border border-brand-orange/25 shadow-sm space-y-5">
              <div className="text-center space-y-2 max-w-2xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-brand-green tracking-tight">
                  נעים להכיר
                </h2>
                <p className="text-sm sm:text-base text-gray-800 leading-relaxed">
                  אנחנו דלית ואלסי, מייסדות בין לבין. שנים של הובלת קהילות נשים, יכולות משלימות וסקרנות משותפת הן הבסיס לכל מה שאנחנו יוצרות.
                </p>
              </div>

              {/* התמונה המשותפת בפרופורציות המקוריות ללא חיתוך פנים (דלית מימין, אלסי משמאל) */}
              <div className="max-w-[270px] sm:max-w-[320px] mx-auto rounded-2xl overflow-hidden shadow-sm border border-brand-orange/20 bg-brand-cream">
                <img
                  src={JOINT_FOUNDERS_PHOTO_URL}
                  alt="דלית כורה ואלסי זיסלמן - בין לבין"
                  className="w-full h-auto block"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      '/dalit-and-elsie.png';
                  }}
                />
              </div>

              {/* שני טורים קצרים בהתאם למיקומן בתמונה המשותפת: דלית בימין, אלסי בשמאל */}
              <div className="grid grid-cols-2 gap-4 sm:gap-8 pt-4 border-t border-brand-orange/20 text-right">
                {/* טור ימין — דלית כורה */}
                <div className="flex flex-col justify-between gap-3 pl-2 sm:pl-4 border-l border-brand-orange/15">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-xl font-black text-brand-green leading-tight">
                      דלית כורה
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-brand-green/85 leading-snug">
                      פיתוח תוכן, קהילות והפקת חוויות
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pt-0.5">
                      מחברת בין רעיונות ואנשים והופכת מחשבות לתוכניות ולחוויות.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openWaPicker('dalit')}
                      className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-brand-green hover:bg-[#1e3d31] text-white font-bold text-[11px] sm:text-xs shadow-xs transition-all cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span>שיחה עם דלית</span>
                    </button>
                  </div>
                </div>

                {/* טור שמאל — אלסי זיסלמן */}
                <div className="flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-xl font-black text-brand-green leading-tight">
                      אלסי זיסלמן
                    </h3>
                    <p className="text-[11px] sm:text-xs font-bold text-brand-orange leading-snug">
                      הנחיה, הרצאות וליווי תהליכים
                    </p>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pt-0.5">
                      מנחה, מרצה וטריינרית NLP, משלבת כלים מעשיים וזוויות מבט חדשות.
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => openWaPicker('elsie')}
                      className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full bg-brand-orange hover:bg-[#a8582d] text-white font-bold text-[11px] sm:text-xs shadow-xs transition-all cursor-pointer"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span>שיחה עם אלסי</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 9. גלריית ההמלצות */}
        <section
          id="testimonials"
          className="py-10 sm:py-14 px-4 sm:px-6 bg-gradient-to-b from-[#FFFDF9] via-white to-brand-cream/60 border-b border-brand-beige/80 scroll-mt-20"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-green tracking-tight text-center mb-6 sm:mb-8">
              משתתפות ממליצות מהלב
            </h2>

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
                    className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-brand-orange/30 shadow-md text-right relative flex flex-col justify-between min-h-[230px] sm:min-h-[250px] select-none"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-black px-3 py-1 rounded-full border ${currentT.programColor}`}
                        >
                          {currentT.program}
                        </span>
                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(5)].map((_, idx) => (
                            <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setActiveTestimonialIdx(prevTIdx)}
                          className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-brand-orange transition-colors cursor-pointer"
                          title="המלצה קודמת"
                          aria-label="המלצה קודמת"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-black text-gray-400 px-1">
                          {activeTestimonialIdx + 1}/
                          {WEBSITE_TESTIMONIALS.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTestimonialIdx(nextTIdx)}
                          className="p-1.5 rounded-full hover:bg-gray-100 text-gray-600 hover:text-brand-orange transition-colors cursor-pointer"
                          title="המלצה הבאה"
                          aria-label="המלצה הבאה"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mb-5 space-y-2">
                      <Quote className="w-6 h-6 text-brand-orange/40 rotate-180" />
                      <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-medium italic">
                        &quot;{currentT.quote}&quot;
                      </p>
                    </div>

                    <div className="pt-3 border-t border-brand-beige flex items-center justify-end">
                      <span className="text-base sm:text-lg font-black text-brand-green">
                        {currentT.author}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-4">
                    {WEBSITE_TESTIMONIALS.map((_, dotIdx) => (
                      <button
                        key={dotIdx}
                        type="button"
                        onClick={() => setActiveTestimonialIdx(dotIdx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          activeTestimonialIdx === dotIdx
                            ? 'w-7 bg-brand-orange'
                            : 'w-2.5 bg-gray-300 hover:bg-gray-400'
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

        {/* 10. יצירת קשר */}
        <section
          id="contact"
          className="py-12 sm:py-16 px-4 sm:px-6 bg-brand-cream relative scroll-mt-20"
        >
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-9 border-2 border-brand-orange/30 shadow-md text-right space-y-5">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-green tracking-tight text-center">
              אז איפה נפגשות?
            </h2>

            <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#FFF4EB] rounded-2xl border border-brand-orange/20 max-w-lg mx-auto">
              <button
                type="button"
                onClick={() => {
                  setAudienceType('private');
                  setErrorMessage(null);
                }}
                className={`py-3 px-3 sm:px-4 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  audienceType === 'private'
                    ? 'bg-brand-orange text-white shadow-xs'
                    : 'text-gray-700 hover:text-brand-orange'
                }`}
              >
                <User className="w-4 h-4 shrink-0" />
                <span>אני מתעניינת לעצמי</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAudienceType('organization');
                  setErrorMessage(null);
                }}
                className={`py-3 px-3 sm:px-4 rounded-xl font-black text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                  audienceType === 'organization'
                    ? 'bg-[#204c8e] text-white border-[#183a6d] shadow-sm'
                    : 'bg-[#EBF2FA] text-[#204c8e] border-[#204c8e]/40 hover:bg-[#DCE7F5]'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" />
                <span>אני פונה מטעם קהילה או ארגון</span>
              </button>
            </div>

            {audienceType === 'private' ? (
              <div className="bg-[#FFF9F4] p-4 sm:p-5 rounded-2xl border border-brand-orange/20 text-center">
                <p className="text-base sm:text-lg font-bold text-gray-900 leading-relaxed">
                  מצאת משהו שמעניין אותך? נשמח להכיר ולספר לך עוד.
                </p>
              </div>
            ) : (
              <div className="bg-[#F0F5FA] p-4 sm:p-5 rounded-2xl border border-[#204c8e]/20 text-center">
                <p className="text-base sm:text-lg font-bold text-gray-900 leading-relaxed">
                  ספרי לנו על הקבוצה, הנושאים שתרצו לקדם והפעילות שאת מחפשת. נחשוב יחד מה יכול להתאים.
                </p>
              </div>
            )}

            {isSubmitted ? (
              <div className="bg-[#FFF4EB] border-2 border-[#C56B3E]/40 rounded-2xl p-8 text-center space-y-3">
                <h3 className="text-2xl font-black text-brand-green">
                  תודה רבה, הפרטים נשלחו בהצלחה!
                </h3>
                <p className="text-base text-gray-700">
                  נשמח ליצור איתך קשר בהקדם לשיחה אישית נעימה ומענה לכל שאלה.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-bold text-brand-orange underline cursor-pointer pt-2"
                >
                  שליחת פנייה נוספת
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-sm font-bold p-3 rounded-xl text-right">
                    {errorMessage}
                  </div>
                )}

                <div className="space-y-1">
                  <label
                    htmlFor="site-fullName"
                    className="block text-sm font-bold text-gray-800"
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                  />
                </div>

                {audienceType === 'organization' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label
                        htmlFor="site-orgName"
                        className="block text-sm font-bold text-gray-800"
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
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#204c8e] focus:ring-1 focus:ring-[#204c8e] bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="site-orgRole"
                        className="block text-sm font-bold text-gray-800"
                      >
                        תפקיד
                      </label>
                      <input
                        id="site-orgRole"
                        type="text"
                        value={orgRole}
                        onChange={(e) => setOrgRole(e.target.value)}
                        placeholder="תפקידך בארגון / בקהילה"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#204c8e] focus:ring-1 focus:ring-[#204c8e] bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label
                      htmlFor="site-phone"
                      className="block text-sm font-bold text-gray-800"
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
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="site-email"
                      className="block text-sm font-bold text-gray-800"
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
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                    />
                  </div>
                </div>

                {audienceType === 'private' ? (
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-sm font-bold text-gray-800">
                      איזו תוכנית מעניינת אותך? *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {PRIVATE_PROGRAM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setPrivateProgram(option);
                            setErrorMessage(null);
                          }}
                          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all text-center cursor-pointer ${
                            privateProgram === option
                              ? 'bg-brand-orange text-white border-brand-orange shadow-xs'
                              : 'bg-[#FFF9F4] text-gray-700 border-gray-200 hover:border-brand-orange/40'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 pt-1">
                    <label className="block text-sm font-bold text-gray-800">
                      מה מעניין אתכן? *
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {ORG_PROGRAM_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setOrgInterest(option);
                            setErrorMessage(null);
                          }}
                          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold border transition-all text-right cursor-pointer flex items-center justify-between gap-1 ${
                            orgInterest === option
                              ? 'bg-[#204c8e] text-white border-[#204c8e] shadow-xs'
                              : 'bg-[#FFF9F4] text-gray-700 border-gray-200 hover:border-[#204c8e]/40'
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

                <div className="space-y-1 pt-1">
                  <label
                    htmlFor="site-notes"
                    className="block text-sm font-bold text-gray-800"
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
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange bg-[#FFF9F4] text-base outline-none text-right transition-colors"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 text-white font-black text-lg rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 ${
                      audienceType === 'private'
                        ? 'bg-brand-orange hover:bg-brand-green'
                        : 'bg-[#204c8e] hover:bg-[#143564]'
                    }`}
                  >
                    {isSubmitting ? 'שולח...' : 'בואי נדבר'}
                  </button>
                </div>
              </form>
            )}

            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
              <span className="text-xs sm:text-sm font-bold text-gray-600">
                מעדיפה פנייה ישירה בוואטסאפ?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    openWaPicker(
                      'dalit',
                      audienceType === 'private' ? privateProgram : orgInterest
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold border border-emerald-300 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-600" />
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
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold border border-emerald-300 transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-600" />
                  <span>שיחה עם אלסי</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. תחתית האתר */}
      <footer className="bg-white border-t border-brand-beige py-9 pb-24 lg:pb-9 px-4 text-center text-xs text-gray-500 space-y-3">
        <p className="font-black text-base text-brand-green">
          בין לבין | מרחבים לנשים
        </p>
        <p className="text-sm font-bold text-brand-orange">
          מפגש. תוכן. חוויה.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleShareSite}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-cream hover:bg-brand-orange/10 text-brand-orange font-bold text-xs border border-brand-orange/30 transition-all cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>
              {isSharedCopied ? 'הקישור הועתק בהצלחה!' : 'שתפי את האתר עם חברות'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => openWaPicker('any')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-brand-green hover:text-white font-bold text-xs border border-[#25D366]/40 transition-all cursor-pointer"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
            <span>שיחה בוואטסאפ</span>
          </button>
        </div>
        <p className="text-[11px] text-gray-500 pt-1">
          דלית כורה:{' '}
          <a href="tel:0508353731" dir="ltr" className="font-bold hover:text-brand-orange">
            050-8353731
          </a>{' '}
          | אלסי זיסלמן:{' '}
          <a href="tel:0547458668" dir="ltr" className="font-bold hover:text-brand-orange">
            054-7458668
          </a>
        </p>
        <p className="text-[11px] text-gray-400">
          © {new Date().getFullYear()} כל הזכויות שמורות לבין לבין.
        </p>
      </footer>

      {/* סרגל ניווט תחתון בנייד */}
      <nav
        aria-label="סרגל ניווט תחתון מהיר"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-t border-brand-beige/90 py-1.5 px-1.5 shadow-2xl flex items-center justify-around text-center"
      >
        <button
          type="button"
          onClick={() => scrollToSection('programs')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-brand-orange py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-brand-orange" />
          <span className="text-[10px] font-black">המרחבים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('organizations')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#204c8e] py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Building2 className="w-4 h-4 text-[#204c8e]" />
          <span className="text-[10px] font-black">ארגונים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('team')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-brand-green py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Users className="w-4 h-4 text-brand-green" />
          <span className="text-[10px] font-black">הצוות</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('gallery')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-[#b23a5f] py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Flower2 className="w-4 h-4 text-[#b23a5f]" />
          <span className="text-[10px] font-black">רגעים</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('testimonials')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-amber-500 py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Quote className="w-4 h-4 text-amber-500" />
          <span className="text-[10px] font-black">המלצות</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="flex flex-col items-center gap-0.5 text-gray-700 hover:text-brand-orange py-1 px-1.5 rounded-xl transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4 text-[#204c8e]" />
          <span className="text-[10px] font-black">קשר</span>
        </button>

        <button
          type="button"
          onClick={() => openWaPicker('any')}
          className="flex flex-col items-center gap-0.5 bg-[#25D366] text-white py-1 px-2 rounded-xl shadow-xs transition-transform active:scale-95 cursor-pointer"
          title="וואטסאפ"
        >
          <WhatsAppIcon className="w-4 h-4 fill-white" />
          <span className="text-[10px] font-black">וואטסאפ</span>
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
              className="absolute top-4 left-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors cursor-pointer"
              aria-label="סגירה"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1.5 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200">
                <WhatsAppIcon className="w-3.5 h-3.5 fill-emerald-600" />
                <span>שיחה בוואטסאפ • אתר הבית בין לבין</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-brand-green">
                באיזו תוכנית את מתעניינת?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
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
                            : 'bg-[#FFF9F4] text-gray-800 border-gray-200 hover:border-brand-orange/50'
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
                <p className="text-[11px] font-black text-[#204c8e] mb-1.5">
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
                            ? 'bg-[#204c8e] text-white border-[#204c8e] shadow-xs'
                            : 'bg-[#F4F7FB] text-gray-800 border-gray-200 hover:border-[#204c8e]/50'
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
