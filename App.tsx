import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { trackPageVisit } from './utils/analyticsStorage';

const Recipes = lazy(() => import('./pages/Recipes'));
const LandingPage = lazy(() => import('./pages/LandingPage'));
const PartTwo = lazy(() => import('./pages/PartTwo'));
const MarketingPage = lazy(() => import('./pages/MarketingPage'));
const MwmPage = lazy(() => import('./pages/MwmPage'));
const MwmIntakeFormPage = lazy(() => import('./pages/MwmIntakeFormPage'));
const MwmResponsesPage = lazy(() => import('./pages/MwmResponsesPage'));
const InquiriesResponsesPage = lazy(() => import('./pages/InquiriesResponsesPage'));
const MidlifeMiniPage = lazy(() => import('./pages/mini/MidlifeMiniPage'));
const UpTo180MiniPage = lazy(() => import('./pages/mini/UpTo180MiniPage'));
const HighlightsMiniPage = lazy(() => import('./pages/mini/HighlightsMiniPage'));
const TheTentMiniPage = lazy(() => import('./pages/mini/TheTentMiniPage'));
const AheadOfYouMiniPage = lazy(() => import('./pages/mini/AheadOfYouMiniPage'));
const FlowTripsMiniPage = lazy(() => import('./pages/mini/FlowTripsMiniPage'));
const WhatsOpeningMiniPage = lazy(() => import('./pages/mini/WhatsOpeningMiniPage'));
const MiniPagesManager = lazy(() => import('./pages/mini/MiniPagesManager'));
const BrandLandingPage = lazy(() => import('./pages/BrandLandingPage'));
const MainWebsite = lazy(() => import('./pages/MainWebsite'));
const MidlifeMovementPage = lazy(() => import('./pages/MidlifeMovementPage'));
const SoulTrainingPage = lazy(() => import('./pages/SoulTrainingPage'));

import { 
  Sparkles, 
  Eye, 
  EyeOff, 
  Layers,
  ArrowRight
} from 'lucide-react';

const FloatingReturnToWebsite: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Hide on main website routes and on soul training landing page
  const isExcluded = 
    location.pathname === '/' || 
    location.pathname === '/home' || 
    location.pathname === '/site' || 
    location.pathname === '/website' ||
    location.pathname.includes('reut') ||
    location.pathname.includes('soul');

  // Determine target section based on query params
  const searchParams = new URLSearchParams(location.search);
  const fromParam = searchParams.get('from');
  const cameFromMainWebsite =
    fromParam === 'programs' ||
    fromParam === 'testimonials' ||
    fromParam === 'home' ||
    fromParam === 'website';

  if (isExcluded || !cameFromMainWebsite) {
    return null;
  }

  const targetSection = fromParam === 'testimonials' ? 'testimonials' : 'programs';
  const subtitle = targetSection === 'testimonials' ? 'לאזור ההמלצות' : 'לאזור התוכניות';

  const handleReturn = () => {
    navigate(`/?section=${targetSection}`);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9995] font-sans" dir="rtl">
      <button
        type="button"
        onClick={handleReturn}
        className="group flex items-center gap-2 sm:gap-2.5 bg-gradient-to-r from-[#2D5043] to-[#1E362D] hover:from-[#C56B3E] hover:to-[#A8582D] text-white px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-full shadow-2xl border-2 border-white/90 text-xs sm:text-sm font-black transition-all transform hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
        title="חזרה לאתר הבית של בין לבין"
        aria-label="חזרה לאתר הבית של בין לבין"
      >
        <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0 group-hover:rotate-12 transition-transform">
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </span>
        <div className="flex flex-col text-right">
          <span className="leading-none text-xs sm:text-sm font-black">חזרה לאתר הבית</span>
          <span className="text-[10px] text-amber-200/90 font-medium mt-0.5">
            {subtitle}
          </span>
        </div>
      </button>
    </div>
  );
};

