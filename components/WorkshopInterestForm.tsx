import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, MessageCircle, AlertCircle, Check } from 'lucide-react';
import { saveInquiry } from '../utils/inquiryStorage';

export const WORKSHOP_PACKAGES = [
  {
    id: 'full',
    label: 'הסדנה המלאה | 900 ₪',
  },
  {
    id: 'together',
    label: 'באות יחד | 810 ₪ לכל אחת',
  },
  {
    id: 'first3',
    label: 'שלושת המפגשים הראשונים | 510 ₪',
  },
  {
    id: 'undecided',
    label: 'עדיין מתלבטת',
  },
];

interface WorkshopInterestFormProps {
  id?: string;
  selectedPackage?: string;
  onSelectPackage?: (pkg: string) => void;
}

export const WorkshopInterestForm: React.FC<WorkshopInterestFormProps> = ({
  id = 'interest-form',
  selectedPackage: externalSelectedPackage,
  onSelectPackage,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedPkg, setSelectedPkg] = useState<string>('הסדנה המלאה | 900 ₪');
  const [aboutSelf, setAboutSelf] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (externalSelectedPackage) {
      if (externalSelectedPackage.includes('באות יחד')) {
        setSelectedPkg('באות יחד | 810 ₪ לכל אחת');
      } else if (
        externalSelectedPackage.includes('שלושה') ||
        externalSelectedPackage.includes('שלושת') ||
        externalSelectedPackage.includes('510')
      ) {
        setSelectedPkg('שלושת המפגשים הראשונים | 510 ₪');
      } else if (externalSelectedPackage.includes('מתלבטת')) {
        setSelectedPkg('עדיין מתלבטת');
      } else if (
        externalSelectedPackage.includes('המלאה') ||
        externalSelectedPackage.includes('900') ||
        externalSelectedPackage.includes('6 מפגשים')
      ) {
        setSelectedPkg('הסדנה המלאה | 900 ₪');
      }
    }
  }, [externalSelectedPackage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage('נא למלא שם מלא');
      return;
    }

    const cleanPhone = phone.trim().replace(/[\s-]/g, '');
    if (!cleanPhone || cleanPhone.length < 9) {
      setErrorMessage('נא להזין מספר טלפון נייד תקין (לפחות 9 ספרות)');
      return;
    }

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMessage('נא להזין כתובת מייל תקינה');
      return;
    }

    setIsSubmitting(true);

    try {
      await saveInquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: cleanEmail,
        programs: [`סדנת אמצע החיים: ${selectedPkg}`],
        notes: aboutSelf.trim(),
        source: 'דף נחיתה אמצע החיים - סדנת הדגל',
        submittedAt: new Date().toISOString(),
      });

      setIsSubmitted(true);
    } catch (err: any) {
      console.error('Error submitting inquiry:', err);
      setErrorMessage('אירעה שגיאה קלה בשליחה. נא לנסות שנית או לפנות אלינו בוואטסאפ.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setAboutSelf('');
    setIsSubmitted(false);
    setErrorMessage(null);
  };

  const whatsappMessage = encodeURIComponent(
    `היי דלית ואלסי, שמי ${fullName || 'מתעניינת'}, אני מתעניינת בסדנת "אמצע החיים" (מדף הנחיתה של הסדנה) ושלחתי עכשיו פרטים עבור מסלול ${selectedPkg}. אשמח לשוחח!`
  );
  const quickWhatsappUrl = `https://api.whatsapp.com/send?phone=972508353731&text=${whatsappMessage}`;

  return (
    <section id={id} className="w-full max-w-2xl mx-auto scroll-mt-20">
      <div className="bg-white rounded-3xl sm:rounded-[2.25rem] p-6 sm:p-9 shadow-xl border-2 border-[#C56B3E]/30 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-6 px-2"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-[#FFF4EB] text-[#C56B3E] flex items-center justify-center mb-5 shadow-sm border border-[#C56B3E]/30">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-[#2D5043] mb-3">
                איזה כיף, קיבלנו את הפרטים!
              </h3>

              <p className="text-lg sm:text-xl text-gray-800 mb-6 font-medium leading-relaxed max-w-lg mx-auto">
                תודה <strong className="text-[#C56B3E] font-bold">{fullName}</strong>,
                קיבלנו את פנייתך באהבה ונחזור אלייך בהקדם לטלפון{' '}
                <span dir="ltr" className="font-bold text-gray-900">{phone}</span>
                <span> לשיחה אישית ושריון מקומך במסלול <strong>{selectedPkg}</strong>.</span>
              </p>

              <div className="bg-[#FFF9F4] border border-[#C56B3E]/20 rounded-2xl p-5 max-w-md mx-auto mb-6 text-right">
                <p className="font-bold text-[#2D5043] text-base mb-2">
                  רוצה לדבר כבר עכשיו?
                </p>
                <p className="text-gray-700 text-sm mb-4 leading-normal">
                  אם את מעדיפה לשאול שאלה ישירה, מוזמנת להמשיך לשיחה בוואטסאפ:
                </p>
                <a
                  href={quickWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3 px-5 rounded-full bg-[#C56B3E] hover:bg-[#B85D19] text-white font-bold text-base shadow-md transition-all cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>המשך שיחה בוואטסאפ</span>
                </a>
              </div>

              <button
                type="button"
                onClick={resetForm}
                className="text-gray-500 hover:text-[#C56B3E] font-semibold text-sm underline underline-offset-4 cursor-pointer"
              >
                שליחת פנייה נוספת
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center mb-6 sm:mb-8 space-y-2">
                <h3 className="text-2xl sm:text-3xl font-black text-[#C56B3E] tracking-tight">
                  בואי נתחבר
                </h3>
                <p className="text-sm sm:text-base text-gray-700 max-w-lg mx-auto leading-relaxed">
                  השאירי פרטים ונחזור אלייך עם כל המידע לקראת המחזור הקרוב.
                </p>
              </div>

              {errorMessage && (
                <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2.5 text-sm sm:text-base font-medium">
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5 text-right" noValidate>
                {/* 1. שם מלא */}
                <div>
                  <label htmlFor="ws-fullName" className="block text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                    שם מלא <span className="text-[#C56B3E]">*</span>
                  </label>
                  <input
                    id="ws-fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="השם המלא שלך"
                    className="w-full px-4 py-3 text-base text-gray-900 bg-[#FFF9F4] rounded-xl border-2 border-[#C56B3E]/25 focus:border-[#C56B3E] focus:bg-white focus:outline-none transition-all"
                  />
                </div>

                {/* 2. מספר נייד וכתובת מייל */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ws-phone" className="block text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                      מספר נייד <span className="text-[#C56B3E]">*</span>
                    </label>
                    <input
                      id="ws-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="050-1234567"
                      className="w-full px-4 py-3 text-base text-gray-900 bg-[#FFF9F4] rounded-xl border-2 border-[#C56B3E]/25 focus:border-[#C56B3E] focus:bg-white focus:outline-none text-right transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="ws-email" className="block text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                      כתובת מייל <span className="text-[#C56B3E]">*</span>
                    </label>
                    <input
                      id="ws-email"
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 text-base text-gray-900 bg-[#FFF9F4] rounded-xl border-2 border-[#C56B3E]/25 focus:border-[#C56B3E] focus:bg-white focus:outline-none text-right transition-all"
                    />
                  </div>
                </div>

                {/* 3. מסלול שמעניין אותך (חובה) */}
                <div className="pt-1">
                  <label className="block text-sm sm:text-base font-bold text-gray-900 mb-2.5">
                    מסלול שמעניין אותך <span className="text-[#C56B3E]">*</span>
                  </label>

                  <div className="space-y-2.5">
                    {WORKSHOP_PACKAGES.map((pkg) => {
                      const isSelected = selectedPkg === pkg.label;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => {
                            setSelectedPkg(pkg.label);
                            if (onSelectPackage) onSelectPackage(pkg.label);
                          }}
                          className={`w-full text-right p-3.5 sm:p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center gap-3 ${
                            isSelected
                              ? 'bg-[#FFF4EB] border-[#C56B3E] shadow-xs'
                              : 'border-slate-200 bg-white hover:border-[#C56B3E]/40'
                          }`}
                        >
                          <div
                            className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center border-2 transition-all ${
                              isSelected
                                ? 'bg-[#C56B3E] border-[#C56B3E] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <span className="text-base sm:text-lg font-black text-[#2D5043]">
                            {pkg.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 4. משהו שתרצי לשאול או לספר לנו (לא חובה) */}
                <div>
                  <label htmlFor="ws-about" className="block text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                    משהו שתרצי לשאול או לספר לנו{' '}
                    <span className="text-xs font-normal text-gray-500">(לא חובה)</span>
                  </label>
                  <textarea
                    id="ws-about"
                    rows={3}
                    value={aboutSelf}
                    onChange={(e) => setAboutSelf(e.target.value)}
                    placeholder="כאן אפשר לשאול או לשתף בכל מה שחשוב לך..."
                    className="w-full px-4 py-3 text-base text-gray-900 bg-[#FFF9F4] rounded-xl border-2 border-[#C56B3E]/25 focus:border-[#C56B3E] focus:bg-white focus:outline-none transition-all resize-y"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-full bg-[#C56B3E] hover:bg-[#B85D19] text-white font-black text-lg shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 disabled:opacity-50 cursor-pointer border-b-4 border-[#93542B]"
                  >
                    {isSubmitting ? (
                      <span>שולחת פרטים...</span>
                    ) : (
                      <>
                        <span>שליחת פרטים</span>
                        <Send className="w-5 h-5 rotate-180" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 font-normal">
                    הפרטים ישמשו ליצירת קשר אישי בלבד.
                  </p>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
