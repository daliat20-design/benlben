import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExternalLink, Copy, Check, FileCode, Sparkles, Eye, ArrowLeft, Home, Globe, Layers } from 'lucide-react';
import { UpTo180MiniPage } from './UpTo180MiniPage';
import { HighlightsMiniPage } from './HighlightsMiniPage';
import { TheTentMiniPage } from './TheTentMiniPage';
import { AheadOfYouMiniPage } from './AheadOfYouMiniPage';
import { FlowTripsMiniPage } from './FlowTripsMiniPage';
import { WhatsOpeningMiniPage } from './WhatsOpeningMiniPage';
import { SoulTrainingPage } from '../SoulTrainingPage';
import LandingPage from '../LandingPage';
import { MainWebsite } from '../MainWebsite';
import { autoExcludeTeamBrowser } from '../../utils/analyticsStorage';

type PageCategory = 'home' | 'landing' | 'mini';

interface ProductMeta {
  id: string;
  name: string;
  subtitle: string;
  category: PageCategory;
  slug: string;
  externalUrl?: string;
  inMainWebsite: boolean;
  filePath: string;
  component: React.ComponentType;
}

const PUBLIC_APP_BASE = 'https://ais-pre-jttptouynfsjqnrg3kuoj3-29867443297.europe-west1.run.app';
const HOME_WEBSITE_URL = 'https://benlven.ai.studio';

