
import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div 
        className="absolute inset-0 bg-brand-green/40 backdrop-blur-md" 
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-4xl max-h-[80vh] overflow-hidden rounded-[2.5rem] shadow-2xl flex flex-col animate-fade-in border border-brand-beige">
        <div className="p-6 md:p-8 border-b border-brand-beige flex justify-between items-center bg-brand-beige/20">
          <h2 className="text-2xl md:text-3xl font-black text-brand-green">{title}</h2>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white shadow-sm border border-brand-beige flex items-center justify-center text-brand-green hover:bg-brand-orange hover:text-white transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-8 md:p-12 overflow-y-auto text-right text-gray-700 leading-relaxed font-medium">
          {children}
        </div>
        <div className="p-6 bg-brand-beige/10 border-t border-brand-beige text-center">
          <button 
            onClick={onClose}
            className="bg-brand-green text-white px-8 py-2 rounded-full font-bold hover:bg-brand-orange transition-all"
          >
            סגירה
          </button>
        </div>
      </div>
    </div>
  );
};

export const LegalModals: React.FC<{ 
  activeModal: 'terms' | 'privacy' | null; 
  closeModal: () => void; 
  variant?: 'default' | 'soul' | 'ahead-of-you';
}> = ({ activeModal, closeModal, variant = 'default' }) => {
  return (
    <>
      {/* Terms of Use */}
      <Modal 
        isOpen={activeModal === 'terms'} 
        onClose={closeModal} 
        title="תקנון התוכנית ותנאי הרשמה"
      >
        {variant === 'ahead-of-you' ? (
          <div className="space-y-6">
            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">1. כללי</h3>
              <p>התוכנית &quot;עוד לפנייך (60+)&quot; מופעלת על ידי &quot;בין לבין | מרחבים לנשים&quot; (דלית כורה ואלסי זיסלמן). ההרשמה וההשתתפות במפגשים מותנות בקריאת תקנון זה ואישורו.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">2. מועדים ועלות הסדרה</h3>
              <p>התוכנית כוללת סדרה של 4 מפגשים בכפר סבא בימי רביעי בשעות 19:00–22:00 בתאריכים: 13.1, 20.1, 27.1, 3.2. עלות ההשתתפות בסדרה המלאה: 600 ₪ בהרשמה אישית, או 550 ₪ לכל אחת בהרשמה עם חברה.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">3. הרשמה ותשלום</h3>
              <ul className="list-disc pr-5 space-y-2">
                <li>ההרשמה היא לסדרה מלאה של ארבעה מפגשים.</li>
                <li>מילוי טופס הפרטים כשלעצמו אינו משריין מקום; המקום משוריין רק לאחר השלמת התשלום בפייבוקס ואימותו.</li>
                <li>יש להקפיד לרשום את השם בטופס ההרשמה ובפייבוקס באותה צורה כדי שניתן יהיה לשייך את התשלום.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">4. פתיחת הקבוצה והחזר מלא במקרה של אי־קיום</h3>
              <p>פתיחת התוכנית מותנית בגיבוש קבוצה עם מספר מינימלי של נרשמות. <strong>במידה ולא תתגבש קבוצה עם מינימום נרשמות והמחזור לא ייפתח – הכסף יוחזר במלואו (100%).</strong> הודעה על אישור פתיחת הקבוצה תימסר עד שבוע לפני מועד הפתיחה (6.1).</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">5. מדיניות ביטולים והחלפות</h3>
              <ul className="list-disc pr-5 space-y-2">
                <li><strong>ביטול עד חודש לפני מועד הפתיחה (עד 13.12 כולל):</strong> החזר כספי מלא (100%).</li>
                <li><strong>ביטול עד שבועיים לפני מועד הפתיחה (בין 14.12 ל־30.12 כולל):</strong> החזר של 50% מהתשלום.</li>
                <li><strong>ביטול בשבועיים האחרונים שלפני הפתיחה (החל מ־31.12) או לאחר תחילת התוכנית:</strong> לא יינתן החזר כספי, בכפוף להוראות הדין.</li>
                <li><strong>העברת מקום:</strong> בכל מקרה של ביטול, ובפרט בשבועיים האחרונים, ניתן להעביר את ההשתתפות בסדרה במלואה לחברה / למשתתפת אחרת (שאינה רשומה) בתיאום מראש מול צוות התוכנית.</li>
                <li><strong>בהרשמה עם חברה (550 ₪ לכל אחת):</strong> אם אחת מהשתיים מבטלת והשנייה ממשיכה לבדה, ההשתתפות של הממשיכה תחושב לפי תעריף הרשמה אישית (600 ₪ – השלמת הפרש של 50 ₪), אלא אם תירשם חברה חלופית במקומה.</li>
                <li><strong>מפגש בודד:</strong> לא יינתן החזר כספי או זיכוי בגין היעדרות ממפגש בודד.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">6. זכויות ביטול על פי חוק</h3>
              <div className="space-y-2">
                <p>תנאי הביטול כפופים לחוק הגנת הצרכן. בכל מקרה שבו עומדת למשתתפת זכות ביטול על פי חוק, יחולו הוראות החוק גם אם הן מיטיבות עמה ביחס לתנאים המפורטים לעיל.</p>
                <p>בקשות ביטול יימסרו בכתב בוואטסאפ או במייל לצוות התוכנית.</p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">7. שינויים בתוכנית</h3>
              <p>הנהלת התוכנית שומרת לעצמה את הזכות לבצע התאמות במועדים, במיקום (באזור כפר סבא), בתכנים או בזהות המנחות במידת הצורך ובמקרים בלתי צפויים, תוך עדכון המשתתפות מראש ככל הניתן.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">8. סודיות, כבוד הדדי וקניין רוחני</h3>
              <ul className="list-disc pr-5 space-y-2">
                <li>המפגשים מתקיימים במרחב נשי בטוח ומכבד — מה שנאמר בקבוצה נשאר בקבוצה, והמשתתפות מתחייבות לשמור על פרטיות חברות הקבוצה.</li>
                <li>חל איסור מוחלט על הקלטה, צילום או הפצה של חומרי התוכן, המצגות והמפגשים ללא אישור מראש ובכתב מהנהלת &quot;בין לבין&quot;.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">9. אופי המפגשים</h3>
              <p>התוכנית הינה סדרת מפגשי תוכן, היכרות והתפתחות אישית, ואינה מהווה טיפול רפואי, פסיכולוגי או ייעוץ מקצועי מכל סוג שהוא. ההשתתפות הינה באחריות המשתתפת בלבד.</p>
            </section>
          </div>
        ) : variant === 'soul' ? (
          <div className="space-y-6">
            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">1. כללי ושיתוף הפעולה</h3>
              <p>הסדנה &quot;אמצע החיים – אימון לנשמה&quot; מופעלת על ידי &quot;בין לבין | מרחבים לנשים&quot; בשיתוף פעולה עם סטודיו רעות. ההרשמה וההשתתפות במפגשים מותנות בקריאת תקנון זה ואישורו.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">2. מועדים ועלות הסדרה</h3>
              <p>המחזור הראשון כולל 4 מפגשים בימי מוצ&quot;ש בין השעות 19:00–22:00 בתאריכים: 9.1.27, 16.1.27, 23.1.27, 30.1.27. עלות הסדנה בהנחה המיוחדת למחזור הראשון היא 125 ש&quot;ח למפגש (במקום 150 ש&quot;ח), סה&quot;כ 500 ש&quot;ח לכל הסדרה.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">3. תנאי הרשמה וביטול</h3>
              <ul className="list-disc pr-5 space-y-2">
                <li>ההרשמה היא לסדרה מלאה של ארבעה מפגשים. המקום בסדנה משוריין לאחר השלמת התשלום.</li>
                <li>ביטול עד 4.12.2026: החזר כספי מלא.</li>
                <li>ביטול בין 5.12 ל-11.12.2026: החזר של 50% מהתשלום.</li>
                <li>ביטול החל מ-12.12.2026: לא יינתן החזר כספי, בכפוף להוראות הדין.</li>
                <li>במקרה של ביטול מאוחר ניתן להעביר את ההשתתפות בסדרה במלואה למשתתפת אחרת, בתיאום מראש.</li>
                <li>ככל שתהיה אפשרות לסייע במציאת משתתפת חלופית או להציע פתרון אחר, נשמח לעשות זאת.</li>
                <li>לא יינתן החזר בגין היעדרות ממפגש בודד.</li>
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">4. קיום הסדנה ושינויים בתוכנית</h3>
              <div className="space-y-2">
                <p>פתיחת הסדנה מותנית במספר מינימלי של משתתפות. אישור סופי על קיומה יישלח עד 12.12.2026.</p>
                <p>אם הסדנה לא תיפתח ביוזמת המארגנות, יוחזר מלוא התשלום.</p>
                <p>הנהלת התוכנית שומרת לעצמה את הזכות לבצע התאמות במועדים, בתכנים או בזהות המרצות במידת הצורך, תוך עדכון מראש של המשתתפות.</p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">5. זכויות ביטול על פי חוק</h3>
              <div className="space-y-2">
                <p>תנאי הביטול כפופים לחוק הגנת הצרכן. במקרים שבהם עומדת למשתתפת זכות ביטול על פי חוק, יחולו הוראות החוק לעניין מועדי הביטול ודמי הביטול, גם אם הן מיטיבות עמה ביחס לתנאים המפורטים לעיל.</p>
                <p>בקשות ביטול יימסרו באמצעות דרכי ההתקשרות המפורסמות באתר.</p>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">6. סודיות, כבוד הדדי וקניין רוחני</h3>
              <p>השיח במפגשים מתקיים במרחב נשי בטוח ומכבד — מה שנאמר בקבוצה נשאר בקבוצה. חל איסור מוחלט על הקלטה, צילום או הפצה של חומרי התוכן והמרצות ללא אישור מראש ובכתב מהנהלת בין לבין.</p>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">1. כללי</h3>
              <p>השתתפות בתוכנית "בין לבין" (להלן: "התוכנית") מותנית בקבלת תנאי תקנון זה. התוכנית מופעלת על ידי הנהלת התוכנית.</p>
            </section>
            
            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">2. הרשמה</h3>
              <p>ההרשמה הראשונית לתוכנית מתבצעת באמצעות טופס הצטרפות. הבטחת המקום בתוכנית תתבצע לאחר שיחה אישית והסדרת הרישום מול צוות התוכנית.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">3. שינויים בתוכנית</h3>
              <p>הנהלת התוכנית שומרת לעצמה את הזכות לבצע שינויים בלוח הזמנים, בזהות המרצות או בתכנים במידת הצורך, תוך עדכון המשתתפות מראש ככל הניתן.</p>
            </section>

            <section>
              <h3 className="text-xl font-black text-brand-orange mb-3">4. קניין רוחני</h3>
              <p>חל איסור מוחלט על הקלטה, צילום או הפצה של חומרי הלימוד והתכנים המועברים במפגשים ללא אישור מפורש ובכתב מהנהלת התוכנית.</p>
            </section>
          </div>
        )}
      </Modal>

      {/* Privacy Policy */}
      <Modal 
        isOpen={activeModal === 'privacy'} 
        onClose={closeModal} 
        title="מדיניות פרטיות"
      >
        <div className="space-y-6">
          <section>
            <h3 className="text-xl font-black text-brand-orange mb-3">1. איסוף מידע</h3>
            <p>המידע הנאסף בטופס הצטרפות (שם, טלפון, אימייל) נועד ליצירת קשר ראשוני לצורך מתן פרטים על התוכנית בלבד.</p>
          </section>
          
          <section>
            <h3 className="text-xl font-black text-brand-orange mb-3">2. שימוש במידע</h3>
            <p>אנו משתמשים במידע שלך כדי לעדכן אותך בנוגע לרישום לתוכנית ובנוגע לאירועים ומפגשים עתידיים שלנו. תוכלו לבקש להסיר את עצמכם מרשימת התפוצה בכל עת.</p>
          </section>

          <section>
            <h3 className="text-xl font-black text-brand-orange mb-3">3. אבטחת מידע</h3>
            <p>אנו נוקטים באמצעי הזהירות המקובלים כדי להגן על המידע האישי שלך. המידע לא יועבר, יימכר או יושכר לצדדים שלישיים ללא הסכמתך המפורשת.</p>
          </section>

          <section>
            <h3 className="text-xl font-black text-brand-orange mb-3">4. קבצי עוגיות (Cookies)</h3>
            <p>האתר עשוי להשתמש בעוגיות לצורך שיפור חוויית המשתמש וסטטיסטיקות פנימיות בלבד.</p>
          </section>
        </div>
      </Modal>
    </>
  );
};
