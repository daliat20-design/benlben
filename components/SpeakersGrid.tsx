import React, { useState } from 'react';
import { SPEAKERS } from '../constants';
import { ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';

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

const ORDERED_MIDLIFE_SPEAKER_NAMES = [
  'מיה קדוש',
  'אנה בדוס ריכטר',
  'טליה גולן',
  'סימה ביטון קצביץ',
  'מיכל שביט',
  'יעל ינאי אלי',
  'גולדי אברהם',
];

export const SpeakersGrid: React.FC<{ customSubtitle?: string; bgClassName?: string }> = ({
  customSubtitle,
  bgClassName = 'bg-[#FFF9F4]',
}) => {
  const speakers = ORDERED_MIDLIFE_SPEAKER_NAMES
    .map((name) => SPEAKERS.find((s) => s.name === name))
    .filter((s): s is (typeof SPEAKERS)[number] => Boolean(s));

  const [activeSpeakerIdx, setActiveSpeakerIdx] = useState<number>(0);
  const [expandedBios, setExpandedBios] = useState<Record<number, boolean>>({});
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const nextSpeaker = () => setActiveSpeakerIdx((prev) => (prev + 1) % speakers.length);
  const prevSpeaker = () => setActiveSpeakerIdx((prev) => (prev === 0 ? speakers.length - 1 : prev - 1));

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (diff > 45) nextSpeaker();
    if (diff < -45) prevSpeaker();
    setTouchStart(null);
  };

  const toggleSpeakerBio = (idx: number) => {
    setExpandedBios((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const currentSpeaker = speakers[activeSpeakerIdx];
  const isCurrentBioExpanded = !!expandedBios[activeSpeakerIdx];
  const cleanCurrentBio = currentSpeaker ? currentSpeaker.bio.replace(/<[^>]+>/g, '') : '';
  const specialization = currentSpeaker
    ? CONCISE_SPECIALIZATIONS[currentSpeaker.name] || currentSpeaker.title
    : '';

  return (
    <section
      id="speakers"
      className={`py-10 sm:py-14 md:py-16 ${bgClassName} px-4 sm:px-6 text-right scroll-mt-20`}
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-7 sm:mb-10 max-w-3xl mx-auto space-y-2.5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#C56B3E] tracking-tight">
            נבחרת מרצות הבית
          </h2>
          {customSubtitle ? (
            <p className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed">
              {customSubtitle}
            </p>
          ) : (
            <div className="text-gray-700 text-base sm:text-lg font-medium leading-relaxed space-y-1">
              <p>נשות מקצוע מתחומים שונים, שמביאות איתן ידע, ניסיון וכלים מעשיים.</p>
              <p>הרכב המרצות משתנה ממחזור למחזור בהתאם לנושאים הנבחרים.</p>
            </div>
          )}
          <p className="text-base sm:text-lg font-black text-[#93542B] pt-1">
            גללי לצדדים להיכרות עם כל המרצות
          </p>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto rounded-full opacity-80" />
        </div>

        {/* Focused Speaker Card — Main View shows Photo, Name, Specialization; Click opens Full Bio */}
        {currentSpeaker && (
          <div className="max-w-3xl mx-auto">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              style={{ touchAction: 'pan-y' }}
              className="bg-white rounded-3xl sm:rounded-[2.25rem] p-5 sm:p-8 border-2 border-[#C56B3E]/25 shadow-lg relative select-none"
            >
              {/* Top Bar (No numbering, larger swipe hint + prev/next arrows) */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                <span className="text-sm sm:text-base font-black text-[#2D5043]">
                  גללי לצדדים או עברי עם החצים
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={prevSpeaker}
                    aria-label="למרצה הקודמת"
                    className="w-10 h-10 rounded-full bg-white hover:bg-[#C56B3E] text-slate-700 hover:text-white border border-slate-200 shadow-2xs flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSpeaker}
                    aria-label="למרצה הבאה"
                    className="w-10 h-10 rounded-full bg-white hover:bg-[#C56B3E] text-slate-700 hover:text-white border border-slate-200 shadow-2xs flex items-center justify-center transition-all cursor-pointer"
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
                  <div className="w-full max-w-[230px] aspect-[4/4.2] rounded-3xl overflow-hidden bg-[#FFF4EB] border-2 border-[#C56B3E]/15 shadow-sm">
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
                      <div className="w-full h-full flex items-center justify-center text-4xl font-black text-[#C56B3E]">
                        {currentSpeaker.name.charAt(0)}
                      </div>
                    )}
                  </div>
                </div>

                {/* Name, Concise Specialization, & Toggle */}
                <div className="md:col-span-7 space-y-3 text-center md:text-right">
                  <h3 className="text-2xl sm:text-3xl font-black text-[#2D5043] tracking-tight">
                    {currentSpeaker.name}
                  </h3>
                  <p className="text-base sm:text-lg font-bold text-[#C56B3E] leading-relaxed">
                    {specialization}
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
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF4EB] group-hover:bg-[#C56B3E] text-[#93542B] group-hover:text-white text-xs sm:text-sm font-black transition-all border border-[#C56B3E]/25">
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
                {speakers.map((sp, dotIdx) => (
                  <button
                    key={sp.name}
                    type="button"
                    onClick={() => setActiveSpeakerIdx(dotIdx)}
                    aria-label={sp.name}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      activeSpeakerIdx === dotIdx ? 'w-8 bg-[#C56B3E]' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