const InternalNav: React.FC = () => {
  const location = useLocation();

  // Check strictly if we are in the development workspace on computer
  const isWorkspaceEnv = typeof window !== 'undefined' && (
    window.location.hostname.includes('ais-dev') ||
    window.location.hostname.includes('localhost') ||
    window.location.hostname.includes('127.0.0.1')
  );

  const [isVisible, setIsVisible] = React.useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('beinlevein_workspace_nav_visible');
        if (saved !== null) return saved === 'true';
      } catch {}
    }
    return true;
  });

  // In the published page / preview / client link - DO NOT RENDER ANYTHING AT ALL!
  if (!isWorkspaceEnv) {
    return null;
  }

  const toggleVisibility = () => {
    setIsVisible(prev => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        try {
          localStorage.setItem('beinlevein_workspace_nav_visible', String(next));
        } catch {}
      }
      return next;
    });
  };

  const mainTabs = [
    { 
      id: 'main-website', 
      name: 'אתר הבית (ראשי)', 
      path: '/', 
      isFlagship: true,
      badge: 'האתר'
    },
    { 
      id: 'home-landing', 
      name: 'דף הבית נחיתה (קודם)', 
      path: '/home-landing' 
    },
    { 
      id: 'midlife-workshop', 
      name: 'סדנת אמצע החיים (דף הנחיתה)', 
      path: '/midlife-workshop', 
      badge: 'הדגל'
    },
    { 
      id: 'soul-training', 
      name: 'אמצע החיים ✦ אימון לנשמה (רעות)', 
      path: '/soul-training',
      isSoul: true,
      badge: 'חדש'
    },
    { 
      id: 'ahead-of-you', 
      name: 'עוד לפנייך (60+)', 
      path: '/p/ahead-of-you',
      isAheadOfYou: true,
      badge: '60+'
    },
    { 
      id: 'midlife-movement', 
      name: 'עד 180°: מרעיון לתנועה', 
      path: '/midlife-movement',
      isMovement: true
    },
    {
      id: 'ma-niftach',
      name: 'מה נפתח? (משחק)',
      path: '/p/ma-niftach'
    },
    { 
      id: 'mwm', 
      name: 'בין לבין כיצ"י (MWM)', 
      path: '/mwm' 
    },
    { 
      id: 'mwm-form', 
      name: 'טופס "נעים להכיר" (למילוי)', 
      path: '/mwm-form' 
    },
    { 
      id: 'recipes', 
      name: 'ספר המתכונים', 
      path: '/recipes' 
    },
    { 
      id: 'responses', 
      name: 'מתעניינות בסדנה ופניות מהאתר', 
      path: '/responses?code=9672',
      isHighlight: true
    },
    { 
      id: 'mwm-responses', 
      name: 'תשובות שאלון כיצ"י', 
      path: '/mwm-responses?code=9672' 
    },
  ];

  const currentPath = location.pathname;

  return (
    <>
      {/* If collapsed in workspace, show small floating pill to reopen */}
      {!isVisible && (
        <button
          onClick={toggleVisibility}
          className="fixed bottom-4 right-4 z-[9999] bg-[#2D5043] hover:bg-[#C56B3E] text-white px-4 py-2.5 rounded-full shadow-2xl border-2 border-white/80 text-xs font-black flex items-center gap-2 transition-all transform hover:scale-105 cursor-pointer"
          title="פתח לשוניות ניווט בסביבת עבודה"
        >
          <Layers className="w-4 h-4 text-amber-300" />
          <span>לשוניות סביבת עבודה</span>
          <Eye className="w-3.5 h-3.5 text-white/80" />
        </button>
      )}

      {/* Main Workspace Navigation Bar - Only in Workspace */}
      {isVisible && (
        <aside aria-label="סרגל ניווט סביבת עבודה" className="sticky top-0 z-[9999] w-full bg-[#1e2f27] text-white border-b-2 border-[#C56B3E]/60 shadow-xl backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2.5">
            
            {/* Right: Badge & Tabs */}
            <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
              <div className="flex items-center gap-1.5 pl-2 border-l border-white/20 ml-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[11px] font-black tracking-wide text-amber-300 whitespace-nowrap">
                  סביבת עבודה:
                </span>
              </div>

              {/* Main Tabs */}
              <div className="flex items-center flex-wrap gap-1.5">
                {mainTabs.map((tab) => {
                  const isActive = currentPath === tab.path || 
                    (tab.id === 'main-website' && (currentPath === '' || currentPath === '/' || currentPath === '/home' || currentPath === '/site' || currentPath === '/website')) ||
                    (tab.id === 'home-landing' && (currentPath === '/home-landing' || currentPath === '/brand-landing' || currentPath === '/landing' || currentPath === '/all-programs' || currentPath === '/women-programs')) ||
                    (tab.id === 'midlife-workshop' && (currentPath === '/midlife-workshop' || currentPath === '/midlife-full' || currentPath === '/workshop')) ||
                    (tab.id === 'soul-training' && (currentPath === '/soul-training' || currentPath === '/reut' || currentPath === '/midlife-soul' || currentPath === '/soul')) ||
                    (tab.id === 'ahead-of-you' && (currentPath === '/p/ahead-of-you' || currentPath === '/ahead-of-you')) ||
                    (tab.id === 'midlife-movement' && (currentPath === '/midlife-movement' || currentPath === '/movement' || currentPath === '/motion')) ||
                    (tab.id === 'responses' && (currentPath === '/responses' || currentPath === '/inquiries'));

                  return (
                    <NavLink
                      key={tab.id}
                      to={tab.path}
                      className={
                        tab.isFlagship
                          ? `px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                              isActive
                                ? 'bg-[#C56B3E] text-white ring-2 ring-amber-300 shadow-md font-black scale-105'
                                : 'bg-gradient-to-r from-[#C56B3E]/90 to-[#B85D19]/90 text-white hover:brightness-110 border border-amber-300/40'
                            }`
                          : tab.isSoul
                          ? `px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                              isActive
                                ? 'bg-[#0E7490] text-white ring-2 ring-cyan-300 shadow-md font-black scale-105'
                                : 'bg-[#0E7490]/85 text-white hover:bg-[#0E7490] border border-cyan-300/40'
                            }`
                          : tab.isAheadOfYou
                          ? `px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                              isActive
                                ? 'bg-[#b23a5f] text-white ring-2 ring-pink-300 shadow-md font-black scale-105'
                                : 'bg-[#b23a5f]/85 text-white hover:bg-[#b23a5f] border border-pink-300/40'
                            }`
                          : tab.isMovement
                          ? `px-3 py-1.5 rounded-full text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-sm ${
                              isActive
                                ? 'bg-[#204C8E] text-white ring-2 ring-sky-300 shadow-md font-black scale-105'
                                : 'bg-[#204C8E]/85 text-white hover:bg-[#204C8E] border border-blue-300/40'
                            }`
                          : tab.isHighlight
                          ? `px-2.5 py-1 rounded-full text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer ${
                              isActive
                                ? 'bg-amber-400 text-gray-950 font-black shadow-md ring-2 ring-amber-300'
                                : 'bg-amber-400/20 text-amber-200 hover:bg-amber-400 hover:text-gray-950 border border-amber-400/30'
                            }`
                          : `px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                              isActive
                                ? 'bg-white text-[#1e2f27] shadow-sm font-black'
                                : 'bg-white/10 text-gray-200 hover:bg-white/25 hover:text-white border border-white/15'
                            }`
                      }
                    >
                      {tab.isFlagship && <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
                      <span>{tab.name}</span>
                    </NavLink>
                  );
                })}

              </div>
            </div>

            {/* Left Actions: Minimize button only */}
            <div className="flex items-center gap-2 mr-auto">
              <button
                onClick={toggleVisibility}
                className="p-1 rounded-full hover:bg-white/20 text-gray-400 hover:text-white transition-colors cursor-pointer"
                title="מזער סרגל לשוניות"
              >
                <EyeOff className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </aside>
      )}
    </>
  );
};

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch {}
  }, [pathname]);
  return null;
};

