import React, { useState } from 'react';
import { MIDLIFE_TOPIC_POOL } from '../constants';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const TOPIC_THEMES = [
  {
    pillActive: 'bg-[#C56B3E] text-white border-[#C56B3E]',
    pillInactive: 'bg-[#F8ECE0] text-[#934B24] border-[#C56B3E]/40 hover:border-[#C56B3E]',
    dotColor: 'bg-[#C56B3E]',
    cardBorder: 'border-[#C56B3E]/45 border-t-[8px] border-t-[#C56B3E]',
    valueBg: 'bg-[#F8ECE0] text-[#934B24] border-[#C56B3E]/35',
    titleText: 'text-[#C56B3E]',
    boxBg: 'bg-[#F9EFE5] border-r-[6px] border-[#C56B3E]',
    arrowHover: 'hover:bg-[#C56B3E] text-[#934B24] border-[#C56B3E]/35',
  },
  {
    pillActive: 'bg-[#2D5043] text-white border-[#2D5043]',
    pillInactive: 'bg-[#E3EFE8] text-[#2D5043] border-[#2D5043]/35 hover:border-[#2D5043]',
    dotColor: 'bg-[#2D5043]',
    cardBorder: 'border-[#2D5043]/45 border-t-[8px] border-t-[#2D5043]',
    valueBg: 'bg-[#E3EFE8] text-[#2D5043] border-[#2D5043]/35',
    titleText: 'text-[#2D5043]',
    boxBg: 'bg-[#E7F2EB] border-r-[6px] border-[#2D5043]',
    arrowHover: 'hover:bg-[#2D5043] text-[#2D5043] border-[#2D5043]/35',
  },
  {
    pillActive: 'bg-[#7D3248] text-white border-[#7D3248]',
    pillInactive: 'bg-[#F3E5E9] text-[#6B283C] border-[#7D3248]/35 hover:border-[#7D3248]',
    dotColor: 'bg-[#7D3248]',
    cardBorder: 'border-[#7D3248]/45 border-t-[8px] border-t-[#7D3248]',
    valueBg: 'bg-[#F3E5E9] text-[#6B283C] border-[#7D3248]/35',
    titleText: 'text-[#7D3248]',
    boxBg: 'bg-[#F6EAEE] border-r-[6px] border-[#7D3248]',
    arrowHover: 'hover:bg-[#7D3248] text-[#6B283C] border-[#7D3248]/35',
  },
  {
    pillActive: 'bg-[#4B6B38] text-white border-[#4B6B38]',
    pillInactive: 'bg-[#E8F0E2] text-[#3B572B] border-[#4B6B38]/35 hover:border-[#4B6B38]',
    dotColor: 'bg-[#4B6B38]',
    cardBorder: 'border-[#4B6B38]/45 border-t-[8px] border-t-[#4B6B38]',
    valueBg: 'bg-[#E8F0E2] text-[#3B572B] border-[#4B6B38]/35',
    titleText: 'text-[#4B6B38]',
    boxBg: 'bg-[#EDF4E8] border-r-[6px] border-[#4B6B38]',
    arrowHover: 'hover:bg-[#4B6B38] text-[#3B572B] border-[#4B6B38]/35',
  },
  {
    pillActive: 'bg-[#265D68] text-white border-[#265D68]',
    pillInactive: 'bg-[#E1EFF2] text-[#1F4E57] border-[#265D68]/35 hover:border-[#265D68]',
    dotColor: 'bg-[#265D68]',
    cardBorder: 'border-[#265D68]/45 border-t-[8px] border-t-[#265D68]',
    valueBg: 'bg-[#E1EFF2] text-[#1F4E57] border-[#265D68]/35',
    titleText: 'text-[#265D68]',
    boxBg: 'bg-[#E6F2F5] border-r-[6px] border-[#265D68]',
    arrowHover: 'hover:bg-[#265D68] text-[#1F4E57] border-[#265D68]/35',
  },
  {
    pillActive: 'bg-[#945D1D] text-white border-[#945D1D]',
    pillInactive: 'bg-[#F5EBD8] text-[#7A4B14] border-[#945D1D]/35 hover:border-[#945D1D]',
    dotColor: 'bg-[#945D1D]',
    cardBorder: 'border-[#945D1D]/45 border-t-[8px] border-t-[#945D1D]',
    valueBg: 'bg-[#F5EBD8] text-[#7A4B14] border-[#945D1D]/35',
    titleText: 'text-[#945D1D]',
    boxBg: 'bg-[#F8F0E0] border-r-[6px] border-[#945D1D]',
    arrowHover: 'hover:bg-[#945D1D] text-[#7A4B14] border-[#945D1D]/35',
  },
  {
    pillActive: 'bg-[#3C4F7A] text-white border-[#3C4F7A]',
    pillInactive: 'bg-[#E6EAF4] text-[#2F3F63] border-[#3C4F7A]/35 hover:border-[#3C4F7A]',
    dotColor: 'bg-[#3C4F7A]',
    cardBorder: 'border-[#3C4F7A]/45 border-t-[8px] border-t-[#3C4F7A]',
    valueBg: 'bg-[#E6EAF4] text-[#2F3F63] border-[#3C4F7A]/35',
    titleText: 'text-[#3C4F7A]',
    boxBg: 'bg-[#ECEFF7] border-r-[6px] border-[#3C4F7A]',
    arrowHover: 'hover:bg-[#3C4F7A] text-[#2F3F63] border-[#3C4F7A]/35',
  },
];

