import React, { useState, useEffect } from 'react';
import { MidlifeHero } from '../components/MidlifeHero';
import {
  MidlifeGallerySection,
  MidlifeFoundersSection,
  MidlifeBenefitsSection,
  MidlifePreFormCTA,
} from '../components/MidlifeStorySections';
import { MidlifeTopicsPool } from '../components/MidlifeTopicsPool';
import { SpeakersGrid } from '../components/SpeakersGrid';
import {
  MidlifeRegionSelector,
  MidlifeNationalForm,
  MidlifeAudienceOption,
} from '../components/MidlifeRegionSelector';
import { TestimonialsSection, TestimonialItem } from '../components/TestimonialsSection';
import { WorkshopInterestForm } from '../components/WorkshopInterestForm';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { WhatsAppShare } from '../components/WhatsAppShare';
import { LegalModals } from '../components/LegalModals';

const THREE_MIDLIFE_TESTIMONIALS: TestimonialItem[] = [
  {
    text: 'לקחתי איתי את האהבה, מאור הפנים, החברויות החדשות, התכנים והידע, ובעיקר את הרצון להמשיך ולממש את היכולות שלי וליהנות מהדרך.',
    author: 'ענבל ס׳',
  },
  {
    text: 'סדנה מושקעת, חווייתית ומוצלחת שהשאירה טעם של עוד. חברותא מעולה וצוות מדהים.',
    author: 'איילת',
  },
  {
    text: 'למדתי שאני לא לבד בתהליך. פגשתי נשים מקסימות וחמות, חיכיתי בכל פעם למפגש הבא.',
    author: 'ענת י׳',
  },
];

const LandingPage: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'terms' | 'privacy' | null>(null);
  const [audienceOption, setAudienceOption] = useState<MidlifeAudienceOption>(null);
  const [selectedPackage, setSelectedPackage] = useState<string>('הסדנה המלאה | 900 ₪');
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  const smoothScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleOpenForm = () => {
    setAudienceOption('sharon');
    setIsFormOpen(true);
    setTimeout(() => {
      smoothScrollTo('interest-form-wrapper');
    }, 90);
  };

  const handleSelectAudienceOption = (option: 'sharon' | 'national') => {
    setAudienceOption(option);
    if (option !== 'sharon') {
      setIsFormOpen(false);
    }
  };

  const handleSelectPackageAndOpenForm = (pkgName: string) => {
    setSelectedPackage(pkgName);
    handleOpenForm();
  };

  const handleScrollToRegionChoice = () => {
    smoothScrollTo('midlife-region-choice');
  };

  const handleScrollToNationalForm = () => {
    smoothScrollTo('national-region-form');
  };

  useEffect(() => {
    document.title = 'סדנת אמצע החיים - סדנה לנשים בגיל המעבר | בין לבין';
  }, []);

  const openTerms = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal('terms');
  };

  const openPrivacy = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveModal('privacy');
  };

  return (
    <div
      className="min-h-screen font-sans selection:bg-[#C56B3E]/20 selection:text-[#93542B] bg-[#FFF9F4] text-gray-800 overflow-x-clip"
      dir="rtl"
    >
      <Navbar hideLinks={true} />

      <main>
        {/* 1. פתיח ״אמצע החיים״ */}
        <MidlifeHero />

        {/* 2. על מה נדבר? גלריית הנושאים */}
        <MidlifeTopicsPool />

        {/* 3. הצצה לרגעים שלנו */}
        <MidlifeGallerySection />

        {/* 4. נבחרת מרצות הבית */}
        <SpeakersGrid bgClassName="bg-[#FAF4EB] border-b border-[#2D5043]/15" />

        {/* 5. נעים להכיר, דלית ואלסי */}
        <MidlifeFoundersSection />

        {/* 6. ממליצות עלינו באהבה (בעיצוב ווטסאפ) */}
        <TestimonialsSection
          bgClassName="bg-white border-b border-[#2D5043]/15"
          whatsappMode={true}
          customTestimonials={THREE_MIDLIFE_TESTIMONIALS}
        />

        {/* 8 & 9. איפה ניפגש? בחירת אזור + (לשרון) פרטי מחזור כפר סבא וכרטיס המחירים */}
        <MidlifeRegionSelector
          audienceOption={audienceOption}
          onSelectAudienceOption={handleSelectAudienceOption}
          onSelectPackageAndOpenForm={handleSelectPackageAndOpenForm}
          onScrollToNationalForm={handleScrollToNationalForm}
        />

        {/* 10. ומה את מקבלת? מקטע משותף לכולן */}
        <MidlifeBenefitsSection />

        {/* 11. טופס ההרשמה הרלוונטי (רק לאחר בחירת אזור ולחיצה על כפתור ההרשמה המתאים) */}
        {audienceOption === 'sharon' && isFormOpen && (
          <section
            id="interest-form-wrapper"
            className="py-10 sm:py-14 bg-[#FAF4EB] border-b border-[#2D5043]/15 px-4 sm:px-6 animate-fade-in"
          >
            <WorkshopInterestForm
              id="interest-form"
              selectedPackage={selectedPackage}
              onSelectPackage={setSelectedPackage}
            />
          </section>
        )}

        {audienceOption === 'national' && <MidlifeNationalForm />}

        {/* 12. סיום הדף */}
        <MidlifePreFormCTA
          onOpenForm={handleOpenForm}
          isFormOpen={isFormOpen}
          audienceOption={audienceOption}
          onScrollToRegionChoice={handleScrollToRegionChoice}
          onScrollToNationalForm={handleScrollToNationalForm}
        />
      </main>

      {/* 13. פוטר */}
      <Footer
        onOpenTerms={openTerms}
        onOpenPrivacy={openPrivacy}
        hideCtaBox={true}
        hideDecorativeIcons={true}
        bgClassName="bg-[#E6EFE9] border-t border-[#2D5043]/20"
        homeLink={{ label: 'לאתר הבית של בין לבין', to: '/?section=programs' }}
      />

      <WhatsAppShare />
      <LegalModals activeModal={activeModal} closeModal={() => setActiveModal(null)} />
    </div>
  );
};

export default LandingPage;
