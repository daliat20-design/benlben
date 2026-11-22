import React, { useRef, useState } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { saveInquiry } from '../utils/inquiryStorage';
import { ImportantInfo } from './ImportantInfo';
import { PricingSection } from './PricingSection';

export type MidlifeAudienceOption = 'sharon' | 'national' | null;

interface MidlifeRegionSelectorProps {
  audienceOption: MidlifeAudienceOption;
  onSelectAudienceOption: (option: 'sharon' | 'national') => void;
  onSelectPackageAndOpenForm: (packageName: string) => void;
  onScrollToNationalForm?: () => void;
}

const MIDLIFE_CONTACTS = {
  dalit: { name: 'דלית', cleanNumber: '972508353731' },
  elsie: { name: 'אלסי', cleanNumber: '972547458668' },
};

export const MidlifeRegionSelector: React.FC<MidlifeRegionSelectorProps> = ({
  audienceOption,
  onSelectAudienceOption,
  onSelectPackageAndOpenForm,
  onScrollToNationalForm,
}) => {
  const sharonPanelRef = useRef<HTMLDivElement>(null);

  const handleSharonClick = () => {
    onSelectAudienceOption('sharon');
    setTimeout(() => {
      if (sharonPanelRef.current) {
        const yOffset = -84;
        const y = sharonPanelRef.current.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 60);
  };

  const handleNationalClick = () => {
    onSelectAudienceOption('national');
    setTimeout(() => {
      if (onScrollToNationalForm) {
        onScrollToNationalForm();
      } else {
        const el = document.getElementById('national-region-form');
        if (el) {
          const yOffset = -84;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    }, 80);
  };

  return (
    <>
      <section
        id="midlife-region-choice"
        className="py-10 sm:py-14 bg-[#FFF9F4] border-b border-[#2D5043]/15 px-4 sm:px-6 scroll-mt-20"
        dir="rtl"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-7 sm:mb-9">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#2D5043] tracking-tight">
              איפה נפגשות?
            </h2>
            <div className="h-1 w-16 bg-[#C56B3E] mx-auto mt-3 rounded-full opacity-80" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-right">
            {/* Option 1: Sharon */}
            <div
              className={`rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between space-y-6 ${
                audienceOption === 'sharon'
                  ? 'bg-[#FFFCF5] border-2 border-[#C56B3E] shadow-lg'
                  : 'bg-white border-2 border-[#C56B3E]/30 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-[#C56B3E] leading-snug">
                  מצטרפת אלינו באזור השרון?
                </h3>
                <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-medium">
                  מחזור החורף הקרוב יתקיים בכפר סבא.
                </p>
              </div>

              <button
                type="button"
                onClick={handleSharonClick}
                aria-pressed={audienceOption === 'sharon'}
                className={`w-full py-3.5 px-5 rounded-full text-sm sm:text-base font-black transition-all cursor-pointer ${
                  audienceOption === 'sharon'
                    ? 'bg-[#C56B3E] text-white shadow-md'
                    : 'bg-[#FFF4EB] text-[#C56B3E] hover:bg-[#C56B3E] hover:text-white border border-[#C56B3E]/30'
                }`}
              >
                לפרטים, מחירים והרשמה
              </button>
            </div>

            {/* Option 2: Other Regions */}
            <div
              className={`rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between space-y-6 ${
                audienceOption === 'national'
                  ? 'bg-[#EBF4EE] border-2 border-[#2D5043] shadow-lg'
                  : 'bg-white border-2 border-[#2D5043]/30 shadow-sm'
              }`}
            >
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-[#2D5043] leading-snug">
                  רוצה שנגיע גם אליכן?
                </h3>
                <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-medium">
                  נשמח לבדוק אפשרות לפתיחת קבוצה גם ביישוב שלך.
                </p>
              </div>

              <button
                type="button"
                onClick={handleNationalClick}
                aria-pressed={audienceOption === 'national'}
                className={`w-full py-3.5 px-5 rounded-full text-sm sm:text-base font-black transition-all cursor-pointer ${
                  audienceOption === 'national'
                    ? 'bg-[#2D5043] text-white shadow-md'
                    : 'bg-[#DCECE3] text-[#2D5043] hover:bg-[#2D5043] hover:text-white border border-[#2D5043]/30'
                }`}
              >
                רוצה סדנה באזור שלי
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 & 10: Revealed Only When Sharon Is Selected */}
      <div ref={sharonPanelRef} className="scroll-mt-20">
        {audienceOption === 'sharon' && (
          <div className="animate-fade-in">
            <ImportantInfo hideDates={true} />
            <PricingSection onSelectPackage={onSelectPackageAndOpenForm} />
          </div>
        )}
      </div>
    </>
  );
};

/* Section 13: קבוצה באזור אחר בארץ — rendered after shared "ומה את מקבלת?" when national is selected */
export const MidlifeNationalForm: React.FC = () => {
  const [nationalName, setNationalName] = useState('');
  const [nationalPhone, setNationalPhone] = useState('');
  const [nationalTown, setNationalTown] = useState('');
  const [nationalHosting, setNationalHosting] = useState('');
  const [nationalErrors, setNationalErrors] = useState<{
    name?: string;
    phone?: string;
    town?: string;
  }>({});
  const [isNationalSubmitting, setIsNationalSubmitting] = useState(false);
  const [isNationalSubmitted, setIsNationalSubmitted] = useState(false);
  const [submittedNationalLead, setSubmittedNationalLead] = useState<{
    name: string;
    town: string;
  } | null>(null);

  const validatePhone = (val: string) => {
    const clean = val.replace(/[\s-]/g, '');
    return /^(05\d{8}|0[23489]\d{7})$/.test(clean);
  };

  const handleNationalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errors: { name?: string; phone?: string; town?: string } = {};

    if (!nationalName.trim()) {
      errors.name = 'נא להזין שם מלא';
    } else if (nationalName.trim().length < 2) {
      errors.name = 'השם קצר מדי';
    }

    if (!nationalPhone.trim()) {
      errors.phone = 'נא להזין מספר נייד';
    } else if (!validatePhone(nationalPhone.trim())) {
      errors.phone = 'נא להזין מספר טלפון ישראלי תקין (לדוגמה: 050-1234567)';
    }

    if (!nationalTown.trim()) {
      errors.town = 'נא לציין את שם היישוב';
    } else if (nationalTown.trim().length < 2) {
      errors.town = 'נא להזין שם יישוב תקין';
    }

    if (Object.keys(errors).length > 0) {
      setNationalErrors(errors);
      return;
    }

    setIsNationalSubmitting(true);
    setNationalErrors({});

    const trimmedName = nationalName.trim();
    const trimmedPhone = nationalPhone.trim();
    const trimmedTown = nationalTown.trim();
    const trimmedHosting = nationalHosting.trim();

    try {
      const localKey = 'midlife_national_inquiries';
      const existing = JSON.parse(localStorage.getItem(localKey) || '[]');
      existing.unshift({
        id: 'midlife_local_' + Date.now(),
        fullName: trimmedName,
        phone: trimmedPhone,
        town: trimmedTown,
        hostingGroup: trimmedHosting || undefined,
        selectedPlan: 'הבאת סדנת אמצע החיים ליישוב שלך',
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(localKey, JSON.stringify(existing));

      await saveInquiry({
        fullName: trimmedName,
        phone: trimmedPhone,
        email: '',
        programs: ['סדנת אמצע החיים', 'הבאת הסדנה ליישוב שלך'],
        notes: `יישוב: ${trimmedTown}${
          trimmedHosting
            ? ` | קבוצה או מקום אירוח: ${trimmedHosting}`
            : ' | פנייה אישית (ללא מקום אירוח מוגדר כרגע)'
        }`,
        submittedAt: new Date().toISOString(),
        source: 'דף נחיתה אמצע החיים - הבאת הסדנה ליישוב',
        audienceType: trimmedHosting ? 'organization' : 'private',
        organizationName: trimmedTown,
      });

      setSubmittedNationalLead({ name: trimmedName, town: trimmedTown });
      setIsNationalSubmitted(true);
      setIsNationalSubmitting(false);
    } catch {
      setIsNationalSubmitting(false);
      setNationalErrors({
        phone: 'אירעה שגיאה קלה בשמירה. אנא נסי שוב או פני אלינו ישירות בווטסאפ.',
      });
    }
  };

  const handleResetNationalForm = () => {
    setNationalName('');
    setNationalPhone('');
    setNationalTown('');
    setNationalHosting('');
    setNationalErrors({});
    setIsNationalSubmitted(false);
    setSubmittedNationalLead(null);
  };

  return (
    <section
      id="national-region-form"
      className="py-10 sm:py-14 bg-[#FAF4EB] border-b border-[#2D5043]/15 px-4 sm:px-6 text-right scroll-mt-20 animate-fade-in"
      dir="rtl"
    >
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-9 border-2 border-[#2D5043]/30 shadow-xl space-y-6">
          <div className="space-y-3 text-right">
            <h3 className="text-2xl sm:text-3xl font-black text-[#2D5043] tracking-tight">
              רוצה שנגיע גם אליכן?
            </h3>
            <div className="space-y-2 text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
              <p>נשמח להביא את ״אמצע החיים״ גם ליישובים נוספים.</p>
              <p>
                אם יש לכן קבוצה, מרכז קהילתי או מקום שיכול לארח אותנו, נשמח לשמוע. אפשר להשאיר פרטים גם בהתעניינות אישית.
              </p>
              <p className="font-bold text-[#2D5043]">
                המועדים והמחיר ייקבעו בהתאם למיקום, למקום האירוח ולגודל הקבוצה.
              </p>
            </div>
          </div>

          {isNationalSubmitted ? (
            <div className="text-center py-6 space-y-4 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#DCECE3] text-[#2D5043] mx-auto flex items-center justify-center border border-[#2D5043]/25">
                <CheckCircle2 size={34} />
              </div>
              <h4 className="text-2xl font-black text-[#2D5043]">
                תודה רבה, {submittedNationalLead?.name}!
              </h4>
              <p className="text-base sm:text-lg text-gray-800 leading-relaxed max-w-md mx-auto">
                קיבלנו את פנייתך עבור <strong>{submittedNationalLead?.town}</strong> ונחזור אלייך בהקדם כדי לבדוק יחד את האפשרויות לקבוצה באזורך.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${MIDLIFE_CONTACTS.dalit.cleanNumber}?text=${encodeURIComponent(
                    `היי דלית, אני מתעניינת בסדנת "אמצע החיים" (מדף הנחיתה של הסדנה) והשארתי פרטים לבדיקת קבוצה ביישוב ${submittedNationalLead?.town || ''}. שמי ${submittedNationalLead?.name || ''}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#2D5043] hover:bg-[#1E362C] text-white text-sm font-black rounded-full transition-colors w-full sm:w-auto shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>שיחה עם דלית בוואטסאפ</span>
                </a>
                <a
                  href={`https://wa.me/${MIDLIFE_CONTACTS.elsie.cleanNumber}?text=${encodeURIComponent(
                    `היי אלסי, אני מתעניינת בסדנת "אמצע החיים" (מדף הנחיתה של הסדנה) והשארתי פרטים לבדיקת קבוצה ביישוב ${submittedNationalLead?.town || ''}. שמי ${submittedNationalLead?.name || ''}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#2D5043] hover:bg-[#1E362C] text-white text-sm font-black rounded-full transition-colors w-full sm:w-auto shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>שיחה עם אלסי בוואטסאפ</span>
                </a>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetNationalForm}
                  className="text-xs sm:text-sm text-gray-500 hover:text-[#2D5043] underline cursor-pointer font-medium"
                >
                  לשליחת פנייה נוספת
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleNationalSubmit} className="space-y-4 text-right" noValidate>
              <div>
                <label
                  htmlFor="midlife-national-name"
                  className="block text-sm sm:text-base font-bold text-gray-900 mb-1"
                >
                  שם מלא <span className="text-[#C56B3E]">*</span>
                </label>
                <input
                  id="midlife-national-name"
                  type="text"
                  required
                  value={nationalName}
                  onChange={(e) => {
                    setNationalName(e.target.value);
                    if (nationalErrors.name) {
                      setNationalErrors({ ...nationalErrors, name: undefined });
                    }
                  }}
                  placeholder="השם המלא שלך"
                  className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-[#FFF9F4] focus:bg-white focus:outline-none transition-all ${
                    nationalErrors.name
                      ? 'border-rose-400 ring-2 ring-rose-100'
                      : 'border-[#2D5043]/25 focus:border-[#2D5043]'
                  }`}
                />
                {nationalErrors.name && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle size={13} />
                    <span>{nationalErrors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="midlife-national-phone"
                  className="block text-sm sm:text-base font-bold text-gray-900 mb-1"
                >
                  מספר נייד <span className="text-[#C56B3E]">*</span>
                </label>
                <input
                  id="midlife-national-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={nationalPhone}
                  onChange={(e) => {
                    setNationalPhone(e.target.value);
                    if (nationalErrors.phone) {
                      setNationalErrors({ ...nationalErrors, phone: undefined });
                    }
                  }}
                  placeholder="050-1234567"
                  className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-[#FFF9F4] focus:bg-white text-right focus:outline-none transition-all ${
                    nationalErrors.phone
                      ? 'border-rose-400 ring-2 ring-rose-100'
                      : 'border-[#2D5043]/25 focus:border-[#2D5043]'
                  }`}
                />
                {nationalErrors.phone && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle size={13} />
                    <span>{nationalErrors.phone}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="midlife-national-town"
                  className="block text-sm sm:text-base font-bold text-gray-900 mb-1"
                >
                  יישוב <span className="text-[#C56B3E]">*</span>
                </label>
                <input
                  id="midlife-national-town"
                  type="text"
                  required
                  value={nationalTown}
                  onChange={(e) => {
                    setNationalTown(e.target.value);
                    if (nationalErrors.town) {
                      setNationalErrors({ ...nationalErrors, town: undefined });
                    }
                  }}
                  placeholder="באיזה יישוב תרצי שניפגש?"
                  className={`w-full px-4 py-3 rounded-xl border-2 text-base bg-[#FFF9F4] focus:bg-white focus:outline-none transition-all ${
                    nationalErrors.town
                      ? 'border-rose-400 ring-2 ring-rose-100'
                      : 'border-[#2D5043]/25 focus:border-[#2D5043]'
                  }`}
                />
                {nationalErrors.town && (
                  <p className="mt-1 text-xs text-rose-600 flex items-center gap-1 font-medium">
                    <AlertCircle size={13} />
                    <span>{nationalErrors.town}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="midlife-national-hosting"
                  className="block text-sm sm:text-base font-bold text-gray-900 mb-1"
                >
                  יש לכן קבוצה או מקום שיכול לארח?{' '}
                  <span className="text-xs font-normal text-gray-500">(לא חובה)</span>
                </label>
                <textarea
                  id="midlife-national-hosting"
                  rows={2}
                  value={nationalHosting}
                  onChange={(e) => setNationalHosting(e.target.value)}
                  placeholder="לדוגמה: קבוצת חברות, מרכז קהילתי, בית מארח או פנייה אישית..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-[#2D5043]/25 text-base bg-[#FFF9F4] focus:bg-white focus:outline-none focus:border-[#2D5043] transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isNationalSubmitting}
                  className="w-full py-4 px-6 text-base sm:text-lg font-black text-white bg-[#2D5043] hover:bg-[#1E362C] rounded-full shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <Send size={18} className="rotate-180" />
                  <span>
                    {isNationalSubmitting
                      ? 'שומרת פרטים...'
                      : 'אשמח לשמוע על קבוצה באזור שלי'}
                  </span>
                </button>
              </div>

              <p className="text-center text-xs text-gray-500 pt-1">
                הפרטים ישמשו ליצירת קשר אישי בלבד.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