const PageLoader: React.FC = () => (
  <div
    dir="rtl"
    className="min-h-screen bg-[#F9F1EA] flex flex-col items-center justify-center p-6 text-center font-sans"
  >
    <div className="w-10 h-10 rounded-full border-4 border-[#982D49]/20 border-t-[#982D49] animate-spin mb-3" />
    <p className="text-base font-bold text-[#982D49]">טוען את הדף...</p>
  </div>
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('App render fallback triggered:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-[#F9F1EA] text-[#2C2422] flex items-center justify-center p-5 font-sans"
        >
          <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#D68B98]/35 text-center space-y-4">
            <h1 className="text-2xl font-bold text-[#982D49]">רגע קטן...</h1>
            <p className="text-base text-[#2C2422]/85 leading-relaxed">
              משהו השתבש בטעינת הדף בדפדפן זה. ניתן לנסות לרענן או לפנות אלינו ישירות בוואטסאפ:
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full py-3.5 px-6 rounded-full bg-[#982D49] text-white font-bold text-base cursor-pointer"
            >
              טעינה מחדש של הדף
            </button>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <a
                href="https://wa.me/972508353731"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-full bg-[#476653] text-white font-bold text-sm"
              >
                וואטסאפ לדלית (050-8353731)
              </a>
              <a
                href="https://wa.me/972547458668"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-full bg-[#476653] text-white font-bold text-sm"
              >
                וואטסאפ לאלסי (054-7458668)
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function safeDecode(str: string): string {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}

function hasAheadOfYouIntent(rawPath: string, rawSearch: string, rawHash: string, rawHref: string): boolean {
  const combined = [rawPath, rawSearch, rawHash, rawHref].map((v) => safeDecode(v || '').toLowerCase()).join(' ');
  return (
    combined.includes('ahead-of-you') ||
    combined.includes('od-lefanayich') ||
    combined.includes('od_lefanayich') ||
    combined.includes('עוד-לפנייך')
  );
}

function isAheadOfYouDedicatedHost(): boolean {
  if (typeof window === 'undefined') return false;
  const h = (window.location.hostname || '').toLowerCase();
  return (
    h.includes('ahedofyou') ||
    h.includes('aheadofyou') ||
    h.includes('ahead-of-you') ||
    h.includes('od-lefanayich') ||
    h.includes('odlefanayich')
  );
}

const FallbackRoute: React.FC = () => {
  const location = useLocation();
  const currentPath = (location.pathname || '').toLowerCase();
  const currentSearch = (location.search || '').toLowerCase();
  const rawHash = (typeof window !== 'undefined' ? window.location.hash || '' : '').toLowerCase();
  const rawHref = (typeof window !== 'undefined' ? window.location.href || '' : '').toLowerCase();

  const isRecipeIntent = 
    currentPath.includes('recipe') || 
    currentPath.includes('מתכונ') || 
    currentPath.includes('cookbook') || 
    currentPath.includes('matkonim') || 
    currentSearch.includes('recipe') || 
    currentSearch.includes('מתכונ') || 
    rawHash.includes('recipe') || 
    rawHash.includes('מתכונ') || 
    rawHref.includes('recipe') || 
    rawHref.includes('מתכונ');

  if (isRecipeIntent) {
    return <Recipes />;
  }

  const isSoulIntent = 
    currentPath.includes('reut') || 
    currentPath.includes('soul') || 
    currentSearch.includes('reut') || 
    currentSearch.includes('soul') || 
    rawHash.includes('reut') || 
    rawHash.includes('soul') || 
    rawHref.includes('reut') || 
    rawHref.includes('soul');

  if (isSoulIntent) {
    return <SoulTrainingPage />;
  }

  const hasSectionParam = currentSearch.includes('section=');

  if (!hasSectionParam && (isAheadOfYouDedicatedHost() || hasAheadOfYouIntent(currentPath, currentSearch, rawHash, rawHref))) {
    return <AheadOfYouMiniPage />;
  }

  const isBenLvenMwmHost = typeof window !== 'undefined' && 
    window.location.hostname.toLowerCase().includes('ben-lven-mwm');

  if (isBenLvenMwmHost) {
    return <LandingPage />;
  }

  return <MainWebsite />;
};

const CLEAN_PATH_REDIRECTS = [
  '/p/ahead-of-you',
  '/ahead-of-you',
  '/p/od-lefanayich',
  '/od-lefanayich',
  '/עוד-לפנייך',
  '/midlife-workshop',
  '/midlife-full',
  '/workshop',
  '/marketing',
  '/midlife-landing',
  '/soul-training',
  '/midlife-soul',
  '/reut',
  '/soul',
  '/midlife-movement',
  '/movement',
  '/motion',
  '/p/flowtrips',
  '/flowtrips',
  '/p/flow-trips',
  '/flow-trips',
  '/p/ma-niftach',
  '/ma-niftach',
  '/p/whats-opening',
  '/whats-opening',
  '/מה-נפתח',
  '/p/up-to-180',
  '/up-to-180',
  '/p/the-tent',
  '/the-tent',
  '/p/highlights',
  '/highlights',
  '/p/midlife',
  '/midlife',
  '/home-landing',
  '/brand-landing',
  '/women-programs',
  '/all-programs',
  '/programs',
  '/mwm-form',
  '/mwm-responses',
  '/ky-responses',
  '/mwm',
  '/ky-mwm',
  '/responses',
  '/inquiries',
  '/mini-admin',
];

function getCleanPathRedirectTarget(): string | null {
  if (typeof window === 'undefined') return null;
  const winHash = window.location.hash || '';
  if (winHash && winHash !== '#' && winHash !== '#/' && winHash !== '#_=_') return null;
  const rawPath = safeDecode(window.location.pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  if (rawPath === '/' || rawPath === '/index.html') return null;
  for (const route of CLEAN_PATH_REDIRECTS) {
    if (rawPath === route || rawPath.startsWith(route + '/')) {
      return route;
    }
  }
  return null;
}

const RootPage: React.FC = () => {
  const isBenLvenMwmHost = typeof window !== 'undefined' && 
    window.location.hostname.toLowerCase().includes('ben-lven-mwm');

  if (isBenLvenMwmHost) {
    return <LandingPage />;
  }

  if (typeof window !== 'undefined') {
    const rawHref = (window.location.href || '').toLowerCase();
    const rawHash = (window.location.hash || '').toLowerCase();
    const rawSearch = (window.location.search || '').toLowerCase();
    const rawPath = (window.location.pathname || '').toLowerCase();

    const isSoulIntent = 
      rawHref.includes('reut') || 
      rawHref.includes('soul') || 
      rawHash.includes('reut') || 
      rawHash.includes('soul') || 
      rawPath.includes('reut') || 
      rawPath.includes('soul') || 
      rawSearch.includes('reut') || 
      rawSearch.includes('soul');

    if (isSoulIntent) {
      return <SoulTrainingPage />;
    }

    const hasSectionParam = rawSearch.includes('section=');

    if (!hasSectionParam && (isAheadOfYouDedicatedHost() || hasAheadOfYouIntent(rawPath, rawSearch, rawHash, rawHref))) {
      return <AheadOfYouMiniPage />;
    }

    // Avoid flashing MainWebsite while redirecting a clean URL like /ahead-of-you -> /#/ahead-of-you
    if (getCleanPathRedirectTarget()) {
      return null;
    }
  }

  return <MainWebsite />;
};

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  React.useEffect(() => {
    const rawHref = (typeof window !== 'undefined' ? window.location.href || '' : '').toLowerCase();
    const rawHash = (typeof window !== 'undefined' ? window.location.hash || '' : '').toLowerCase();
    const rawPath = (typeof window !== 'undefined' ? window.location.pathname || '' : '').toLowerCase();
    const rawSearch = (typeof window !== 'undefined' ? window.location.search || '' : '').toLowerCase();

    const isRecipeIntent = 
      rawHref.includes('recipe') || 
      rawHref.includes('מתכונ') || 
      rawHref.includes('cookbook') || 
      rawHref.includes('matkonim') || 
      rawHash.includes('recipe') || 
      rawHash.includes('מתכונ') || 
      rawHash.includes('cookbook') || 
      rawHash.includes('matkonim') || 
      rawPath.includes('recipe') || 
      rawPath.includes('מתכונ') || 
      rawSearch.includes('recipe') || 
      rawSearch.includes('מתכונ');

    if (isRecipeIntent && location.pathname !== '/recipes') {
      navigate('/recipes', { replace: true });
      return;
    }

    const isSoulIntent = 
      rawHref.includes('reut') || 
      rawHref.includes('soul') || 
      rawHash.includes('reut') || 
      rawHash.includes('soul') || 
      rawPath.includes('reut') || 
      rawPath.includes('soul') || 
      rawSearch.includes('reut') || 
      rawSearch.includes('soul');

    if (isSoulIntent && !location.pathname.includes('reut') && !location.pathname.includes('soul')) {
      navigate('/reut', { replace: true });
      return;
    }

    const isExplicitInquiriesRoute =
      location.pathname.includes('responses') ||
      location.pathname.includes('inquiries') ||
      location.pathname.includes('admin');

    if (
      !isAheadOfYouDedicatedHost() &&
      !isExplicitInquiriesRoute &&
      hasAheadOfYouIntent(rawPath, rawSearch, rawHash, rawHref) &&
      !location.pathname.includes('ahead-of-you') &&
      !location.pathname.includes('od-lefanayich')
    ) {
      navigate('/ahead-of-you', { replace: true });
      return;
    }

    const cleanTarget = getCleanPathRedirectTarget();
    if (cleanTarget && location.pathname === '/') {
      navigate(cleanTarget + (window.location.search || ''), { replace: true });
      return;
    }

    // Passively record page visit without affecting navigation or links
    trackPageVisit(location.pathname);
  }, [location.pathname, navigate]);

  return (
    <>
      <ScrollToTop />
      <InternalNav />
      <FloatingReturnToWebsite />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* אתר הבית החדש של בין לבין - בית נשי לתוכן, חוויה ומפגש */}
          <Route path="/" element={<RootPage />} />
          <Route path="/home" element={<MainWebsite />} />
          <Route path="/site" element={<MainWebsite />} />
          <Route path="/website" element={<MainWebsite />} />

          {/* דף הבית נחיתה - הדף הקודם שנשמר במלואו כפי שביקשה */}
          <Route path="/home-landing" element={<BrandLandingPage />} />
          <Route path="/brand-landing" element={<BrandLandingPage />} />
          <Route path="/women-programs" element={<BrandLandingPage />} />
          <Route path="/all-programs" element={<BrandLandingPage />} />
          <Route path="/programs" element={<BrandLandingPage />} />
          <Route path="/brand" element={<BrandLandingPage />} />
          <Route path="/hub" element={<BrandLandingPage />} />
          <Route path="/index.html" element={<RootPage />} />
          
          {/* Full Landing Page - סדנת אמצע החיים - סדנת הדגל של בין לבין */}
          <Route path="/midlife-workshop" element={<LandingPage />} />
          <Route path="/midlife-full" element={<LandingPage />} />
          <Route path="/workshop" element={<LandingPage />} />
          <Route path="/marketing" element={<MarketingPage />} />
          <Route path="/midlife-landing" element={<MarketingPage />} />
          
          {/* אמצע החיים: אימון לנשמה - דף נחיתה ייעודי בשיתוף מכון הכושר של רעות */}
          <Route path="/soul-training" element={<SoulTrainingPage />} />
          <Route path="/midlife-soul" element={<SoulTrainingPage />} />
          <Route path="/reut" element={<SoulTrainingPage />} />
          <Route path="/soul" element={<SoulTrainingPage />} />
          
          {/* אמצע החיים: מרעיון לתנועה - דף נחיתה עצמאי */}
          <Route path="/midlife-movement" element={<MidlifeMovementPage />} />
          <Route path="/movement" element={<MidlifeMovementPage />} />
          <Route path="/motion" element={<MidlifeMovementPage />} />
          
          {/* Independent Product Mini Landing Pages */}
          <Route path="/p/alchemy" element={<Navigate to="/women-programs" replace />} />
          <Route path="/alchemy" element={<Navigate to="/women-programs" replace />} />
          <Route path="/p/midlife" element={<MidlifeMiniPage />} />
          <Route path="/midlife" element={<MidlifeMiniPage />} />
          <Route path="/p/up-to-180" element={<UpTo180MiniPage />} />
          <Route path="/up-to-180" element={<UpTo180MiniPage />} />
          <Route path="/p/highlights" element={<HighlightsMiniPage />} />
          <Route path="/highlights" element={<HighlightsMiniPage />} />
          <Route path="/p/the-tent" element={<TheTentMiniPage />} />
          <Route path="/the-tent" element={<TheTentMiniPage />} />
          <Route path="/p/ahead-of-you" element={<AheadOfYouMiniPage />} />
          <Route path="/p/ahead-of-you/*" element={<AheadOfYouMiniPage />} />
          <Route path="/ahead-of-you" element={<AheadOfYouMiniPage />} />
          <Route path="/ahead-of-you/*" element={<AheadOfYouMiniPage />} />
          <Route path="/p/od-lefanayich" element={<AheadOfYouMiniPage />} />
          <Route path="/od-lefanayich" element={<AheadOfYouMiniPage />} />
          <Route path="/עוד-לפנייך" element={<AheadOfYouMiniPage />} />
          <Route path="/p/flowtrips" element={<FlowTripsMiniPage />} />
          <Route path="/flowtrips" element={<FlowTripsMiniPage />} />
          <Route path="/p/flow-trips" element={<FlowTripsMiniPage />} />
          <Route path="/flow-trips" element={<FlowTripsMiniPage />} />
          <Route path="/p/ma-niftach" element={<WhatsOpeningMiniPage />} />
          <Route path="/ma-niftach" element={<WhatsOpeningMiniPage />} />
          <Route path="/p/whats-opening" element={<WhatsOpeningMiniPage />} />
          <Route path="/whats-opening" element={<WhatsOpeningMiniPage />} />
          <Route path="/מה-נפתח" element={<WhatsOpeningMiniPage />} />

          {/* Central Management Workspace (Internal Operational Hub Only) */}
          <Route path="/mini-admin" element={<MiniPagesManager />} />
          <Route path="/mini-hub" element={<MiniPagesManager />} />
          <Route path="/mini" element={<MiniPagesManager />} />

          {/* כוכב יאיר צור יגאל - כיצ"י MWM - פתוח וחופשי לכולם */}
          <Route path="/mwm" element={<MwmPage />} />
          <Route path="/ky-mwm" element={<MwmPage />} />
          <Route path="/mwm-form" element={<MwmIntakeFormPage />} />
          <Route path="/form" element={<MwmIntakeFormPage />} />
          <Route path="/mwm-responses" element={<MwmResponsesPage />} />
          <Route path="/ky-responses" element={<MwmResponsesPage />} />

          {/* בין לבין - פניות התעניינות מהאתר הראשי */}
          <Route path="/inquiries" element={<InquiriesResponsesPage />} />
          <Route path="/responses" element={<InquiriesResponsesPage />} />
          <Route path="/admin" element={<InquiriesResponsesPage />} />
          
          {/* בין לבין - ספר המתכונים - עצמאי לחלוטין וללא תלות בדף הנחיתה */}
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/*" element={<Recipes />} />
          <Route path="/recipe" element={<Recipes />} />
          <Route path="/recipe/*" element={<Recipes />} />
          <Route path="/cookbook" element={<Recipes />} />
          <Route path="/cookbook/*" element={<Recipes />} />
          <Route path="/book" element={<Recipes />} />
          <Route path="/matkonim" element={<Recipes />} />
          <Route path="/מתכונים" element={<Recipes />} />
          <Route path="/מתכונים/*" element={<Recipes />} />
          <Route path="/מתכון" element={<Recipes />} />
          <Route path="/ספר-מתכונים" element={<Recipes />} />

          <Route path="/landing" element={<BrandLandingPage />} />
          <Route path="/part2" element={<PartTwo />} />

          {/* Fallback route - if any recipe intent is detected, render Recipes, else FallbackRoute */}
          <Route path="*" element={<FallbackRoute />} />
        </Routes>
      </Suspense>
    </>
  );
};

const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <Router>
        <AppContent />
      </Router>
    </AppErrorBoundary>
  );
};

export default App;
