import React from 'react';
import { ImageGallery } from './ImageGallery';

/* Section 3: הצצה לרגעים שלנו */
export const MidlifeGallerySection: React.FC = () => {
  return (
    <section
      id="gallery-section"
      className="py-10 sm:py-14 bg-[#F5EBD6]/70 border-b border-[#2D5043]/15 px-4 sm:px-6 scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center mb-6 sm:mb-8 space-y-2.5 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#C56B3E] text-center tracking-tight">
            הצצה לרגעים שלנו
          </h2>
          <p className="text-base sm:text-lg font-black text-[#2D5043]">
            גללי לצדדים לצפייה בתמונות נוספות
          </p>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto rounded-full opacity-80" />
        </div>

        <div className="w-full max-w-3xl bg-white rounded-3xl p-2.5 sm:p-3 shadow-md overflow-hidden border border-[#C56B3E]/25">
          <ImageGallery />
        </div>
      </div>
    </section>
  );
};

/* Section 6: נעים להכיר, אנחנו דלית ואלסי */
export const MidlifeFoundersSection: React.FC = () => {
  return (
    <section
      id="team"
      className="py-10 sm:py-14 md:py-16 bg-[#E6EFE9] border-b border-[#2D5043]/15 px-4 sm:px-6 text-right scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-8 md:p-10 border border-[#2D5043]/20 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Joint Photo (Top on Mobile, Side on Desktop) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FFF4EB] border border-[#C56B3E]/20 shadow-sm aspect-[4/3.5]">
                <img
                  src="https://i.postimg.cc/T3rB3TgC/standing-together-lounge.jpg"
                  alt="דלית כורה ואלסי זיסלמן"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/dalit-and-elsie.png';
                  }}
                />
              </div>
            </div>

            {/* Unified Story Text */}
            <div className="lg:col-span-7 space-y-4 text-right">
              <div className="space-y-2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#2D5043] tracking-tight">
                  נעים להכיר, אנחנו דלית ואלסי
                </h2>
                <div className="h-1 w-16 bg-[#C56B3E] rounded-full opacity-80" />
              </div>

              <div className="space-y-3 text-base sm:text-lg text-gray-800 leading-relaxed font-normal">
                <p className="font-bold text-[#2D5043]">
                  מאחורי ״בין לבין״ עומדות שתינו, עם ניסיון, כלים וחוזקות שמשלימים זה את זה.
                </p>
                <p>
                  <strong className="font-black text-[#93542B]">דלית כורה</strong>, מגיעה מעולמות ניהול הפרויקטים, הפקת התוכן והחוויות, עם אהבה גדולה לחיבורים בין אנשים וליצירת מפגשים שיש בהם מחשבה על כל פרט.
                </p>
                <p>
                  <strong className="font-black text-[#2D5043]">אלסי זיסלמן</strong>, מנחה ומרצה, טריינרית NLP, מביאה ניסיון בליווי תהליכי שינוי, הקשבה וכלים מעשיים להתפתחות אישית.
                </p>
                <p>
                  יחד אנחנו יוצרות מרחבים שמשלבים תוכן מקצועי, חוויה ושיח פתוח, עם הרבה מחשבה על מה שקורה במפגש וגם על מה שכל אחת לוקחת איתה הביתה.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* Section 11: אז מה את לוקחת ? (מקטע משותף לכל הגולשות, ללא אייקונים) */
export const MidlifeBenefitsSection: React.FC = () => {
  const benefits = [
    {
      title: 'ידע שעושה סדר',
      text: 'מפגשים עם נשות מקצוע מומחיות בתחומן, מידע רלוונטי ותשובות לשאלות שמעסיקות אותנו באמצע החיים.',
      border: 'border-t-[#C56B3E]',
      titleColor: 'text-[#C56B3E]',
    },
    {
      title: 'כלים שלוקחים לחיים',
      text: 'התנסויות מעשיות, כלים מעולם ה-NLP וחומרי תוכן שאפשר לקחת גם להמשך הדרך.',
      border: 'border-t-[#2D5043]',
      titleColor: 'text-[#2D5043]',
    },
    {
      title: 'שיח, חיבור ונקודות מבט חדשות',
      text: 'קבוצה נשית, שיחה פתוחה והזדמנות לשתף, להקשיב ולפגוש נשים בתקופת חיים דומה.',
      border: 'border-t-[#2D5043]',
      titleColor: 'text-[#2D5043]',
    },
    {
      title: 'חוויה מוקפדת ומפנקת',
      text: 'מפגשים בני שלוש שעות, הנחיה וליווי, ערכות חווייתיות, כיבוד, אירוח וקבוצת וואטסאפ ייעודית להמשך הקשר בין המפגשים.',
      border: 'border-t-[#C56B3E]',
      titleColor: 'text-[#C56B3E]',
    },
  ];

  return (
    <section
      id="takeaways"
      className="py-10 sm:py-14 bg-[#EBF4EE] border-b border-[#2D5043]/15 px-4 sm:px-6 text-right scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-7 sm:mb-9">
          <h2 className="text-3xl sm:text-4xl font-black text-[#2D5043] tracking-tight">
            אז מה את לוקחת ?
          </h2>
          <div className="h-1 w-16 bg-[#C56B3E] mx-auto mt-3 rounded-full opacity-80" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {benefits.map((item) => (
            <div
              key={item.title}
              className={`bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-[#2D5043]/15 border-t-[6px] ${item.border} shadow-sm space-y-2`}
            >
              <h3 className={`text-lg sm:text-xl font-black ${item.titleColor}`}>
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* Section 14: סיום הדף */
interface MidlifePreFormCTAProps {
  onOpenForm?: () => void;
  isFormOpen?: boolean;
  audienceOption?: 'sharon' | 'national' | null;
  onScrollToRegionChoice?: () => void;
  onScrollToNationalForm?: () => void;
}

export const MidlifePreFormCTA: React.FC<MidlifePreFormCTAProps> = ({
  onOpenForm,
  audienceOption = null,
  onScrollToRegionChoice,
  onScrollToNationalForm,
}) => {
  const handleButtonClick = () => {
    if (audienceOption === 'sharon' && onOpenForm) {
      onOpenForm();
    } else if (audienceOption === 'national' && onScrollToNationalForm) {
      onScrollToNationalForm();
    } else if (onScrollToRegionChoice) {
      onScrollToRegionChoice();
    } else {
      const el = document.getElementById('midlife-region-choice');
      if (el) {
        const yOffset = -80;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="interest"
      className="py-10 sm:py-14 bg-[#2D5043] border-b-4 border-[#1F3A30] px-4 sm:px-6 text-center scroll-mt-20"
      dir="rtl"
    >
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-9 border border-[#C56B3E]/30 shadow-xl space-y-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#C56B3E] tracking-tight">
            מה אומרת שניפגש באמצע החיים ?
          </h2>
          <div className="space-y-1.5 text-base sm:text-lg text-gray-800 leading-relaxed">
            <p className="font-normal">
              לא צריך להכיר את כל התסמינים, להגיע עם שאלה גדולה או לחשוב שאת זקוקה לשינוי.
            </p>
            <p className="text-lg sm:text-xl font-black text-[#2D5043]">
              מספיק להיות סקרנית.
            </p>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleButtonClick}
              className="w-full sm:w-auto bg-[#C56B3E] hover:bg-[#B85D19] text-white px-10 py-3.5 sm:py-4 rounded-full text-lg font-black shadow-md hover:shadow-lg transition-all border-b-4 border-[#93542B] cursor-pointer min-h-[48px]"
            >
              אני רוצה להצטרף
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