export const MidlifeTopicsPool: React.FC = () => {
  const topics = MIDLIFE_TOPIC_POOL;
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const nextTopic = () => setActiveIdx((prev) => (prev + 1) % topics.length);
  const prevTopic = () => setActiveIdx((prev) => (prev === 0 ? topics.length - 1 : prev - 1));

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 45) nextTopic();
    if (diff < -45) prevTopic();
    setTouchStart(null);
  };

  const currentTopic = topics[activeIdx];
  const theme = TOPIC_THEMES[activeIdx % TOPIC_THEMES.length];

  return (
    <section
      id="sessions"
      className="py-10 sm:py-14 md:py-16 bg-white border-b border-[#2D5043]/15 px-4 sm:px-6 text-right scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8 space-y-3 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#C56B3E] tracking-tight">
            על מה נדבר?
          </h2>
          <p className="text-base sm:text-lg font-bold text-[#2D5043] leading-relaxed">
            נושאים שנוגעים בגוף, ביחסים, בבחירות ובהזדמנויות שמביא איתו אמצע החיים.
          </p>
          <p className="text-base sm:text-lg font-black text-[#2D5043] bg-[#EBF4EE] border border-[#2D5043]/25 rounded-2xl px-5 py-3 inline-block leading-relaxed">
            התכנים המקצועיים מלווים בכלים מעולם ה־NLP ובהתנסויות חווייתיות.
          </p>
          <p className="text-base sm:text-lg font-black text-[#93542B] pt-1">
            גללי לצדדים או לחצי על החצים למעבר בין הנושאים.
          </p>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto rounded-full opacity-80" />
        </div>

        {/* Interactive Topic Detail Card — Uniform Height & Concise Structure */}
        {currentTopic && (
          <div className="max-w-3xl mx-auto">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{ touchAction: 'pan-y' }}
              className={`bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 border-2 ${theme.cardBorder} shadow-lg relative select-none transition-colors duration-300 min-h-[270px] sm:min-h-[250px] flex flex-col justify-between`}
            >
              <div>
                {/* Top Bar Inside Card: Value + Arrows */}
                <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200/80">
                  <span className={`text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-full border transition-colors ${theme.valueBg}`}>
                    ערך מוביל: {currentTopic.value}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={prevTopic}
                      className={`w-10 h-10 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${theme.arrowHover}`}
                      title="לנושא הקודם"
                      aria-label="לנושא הקודם"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextTopic}
                      className={`w-10 h-10 rounded-full bg-white hover:text-white border shadow-2xs flex items-center justify-center transition-all cursor-pointer ${theme.arrowHover}`}
                      title="לנושא הבא"
                      aria-label="לנושא הבא"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Title & Short Description Only */}
                <div className="space-y-4 text-right">
                  <h3 className={`text-2xl sm:text-3xl font-black tracking-tight leading-snug transition-colors ${theme.titleText}`}>
                    {currentTopic.title}
                  </h3>

                  <div className={`p-4 sm:p-5 rounded-2xl text-gray-800 text-base sm:text-lg leading-relaxed font-normal transition-colors ${theme.boxBg}`}>
                    {currentTopic.description}
                  </div>
                </div>
              </div>

              {/* Dots Indicator */}
              <div className="flex items-center justify-center gap-2 mt-6">
                {topics.map((topic, dotIdx) => {
                  const dotTheme = TOPIC_THEMES[dotIdx % TOPIC_THEMES.length];
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setActiveIdx(dotIdx)}
                      aria-label={topic.title}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        activeIdx === dotIdx
                          ? `w-8 ${dotTheme.dotColor}`
                          : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <p className="mt-6 text-center text-base sm:text-lg font-bold text-[#2D5043] leading-relaxed max-w-2xl mx-auto">
              בכל מחזור מתקיימים שישה מפגשים, הנבחרים מתוך מניפת הנושאים בהתאם לאופי הקבוצה ולצרכיה.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