export const MiniPagesManager: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'מרכז קישורים וניהול דפים | בין לבין (תפעולי פנימי)';
    autoExcludeTeamBrowser();
  }, []);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPreview, setSelectedPreview] = useState<string>('ahead-of-you');

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const isLocalOrCustom =
    typeof window !== 'undefined' &&
    !window.location.hostname.includes('ais-dev') &&
    !window.location.hostname.includes('localhost');

  const getPublicUrl = (item: ProductMeta) => {
    if (item.externalUrl) return item.externalUrl;
    const base = isLocalOrCustom ? origin : PUBLIC_APP_BASE;
    if (item.id === 'ahead-of-you') return `${base}/?p=ahead-of-you`;
    return item.slug === '/' ? `${base}/` : `${base}/#${item.slug}`;
  };

  const openInNewTab = (item: ProductMeta) => {
    const target = item.externalUrl
      ? item.externalUrl
      : item.slug === '/'
      ? `${origin}/#/`
      : `${origin}/#${item.slug}`;
    window.open(target, '_blank', 'noopener,noreferrer');
  };

  const pages: ProductMeta[] = [
    {
      id: 'main-website',
      name: 'אתר הבית של בין לבין',
      subtitle: 'האתר הראשי המרכז את התוכניות (אמצע החיים, עוד לפנייך והמיני־דפים)',
      category: 'home',
      slug: '/',
      externalUrl: HOME_WEBSITE_URL,
      inMainWebsite: true,
      filePath: 'pages/MainWebsite.tsx',
      component: MainWebsite
    },
    {
      id: 'midlife-workshop',
      name: 'אמצע החיים (דף נחיתה עצמאי)',
      subtitle: 'סדנת הדגל לנשים בגילאי 45–60 · מקושר ומעודכן אוטומטית גם מאתר הבית',
      category: 'landing',
      slug: '/midlife-workshop',
      inMainWebsite: true,
      filePath: 'pages/LandingPage.tsx',
      component: LandingPage
    },
    {
      id: 'ahead-of-you',
      name: 'עוד לפנייך (דף נחיתה עצמאי)',
      subtitle: 'תוכנית לנשים 60+ · מקושר ומעודכן אוטומטית גם מאתר הבית',
      category: 'landing',
      slug: '/ahead-of-you',
      inMainWebsite: true,
      filePath: 'pages/mini/AheadOfYouMiniPage.tsx',
      component: AheadOfYouMiniPage
    },
    {
      id: 'soul-training',
      name: 'אימון לנשמה — אמצע החיים (רעות)',
      subtitle: 'דף נחיתה עצמאי בשיתוף מכון הכושר של רעות (גילאי 45–55)',
      category: 'landing',
      slug: '/soul-training',
      inMainWebsite: false,
      filePath: 'pages/SoulTrainingPage.tsx',
      component: SoulTrainingPage
    },
    {
      id: 'up-to-180',
      name: 'עד 180°',
      subtitle: 'מיני־דף · סדנה תהליכית חווייתית לשינוי (מקושר גם באתר הבית)',
      category: 'mini',
      slug: '/p/up-to-180',
      inMainWebsite: true,
      filePath: 'pages/mini/UpTo180MiniPage.tsx',
      component: UpTo180MiniPage
    },
    {
      id: 'flowtrips',
      name: 'FLOWTRIPS וריטריטים',
      subtitle: 'מיני־דף · חוויות דרך וריטריטים לנשים (מקושר גם באתר הבית)',
      category: 'mini',
      slug: '/p/flowtrips',
      inMainWebsite: true,
      filePath: 'pages/mini/FlowTripsMiniPage.tsx',
      component: FlowTripsMiniPage
    },
    {
      id: 'the-tent',
      name: 'האוהל',
      subtitle: 'מיני־דף · מנהיגות והובלה נשית בקהילות (מקושר גם באתר הבית)',
      category: 'mini',
      slug: '/p/the-tent',
      inMainWebsite: true,
      filePath: 'pages/mini/TheTentMiniPage.tsx',
      component: TheTentMiniPage
    },
    {
      id: 'highlights',
      name: 'היילייטס',
      subtitle: 'מיני־דף · סדנאות ומפגשים לארגונים (מקושר גם באתר הבית)',
      category: 'mini',
      slug: '/p/highlights',
      inMainWebsite: true,
      filePath: 'pages/mini/HighlightsMiniPage.tsx',
      component: HighlightsMiniPage
    },
    {
      id: 'ma-niftach',
      name: 'מה נפתח?',
      subtitle: 'מיני־דף · משחק קבוצתי מקורי מבית בין לבין (מקושר גם באתר הבית)',
      category: 'mini',
      slug: '/p/ma-niftach',
      inMainWebsite: true,
      filePath: 'pages/mini/WhatsOpeningMiniPage.tsx',
      component: WhatsOpeningMiniPage
    }
  ];

  const copyPublicLink = (item: ProductMeta) => {
    const full = getPublicUrl(item);
    navigator.clipboard.writeText(full);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const activeProduct = pages.find((p) => p.id === selectedPreview) || pages[0];
  const ActiveComponent = activeProduct.component;

  const homeItems = pages.filter((p) => p.category === 'home');
  const landingItems = pages.filter((p) => p.category === 'landing');
  const miniItems = pages.filter((p) => p.category === 'mini');

  const renderCard = (item: ProductMeta) => {
    const isSelected = selectedPreview === item.id;
    const publicUrl = getPublicUrl(item);

    return (
      <div
        key={item.id}
        className={`bg-white rounded-2xl p-5 border transition-all relative flex flex-col justify-between ${
          isSelected
            ? 'border-brand-green shadow-md ring-2 ring-brand-green/20'
            : 'border-slate-200 hover:border-slate-300 shadow-xs'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-black px-2.5 py-1 rounded-full ${
                item.inMainWebsite
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                  : 'bg-cyan-100 text-cyan-800 border border-cyan-200'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>{item.inMainWebsite ? 'מסונכרן עם אתר הבית' : 'עצמאי לחלוטין'}</span>
            </span>

            <span className="text-[11px] font-mono text-slate-400" dir="ltr">
              {item.slug}
            </span>
          </div>

          <h3 className="text-xl font-black text-brand-green mb-1">{item.name}</h3>
          <p className="text-xs text-slate-600 font-medium mb-3 leading-relaxed">{item.subtitle}</p>

          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70 mb-3 text-[11px] text-slate-600 break-all" dir="ltr">
            {publicUrl}
          </div>
        </div>

        <div className="space-y-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate(item.slug)}
            className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-orange text-white py-2.5 px-4 rounded-xl text-xs font-black transition-all shadow-xs hover:shadow cursor-pointer group"
          >
            <span>פתיחת הדף ישירות</span>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => copyPublicLink(item)}
              className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-black py-2 px-3 rounded-xl transition-all border cursor-pointer ${
                copiedId === item.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200 shadow-2xs'
              }`}
            >
              {copiedId === item.id ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>הקישור הציבורי הועתק!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>העתקת קישור לפרסום</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => openInNewTab(item)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 p-2 rounded-xl transition-all cursor-pointer"
              title="פתיחה בלשונית נפרדת"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSelectedPreview(item.id)}
            className={`w-full flex items-center justify-center gap-1.5 text-[11px] font-bold py-1.5 rounded-xl transition-all cursor-pointer ${
              isSelected
                ? 'bg-slate-200 text-slate-800'
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{isSelected ? 'מוצג בתצוגה מקדימה למטה' : 'תצוגה מקדימה מהירה למטה'}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans" dir="rtl">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-brand-orange text-white text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                תפעול פנימי בלבד
              </span>
              <span className="text-xs text-slate-500 font-bold">אינו גלוי לגולשות</span>
            </div>
            <h1 className="text-2xl font-black text-brand-green mt-1">
              מרכז הקישורים והדפים הרשמי | בין לבין
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#/"
              className="text-xs font-bold text-slate-600 hover:text-brand-green bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-all"
            >
              ← חזרה לאתר הבית
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5">
            <FileCode className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-emerald-900 mb-1">
              מבנה מאוחד ומסונכרן — קישור נפרד לכל דף ועדכון אוטומטי באתר הבית
            </h2>
            <p className="text-sm text-emerald-800 leading-relaxed">
              כל הדפים כאן נמצאים באותו פרויקט, כך שברגע שמתעדכן דף נחיתה או מיני־דף ונלחץ <strong>Publish</strong>, השינוי מתעדכן מיד גם בקישור העצמאי שלו וגם מתוך אתר הבית.
            </p>
          </div>
        </div>

        {/* 1. Home Website */}
        <section>
          <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">
            <Home className="w-5 h-5 text-brand-green" />
            <span>אתר הבית (קישור עצמאי משלו)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {homeItems.map(renderCard)}
          </div>
        </section>

        {/* 2. 3 Standalone Landing Pages */}
        <section>
          <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-brand-orange" />
            <span>3 דפי הנחיתה העצמאיים (לכל אחד קישור נפרד משלו)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {landingItems.map(renderCard)}
          </div>
        </section>

        {/* 3. 4 Mini-Pages Inside Home Website */}
        <section>
          <h2 className="text-lg font-black text-slate-800 mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-brand-green" />
            <span>4 המיני־דפים (זמינים באתר הבית + קישור ישיר לכל אחד)</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {miniItems.map(renderCard)}
          </div>
        </section>

        {/* Live Preview Area */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md overflow-hidden">
          <div className="bg-slate-100 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-sm font-black text-slate-800">
                תצוגה מקדימה פנימית: {activeProduct.name}
              </span>
              <span className="text-xs bg-white px-2.5 py-0.5 rounded-full border border-slate-200 font-mono text-slate-500" dir="ltr">
                {activeProduct.slug}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigate(activeProduct.slug)}
                className="inline-flex items-center gap-1.5 text-xs font-black bg-brand-green hover:bg-brand-orange text-white px-3.5 py-1.5 rounded-xl shadow-xs transition-all cursor-pointer"
              >
                <span>כניסה לדף זה במסך מלא</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => openInNewTab(activeProduct)}
                className="inline-flex items-center gap-1.5 text-xs font-black bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-3 py-1.5 rounded-xl shadow-xs transition-all cursor-pointer"
                title="פתיחה בלשונית נפרדת"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-2 sm:p-6 bg-slate-200/50">
            <div className="max-w-4xl mx-auto rounded-2xl shadow-xl overflow-hidden border border-slate-300">
              <ActiveComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniPagesManager;
