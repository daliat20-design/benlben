import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Share2, Check } from 'lucide-react';
import { ButterflyIcon } from '../../components/Hero';
import { WhatsAppIcon } from '../../components/WhatsAppIcon';
import { OtherProgramsNav } from '../../components/MiniProgramNav';

/**
 * Real game photos (board, cards, women playing).
 * Intentionally left empty until real photos are provided by the owner —
 * never populate with generated or mock game visuals.
 */
const GAME_PHOTO_URLS: { src: string; alt: string }[] = [];

const CONTENT_WORLDS = ['אני', 'שינוי', 'בחירה', 'קשר', 'צעד'];

const SUITABLE_FOR = [
  'נשים שרוצות להכיר נשים חדשות.',
  'קבוצות חברות שרוצות להכיר מזוויות נוספות.',
  'קהילות ומרכזים קהילתיים.',
  'צוותים וקבוצות נשים בארגונים.',
  'מפגשי העשרה, גיבוש וימי האישה.',
];

export const WhatsOpeningMiniPage: React.FC<{ embedded?: boolean; id?: string }> = ({
  embedded = false,
  id = 'ma-niftach',
}) => {
  useEffect(() => {
    if (!embedded) {
      document.title = 'מה נפתח? | שיחות ושיתופים בין לבין';
      window.scrollTo(0, 0);
    }
  }, [embedded]);

  const whatsappMessage = encodeURIComponent(
    'היי דלית, הגעתי מדף המשחק "מה נפתח?" ואשמח לשמוע פרטים נוספים.'
  );
  const whatsappUrl = `https://wa.me/972508353731?text=${whatsappMessage}`;

  const handleShare = async () => {
    const url = window.location.href;
    const shareTitle = 'מה נפתח? | שיחות ושיתופים בין לבין';
    const shareText = 'משחק מקורי מבית בין לבין | מרחבים לנשים.';
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url,
        });
      } catch {
        // user cancelled share
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        alert('הקישור הועתק ללוח!');
      } catch {
        const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText}\n${url}`)}`;
        window.open(waUrl, '_blank');
      }
    }
  };

  return (
    <section
      id={id}
      dir="rtl"
      className={`text-gray-800 antialiased selection:bg-[#54634f]/20 selection:text-[#2D5043] relative overflow-hidden ${
        embedded
          ? 'py-10 sm:py-14'
          : 'min-h-screen bg-gradient-to-b from-[#faf9f6] via-[#f4f6f1] to-[#ebeede]'
      }`}
    >
      <ButterflyIcon
        size={240}
        className="absolute -top-16 -right-20 opacity-[0.035] pointer-events-none hidden md:block text-[#54634f]"
      />
      <ButterflyIcon
        size={200}
        className="absolute -bottom-16 left-6 opacity-[0.035] pointer-events-none hidden md:block text-[#d98c45]"
      />

      {!embedded && (
        <header className="pt-5 sm:pt-6 pb-4 px-4 sm:px-6 relative z-30">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-white/95 hover:bg-[#54634f] hover:text-white text-[#2D5043] px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-black border border-[#54634f]/20 shadow-xs hover:shadow-md transition-all active:scale-95 group"
              title="חזרה לאתר הבית של בין לבין"
            >
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-[#d98c45] group-hover:text-white shrink-0" />
              <span>לאתר הבית של בין לבין</span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-2.5">
              <Link
                to="/"
                className="hidden sm:inline-flex items-center gap-1.5 bg-[#54634f]/10 text-[#2D5043] px-3.5 py-1.5 rounded-full text-xs font-black tracking-wide border border-[#54634f]/15 hover:bg-[#54634f]/15 transition-colors"
              >
                <span>בין לבין</span>
                <span className="text-[#d98c45] font-light">|</span>
                <span>מרחבים לנשים</span>
              </Link>

              <button
                type="button"
                onClick={handleShare}
                aria-label="שתפי חברה"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-[#d98c45] transition-colors px-3 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#f1f2e9] shadow-2xs active:scale-95 cursor-pointer"
                title="שתפי חברה"
              >
                <Share2 className="w-3.5 h-3.5 text-[#d98c45] shrink-0" />
                <span>שיתוף</span>
              </button>
            </div>
          </div>
        </header>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-3 pb-14 relative z-10">
        {/* Hero */}
        <div className="text-center pt-3 pb-9 sm:pb-11 border-b border-[#54634f]/20">
          <div className="flex justify-center mb-5 sm:mb-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 border-4 border-[#54634f]/25 shadow-md flex items-center justify-center shrink-0 overflow-hidden">
              <img
                src="/logos/brand-main.webp"
                alt="בין לבין | מרחבים לנשים"
                className="w-full h-full object-contain rounded-full"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  if (!target.src.endsWith('/logos/brand-main.png')) {
                    target.src = '/logos/brand-main.png';
                  }
                }}
              />
            </div>
          </div>

          <p className="text-sm sm:text-base font-black text-[#d98c45] mb-2 tracking-wide">
            משחק מקורי מבית בין לבין
          </p>

          <h1 className="text-4xl sm:text-6xl font-black text-[#2D5043] tracking-tight leading-[1.1] mb-2.5 text-center">
            מה נפתח?
          </h1>

          <p className="text-xl sm:text-2xl font-bold text-[#54634f] mb-6 text-center">
            שיחות ושיתופים בין לבין
          </p>

          <div className="bg-white/95 rounded-3xl p-5 sm:p-7 border border-[#54634f]/20 shadow-sm max-w-2xl mx-auto space-y-4 text-right">
            <p className="text-lg sm:text-xl font-black text-[#2D5043] leading-snug text-center">
              מה קורה כשקובייה, קלפים וכמה נשים נפגשים סביב שולחן אחד?
            </p>
            <p className="text-base sm:text-lg text-gray-800 leading-relaxed text-center">
              לפעמים שאלה קטנה פותחת שיחה גדולה. לפעמים מגלים משהו שלא ידענו על מישהי שאנחנו מכירות שנים, או מוצאים נקודות חיבור דווקא עם מישהי שהכרנו לפני רגע.
            </p>
          </div>
        </div>

        {/* Real Game Photos (renders only when real photos are provided) */}
        {GAME_PHOTO_URLS.length > 0 && (
          <section className="py-8 sm:py-10 border-b border-[#54634f]/20">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {GAME_PHOTO_URLS.map((photo, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden border border-[#54634f]/20 bg-white shadow-sm"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-60 object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* What do we play */}
        <section className="py-9 sm:py-11 border-b border-[#54634f]/20 text-right space-y-5">
          <h2 className="text-2xl sm:text-4xl font-black text-[#2D5043] text-center tracking-tight">
            אז מה בעצם משחקות?
          </h2>

          <p className="text-base sm:text-lg text-gray-800 leading-relaxed text-center max-w-2xl mx-auto">
            משחק קבוצתי מקורי שפיתחנו, הכולל לוח משחק, קובייה וקלפי שאלות ושיתוף בחמישה עולמות תוכן:
          </p>

          <div className="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#d98c45]/35 shadow-sm text-center max-w-xl mx-auto">
            <p className="text-lg sm:text-2xl font-black text-[#2D5043] tracking-wide flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              {CONTENT_WORLDS.map((world, idx) => (
                <React.Fragment key={world}>
                  <span>{world}</span>
                  {idx < CONTENT_WORLDS.length - 1 && (
                    <span className="text-[#d98c45] font-normal" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>

          <div className="space-y-3 text-base sm:text-lg text-gray-800 leading-relaxed max-w-2xl mx-auto text-center">
            <p>
              מטילות את הקובייה, שולפות קלף ומאפשרות לשיחה להתפתח. השאלות נעות בין קלילות והומור לבין נושאים שמעוררים מחשבה.
            </p>
            <p className="font-semibold text-[#2D5043]">
              אין צורך להתכונן מראש, להכיר את שאר המשתתפות או לדעת מה בדיוק רוצים להגיד.
            </p>
          </div>
        </section>

        {/* Who is it for */}
        <section className="py-9 sm:py-11 border-b border-[#54634f]/20">
          <h2 className="text-2xl sm:text-4xl font-black text-[#2D5043] text-center tracking-tight mb-6">
            למי זה מתאים?
          </h2>

          <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#54634f]/20 shadow-sm max-w-2xl mx-auto">
            <ul className="space-y-3.5 text-base sm:text-lg text-gray-800 font-medium text-right">
              {SUITABLE_FOR.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#54634f]/10 text-[#2D5043] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Opportunity to meet Bein Levein */}
        <section className="py-9 sm:py-11 border-b border-[#54634f]/20 text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-[#2D5043] tracking-tight mb-4">
            הזדמנות להכיר את בין לבין
          </h2>
          <p className="text-base sm:text-lg text-gray-800 leading-relaxed max-w-2xl mx-auto font-medium">
            ערב מה נפתח? הוא חוויה בפני עצמה, אבל גם הזדמנות להכיר אותנו, את אופי העשייה שלנו ואת הדרך שבה אנחנו מחברות בין מפגש, תוכן וחוויה.
          </p>
        </section>

        {/* Two Inquiry Cards */}
        <section className="py-9 sm:py-11">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {/* Private Women Card */}
            <div className="bg-gradient-to-b from-[#fffbf7] to-[#fff2e6] rounded-3xl p-6 sm:p-7 border-2 border-[#d98c45]/45 shadow-sm flex flex-col justify-between text-right space-y-5">
              <div className="space-y-2.5">
                <h3 className="text-2xl font-black text-[#2D5043] tracking-tight">
                  רוצה לשחק איתנו?
                </h3>
                <p className="text-base text-gray-700 leading-relaxed font-medium">
                  מוזמנת להתעניין בערבי המשחק הקרובים שלנו.
                </p>
              </div>
              <Link
                to="/?section=contact&audience=private&program=מה%20נפתח%3F"
                className="w-full inline-flex items-center justify-center bg-[#d98c45] hover:bg-[#54634f] text-white py-3.5 px-5 rounded-2xl text-base font-black shadow-sm hover:shadow-md transition-all text-center"
              >
                לערבי המשחק הקרובים
              </Link>
            </div>

            {/* Community / Organization Card */}
            <div className="bg-gradient-to-b from-[#f8fbff] to-[#ebf2fa] rounded-3xl p-6 sm:p-7 border-2 border-[#204C8E]/40 shadow-sm flex flex-col justify-between text-right space-y-5">
              <div className="space-y-2.5">
                <h3 className="text-2xl font-black text-[#1e3d59] tracking-tight">
                  רוצים שנגיע אליכם?
                </h3>
                <p className="text-base text-gray-700 leading-relaxed font-medium">
                  ניתן להזמין ערב משחק לקהילה, לקבוצה או לארגון.
                </p>
              </div>
              <Link
                to="/?section=contact&audience=organization&program=מה%20נפתח%3F"
                className="w-full inline-flex items-center justify-center bg-[#204C8E] hover:bg-[#143564] text-white py-3.5 px-5 rounded-2xl text-base font-black shadow-sm hover:shadow-md transition-all text-center"
              >
                להזמנת פעילות
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#25D366] text-[#2D5043] hover:text-white border border-[#25D366]/50 text-sm sm:text-base font-bold shadow-xs transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current" />
              <span>שיחה בוואטסאפ</span>
            </a>
          </div>
        </section>

        {!embedded && <OtherProgramsNav currentProgramId="ma-niftach" />}
      </div>
    </section>
  );
};

export default WhatsOpeningMiniPage;
