import React from 'react';
import { CONTACT_PHONE, WHATSAPP_MESSAGE } from '../constants';
import { MessageCircle } from 'lucide-react';

interface PricingSectionProps {
  hidePrices?: boolean;
  onSelectPackage?: (packageName: string) => void;
  includedTitle?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPackage,
}) => {
  const handleSelect = (pkgName: string) => {
    if (onSelectPackage) {
      onSelectPackage(pkgName);
      return;
    }
    const el = document.getElementById('interest-form') || document.getElementById('interest');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="pricing"
      className="py-10 sm:py-14 bg-white border-b border-[#2D5043]/15 px-4 sm:px-6 text-right scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl font-black text-[#C56B3E] tracking-tight">
            ההשקעה שלך בעצמך
          </h2>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto mt-3 rounded-full opacity-80" />
        </div>

        {/* Single Central Pricing Card */}
        <div className="bg-[#FFFDF9] rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-9 border-2 border-[#C56B3E]/40 shadow-xl space-y-6">
          {/* Centerpiece Full Workshop Price (900 ₪) */}
          <div className="text-center pb-5 border-b border-[#C56B3E]/20 space-y-1.5">
            <p className="text-base sm:text-lg font-black text-[#2D5043]">
              הסדנה המלאה | 6 מפגשים
            </p>
            <div className="text-5xl sm:text-6xl font-black text-[#C56B3E] tracking-tight leading-none py-1">
              900 ₪
            </div>
            <p className="text-sm sm:text-base font-bold text-[#93542B]">
              150 ₪ למפגש
            </p>
          </div>

          {/* Two Sub-options in concise smaller rows */}
          <div className="space-y-3 text-right">
            <p className="text-sm sm:text-base font-black text-[#2D5043]">
              אפשר גם אחרת:
            </p>

            {/* Strongly highlighted row: באות יחד — הכי מומלצת וכדאית */}
            <div className="p-5 rounded-2xl bg-gradient-to-l from-[#FFF1E3] via-[#FFF6EC] to-[#FFF1E3] border-2 border-[#C56B3E] shadow-md space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-lg sm:text-xl font-black text-[#C56B3E]">
                  באות יחד | 810 ₪ לכל אחת
                </p>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#C56B3E] text-white text-xs sm:text-sm font-black shadow-xs">
                  הכי מומלצת וכדאית
                </span>
              </div>
              <p className="text-sm sm:text-base text-gray-800 font-semibold">
                בהרשמה משותפת של שתי משתתפות לכל ששת המפגשים.
              </p>
            </div>

            {/* Second row: שלושה בתור התחלה */}
            <div className="p-4 rounded-2xl bg-[#F8FAF9] border border-[#2D5043]/20">
              <p className="text-base sm:text-lg font-black text-[#2D5043]">
                שלושה בתור התחלה | 510 ₪
              </p>
              <p className="text-xs sm:text-sm text-gray-700 font-medium mt-0.5">
                שלושת המפגשים הראשונים, 170 ₪ למפגש.
              </p>
            </div>

            {/* Bottom readable note */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-1">
              רוצה להמשיך אחרי שלושת המפגשים הראשונים? תוכלי להצטרף לשלושת המפגשים הנותרים בתוספת 390 ₪, באותו מחזור ובכפוף למקום פנוי.
            </p>
          </div>

          {/* Primary CTA + Secondary WhatsApp CTA after prices */}
          <div className="pt-2 space-y-4 text-center border-t border-[#C56B3E]/15">
            <button
              type="button"
              onClick={() => handleSelect('הסדנה המלאה | 900 ₪')}
              className="w-full py-4 px-6 rounded-full bg-[#C56B3E] hover:bg-[#B85D19] text-white font-black text-base sm:text-lg transition-all shadow-md hover:shadow-lg border-b-4 border-[#93542B] cursor-pointer"
            >
              לשריון מקום והשארת פרטים
            </button>

            <div className="space-y-2 pt-1">
              <p className="text-sm font-bold text-[#2D5043]">
                מתלבטת או רוצה לשאול משהו?
              </p>
              <a
                href={`https://wa.me/${CONTACT_PHONE}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#2D5043] border-2 border-[#2D5043]/30 hover:border-[#2D5043] hover:bg-[#EBF4EE] text-sm font-bold transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                <span>בואי נדבר בוואטסאפ</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
