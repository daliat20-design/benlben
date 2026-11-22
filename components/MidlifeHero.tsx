import React from 'react';

export const MidlifeHero: React.FC = () => {
  return (
    <section
      className="relative pt-6 sm:pt-10 md:pt-12 pb-10 sm:pb-14 md:pb-16 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#F5EBD6] via-[#EFE0C3] to-[#E7D3AE] border-b border-[#2D5043]/20"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-7 sm:gap-10 md:gap-12">
        {/* Main Hero Content */}
        <div className="flex-1 text-center md:text-right w-full space-y-4 sm:space-y-5">
          {/* Logo + Workshop Name & Subtitle */}
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 sm:gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-md p-1.5 border-2 border-[#C56B3E]/30 flex items-center justify-center overflow-hidden bg-white shrink-0">
              <img
                src="/logos/midlife.webp"
                alt="לוגו סדנת אמצע החיים"
                className="w-full h-full object-contain rounded-full"
                loading="eager"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== '/logos/midlife.png') {
                    target.src = '/logos/midlife.png';
                  } else {
                    target.src = '/logos/brand-main.webp';
                  }
                }}
              />
            </div>

            <div className="space-y-1">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#C56B3E] leading-[1.05] tracking-tight">
                אמצע החיים
              </h1>
              <p className="text-base sm:text-lg md:text-xl font-bold text-[#2D5043]">
                סדנת הדגל של בין לבין | לנשים בגילאי{' '}
                <span dir="ltr" className="inline-block font-sans">
                  45–60
                </span>
              </p>
            </div>
          </div>

          {/* Intriguing Headline */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#2D5043] leading-snug max-w-2xl mx-auto md:mx-0 text-center md:text-right">
            <span className="block">הרבה משתנה בגיל המעבר.</span>
            <span className="block mt-1">הגיע הזמן להבין קצת יותר.</span>
          </h2>

          {/* Two Short Paragraphs */}
          <div className="space-y-3 text-base sm:text-lg text-gray-800 leading-relaxed font-normal max-w-2xl mx-auto md:mx-0 text-right">
            <p>
              שישה מפגשים שמשלבים ידע מקצועי על גיל המעבר, כלים מעשיים, שיח פתוח וחוויה נשית משותפת.
            </p>
            <p>
              נדבר על השינויים בגוף, על המשפחה, הזוגיות, הקריירה ועל הבחירות שלנו בתקופה הזו. נפגוש נשות מקצוע, נשאל שאלות שלא תמיד יש לנו את מי לשאול ונגלה שאנחנו לא היחידות שמתמודדות איתן.
            </p>
          </div>

          {/* Upcoming Cycle Info */}
          <div className="pt-1">
            <p className="text-base sm:text-lg font-black text-[#93542B] tracking-tight">
              מחזור חורף | כפר סבא | החל מ־<span dir="ltr" className="inline-block">6.1.27</span>
            </p>
          </div>
        </div>

        {/* Preserved Workshop Group Photo */}
        <div className="w-full max-w-md md:w-[44%] shrink-0">
          <div className="p-2.5 sm:p-4 bg-white shadow-xl rounded-3xl sm:rounded-[2.5rem] overflow-hidden border-2 border-[#C56B3E]/20">
            <div className="overflow-hidden rounded-2xl sm:rounded-[1.75rem] aspect-[4/3]">
              <img
                src="https://i.postimg.cc/LsC6W6cG/Chat-GPT-Image-Sep-9-2026-09-44-51-AM.png"
                alt="אמצע החיים - סדנת הדגל של בין לבין"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
