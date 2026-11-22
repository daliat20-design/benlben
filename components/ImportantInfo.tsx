import React from 'react';

export const ImportantInfo: React.FC<{ hideDates?: boolean }> = () => {
  return (
    <section
      id="important-info"
      className="py-10 sm:py-14 bg-[#E6EFE9] border-b border-[#2D5043]/20 px-4 sm:px-6 text-right scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-7 sm:mb-9">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#2D5043] tracking-tight">
            מחזור חורף | כפר סבא
          </h2>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto mt-3 rounded-full opacity-80" />
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#2D5043]/20 shadow-md space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-[#FAF4EB] rounded-2xl border-r-4 border-[#C56B3E]">
              <div className="text-xs sm:text-sm font-bold text-[#93542B] mb-0.5">מועדים:</div>
              <p className="text-base sm:text-lg font-black text-[#2D5043]">
                ימי רביעי, <span dir="ltr">6.1.27</span> עד <span dir="ltr">10.2.27</span>
              </p>
            </div>

            <div className="p-4 bg-[#FAF4EB] rounded-2xl border-r-4 border-[#2D5043]">
              <div className="text-xs sm:text-sm font-bold text-[#2D5043]/80 mb-0.5">שעות:</div>
              <p className="text-base sm:text-lg font-black text-[#C56B3E]" dir="ltr">
                19:00–22:00
              </p>
            </div>

            <div className="p-4 bg-[#EFF5F1] rounded-2xl border-r-4 border-[#2D5043]">
              <div className="text-xs sm:text-sm font-bold text-[#2D5043]/80 mb-0.5">מבנה:</div>
              <p className="text-base sm:text-lg font-black text-[#2D5043]">
                6 מפגשים, אחת לשבוע
              </p>
            </div>

            <div className="p-4 bg-[#EFF5F1] rounded-2xl border-r-4 border-[#C56B3E]">
              <div className="text-xs sm:text-sm font-bold text-[#93542B] mb-0.5">למי זה מתאים?</div>
              <p className="text-base sm:text-lg font-black text-[#2D5043]">
                נשים בגילאי <span dir="ltr">45–60</span>
              </p>
            </div>

            <div className="p-4 bg-[#FAF4EB] rounded-2xl border-r-4 border-[#C56B3E] sm:col-span-2">
              <div className="text-xs sm:text-sm font-bold text-[#93542B] mb-0.5">מיקום:</div>
              <p className="text-base sm:text-lg font-black text-[#2D5043]">
                אזור התעשייה כפר סבא
              </p>
              <p className="text-xs sm:text-sm text-gray-600 italic mt-1">
                כתובת מדויקת ופרטי הגעה יישלחו למשתתפות לפני פתיחת הסדנה.
              </p>
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed pt-2 border-t border-slate-100 text-center sm:text-right">
            מספר המקומות מוגבל כדי לאפשר שיח קבוצתי אינטימי ומקרב. הנושאים והרכב המרצות למחזור הקרוב יפורסמו לפני פתיחתו.
          </p>
        </div>
      </div>
    </section>
  );
};
