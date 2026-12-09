import React from 'react';

export const MidlifeHero: React.FC = () => {
  return (
    <section
      className="relative pt-6 sm:pt-10 md:pt-12 pb-10 sm:pb-14 md:pb-16 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#FFF9F4] via-[#F6EBDC] to-[#EEDCC0] border-b border-[#2D5043]/20"
      dir="rtl"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-7 sm:gap-9 lg:gap-12">
        {/* Main Hero Content */}
        <div className="lg:col-span-7 w-full space-y-5 sm:space-y-6">
          {/* Header Lockup: Logo + Title + Target Audience */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-5 text-center sm:text-right">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full shadow-md p-1.5 border-2 border-[#C56B3E]/35 flex items-center justify-center overflow-hidden bg-white shrink-0">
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

            <div className="space-y-1.5">
              <p className="text-sm sm:text-base font-bold text-[#2D5043] tracking-wide">
                סדנת הדגל של בין לבין <span className="text-[#C56B3E] mx-1">|</span> לנשים בגילאי{' '}
                <span dir="ltr" className="inline-block font-sans tabular-nums">
                  45–60
                </span>
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#C56B3E] leading-[1.02] tracking-tight">
                אמצע החיים
              </h1>
            </div>
          </div>

          {/* Intriguing Headline (new line & centered on mobile) */}
          <div className="space-y-2 text-center lg:text-right">
            <h2 className="text-2xl sm:text-3xl md:text-[2.15rem] font-black text-[#2D5043] leading-snug max-w-2xl mx-auto lg:mx-0">
              <span className="block">הרבה משתנה בגיל המעבר.</span>
              <span className="block mt-1 text-[#C56B3E] text-center lg:text-right">
                הגיע הזמן להבין קצת יותר.
              </span>
            </h2>
            <div className="h-1 w-16 bg-[#C56B3E] mx-auto lg:mx-0 rounded-full opacity-80" />
          </div>

          {/* Structured Editorial Content Card */}
          <div className="bg-white/95 rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#2D5043]/15 shadow-sm text-right space-y-4">
            <p className="text-base sm:text-xl text-[#2D5043] leading-relaxed font-bold">
              <span className="text-[#C56B3E] font-black">שישה מפגשים</span> שמשלבים{' '}
              <span className="underline decoration-[#C56B3E]/45 decoration-2 underline-offset-4">
                ידע מקצועי על גיל המעבר
              </span>
              , כלים מעשיים, שיח פתוח וחוויה נשית משותפת.
            </p>

            <div className="border-t border-[#2D5043]/10 pt-3.5 space-y-3 text-[15px] sm:text-base text-gray-700 leading-relaxed">
              <p>
                נדבר על{' '}
                <strong className="font-bold text-[#93542B]">
                  השינויים בגוף, על המשפחה, הזוגיות, הקריירה ועל הבחירות שלנו
                </strong>{' '}
                בתקופה הזו.
              </p>
              <p>
                נפגוש נשות מקצוע, נשאל שאלות שלא תמיד יש לנו את מי לשאול{' '}
                <strong className="font-black text-[#2D5043]">
                  ונגלה שאנחנו לא היחידות שמתמודדות איתן.
                </strong>
              </p>
            </div>
          </div>

          {/* Upcoming Cycle Info Strip */}
          <div className="bg-[#2D5043] text-white rounded-2xl shadow-md border border-[#1F3A30] grid grid-cols-3 divide-x divide-x-reverse divide-white/20 text-center">
            <div className="py-3 px-2 sm:px-4">
              <span className="block text-sm sm:text-base md:text-lg font-black tracking-tight">
                מחזור חורף
              </span>
            </div>
            <div className="py-3 px-2 sm:px-4">
              <span className="block text-sm sm:text-base md:text-lg font-black tracking-tight text-[#FFE3C8]">
                כפר סבא
              </span>
            </div>
            <div className="py-3 px-2 sm:px-4">
              <span className="block text-sm sm:text-base md:text-lg font-black tracking-tight tabular-nums">
                החל מ־<span dir="ltr" className="inline-block">6.1.27</span>
              </span>
            </div>
          </div>
        </div>

        {/* Preserved Workshop Group Photo */}
        <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
          <div className="p-2.5 sm:p-3.5 bg-white shadow-xl rounded-3xl sm:rounded-[2.25rem] overflow-hidden border border-[#C56B3E]/25">
            <div className="overflow-hidden rounded-2xl sm:rounded-[1.65rem] aspect-[16/10] sm:aspect-[4/3]">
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
