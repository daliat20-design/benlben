import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { 
  Users, Phone, Mail, Calendar, MessageCircle, 
  Trash2, Search, Copy, Check, Sparkles,
  Layers, Lock, KeyRound, AlertCircle, ArrowRight,
  ShieldCheck, RefreshCw, LogOut, CheckCircle2, Share2, Smartphone, X,
  BarChart3, Eye, ChevronDown, ChevronUp, Globe, Clock, Monitor
} from 'lucide-react';
import { ButterflyIcon } from '../components/Hero';
import { 
  InquirySubmission, 
  subscribeToInquiries, 
  deleteInquiry 
} from '../utils/inquiryStorage';
import {
  PageStatsSummary,
  PageVisitLog,
  TRACKED_PAGES,
  TrackedPageKey,
  subscribeToPageStats,
  subscribeToRecentVisitLogs,
  isSelfExcludedFromAnalytics,
  setSelfExcludedFromAnalytics,
  autoExcludeTeamBrowser,
  isTeamEmail
} from '../utils/analyticsStorage';
import {
  SoulRegistration,
  subscribeToSoulRegistrations
} from '../utils/soulRegistrationStorage';
import { SoulRegistrationsPanel } from '../components/SoulRegistrationsPanel';
import { auth } from '../firebase';
import { onAuthStateChanged, GoogleAuthProvider, signInWithPopup, User } from 'firebase/auth';

const REQUIRED_PIN = '9672';
const PIN_STORAGE_KEY = 'beinlevein_inquiries_auth_granted';

const checkInitialAuth = (): boolean => {
  try {
    if (
      sessionStorage.getItem(PIN_STORAGE_KEY) === 'true' ||
      localStorage.getItem(PIN_STORAGE_KEY) === 'true'
    ) {
      return true;
    }
    const urlParams = new URLSearchParams(window.location.search);
    const hashQuery = window.location.hash.includes('?') ? window.location.hash.split('?')[1] : '';
    const hashParams = new URLSearchParams(hashQuery);
    const codeParam =
      urlParams.get('pin') ||
      urlParams.get('code') ||
      hashParams.get('pin') ||
      hashParams.get('code');

    if (codeParam === REQUIRED_PIN) {
      sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
      localStorage.setItem(PIN_STORAGE_KEY, 'true');
      return true;
    }
  } catch (e) {
    console.error('URL params check failed:', e);
  }
  return false;
};

export const InquiriesResponsesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(checkInitialAuth);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [pinDigits, setPinDigits] = useState(['', '', '', '']);
  const [pinError, setPinError] = useState(false);
  const [inquiries, setInquiries] = useState<InquirySubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'midlife' | 'general'>('all');
  const [selectedInquiry, setSelectedInquiry] = useState<InquirySubmission | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isSigningInGoogle, setIsSigningInGoogle] = useState(false);
  const [copiedDirectLink, setCopiedDirectLink] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [pageStats, setPageStats] = useState<PageStatsSummary[]>([]);
  const [showAllPageStats, setShowAllPageStats] = useState(false);
  const [visitLogs, setVisitLogs] = useState<PageVisitLog[]>([]);
  const [showVisitLogs, setShowVisitLogs] = useState(false);
  const [logPageFilter, setLogPageFilter] = useState<'all' | TrackedPageKey>('all');
  const [soulRegistrations, setSoulRegistrations] = useState<SoulRegistration[]>([]);
  const [activeSection, setActiveSection] = useState<'inquiries' | 'soul'>('inquiries');
  const [isSelfExcluded, setIsSelfExcluded] = useState<boolean>(() => isSelfExcludedFromAnalytics());
  const visitLogsRef = useRef<HTMLDivElement>(null);

  const toggleSelfExclude = () => {
    const next = !isSelfExcluded;
    setSelfExcludedFromAnalytics(next);
    setIsSelfExcluded(next);
  };

  const openVisitLogsForPage = (pageKey: 'all' | TrackedPageKey) => {
    setLogPageFilter(pageKey);
    setShowVisitLogs(true);
    setTimeout(() => {
      visitLogsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const getDirectLink = () => {
    // Shared public Cloud Run URL is universally accessible to Elsi and external users without dev login
    const publicBase = 'https://ais-pre-jttptouynfsjqnrg3kuoj3-29867443297.europe-west1.run.app';
    const origin = (typeof window !== 'undefined' && window.location.origin && !window.location.origin.includes('ais-dev-') && !window.location.origin.includes('localhost'))
      ? window.location.origin
      : publicBase;
    return `${origin}/responses?code=${REQUIRED_PIN}`;
  };

  const handleCopyDirectLink = () => {
    const url = getDirectLink();
    navigator.clipboard.writeText(url);
    setCopiedDirectLink(true);
    setTimeout(() => setCopiedDirectLink(false), 2500);
  };

  const handleShareElsiWhatsApp = () => {
    const url = getDirectLink();
    const text = encodeURIComponent(
      `היי אלסי 🌸\nזה הקישור הישיר שלנו לניהול פניות המתעניינות מהאתר (נפתח מיד בנייד ללא צורך בסיסמה):\n${url}\n\nמומלץ לשמור במסך הבית 📱`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  // Monitor searchParams changes reactively
  useEffect(() => {
    const codeParam = searchParams.get('code') || searchParams.get('pin');
    if (codeParam === REQUIRED_PIN) {
      setIsAuthenticated(true);
      sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
      localStorage.setItem(PIN_STORAGE_KEY, 'true');
    }
  }, [searchParams, location]);

  useEffect(() => {
    document.title = 'ניהול פניות מתעניינות | בין לבין';

    // Check Firebase authentication
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      if (isTeamEmail(user?.email)) {
        setIsAuthenticated(true);
        sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
        localStorage.setItem(PIN_STORAGE_KEY, 'true');
      }
    });

    const unsubscribeData = subscribeToInquiries((items) => {
      setInquiries(items);
      setLoading(false);
    });

    const unsubscribeStats = subscribeToPageStats((stats) => {
      setPageStats(stats);
    });

    const unsubscribeSoul = subscribeToSoulRegistrations((regs) => {
      setSoulRegistrations(regs);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeData();
      unsubscribeStats();
      unsubscribeSoul();
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated && autoExcludeTeamBrowser()) {
      setIsSelfExcluded(true);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const unsubscribeLogs = subscribeToRecentVisitLogs(
      (logs) => {
        setVisitLogs(logs);
      },
      250,
      logPageFilter
    );
    return () => {
      unsubscribeLogs();
    };
  }, [logPageFilter]);

  const handleDigitChange = (index: number, val: string) => {
    setPinError(false);
    const cleanVal = val.replace(/\D/g, '').slice(-1);
    const newDigits = [...pinDigits];
    newDigits[index] = cleanVal;
    setPinDigits(newDigits);

    if (cleanVal && index < 3) {
      const nextInput = document.getElementById(`inq-pin-${index + 1}`);
      nextInput?.focus();
    }

    if (index === 3 && cleanVal) {
      const completeCode = newDigits.slice(0, 3).join('') + cleanVal;
      if (completeCode === REQUIRED_PIN) {
        setIsAuthenticated(true);
        sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
        localStorage.setItem(PIN_STORAGE_KEY, 'true');
      } else {
        setPinError(true);
        setTimeout(() => {
          setPinDigits(['', '', '', '']);
          document.getElementById('inq-pin-0')?.focus();
        }, 600);
      }
    }
  };

  const handleDirectPass = () => {
    setIsAuthenticated(true);
    sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
    localStorage.setItem(PIN_STORAGE_KEY, 'true');
  };

  const handleGoogleSignIn = async () => {
    setIsSigningInGoogle(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      setIsAuthenticated(true);
      sessionStorage.setItem(PIN_STORAGE_KEY, 'true');
      localStorage.setItem(PIN_STORAGE_KEY, 'true');
    } catch (err) {
      console.error('Google Sign-in failed:', err);
    } finally {
      setIsSigningInGoogle(false);
    }
  };

  const handleLockOut = () => {
    sessionStorage.removeItem(PIN_STORAGE_KEY);
    localStorage.removeItem(PIN_STORAGE_KEY);
    setIsAuthenticated(false);
    setPinDigits(['', '', '', '']);
    setPinError(false);
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteInquiry(id);
      if (selectedInquiry?.id === id) {
        setSelectedInquiry(null);
      }
      setDeleteConfirmId(null);
    } catch (err) {
      console.error('Error deleting inquiry:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const copyInquiryDetails = (inq: InquirySubmission) => {
    const text = `🌸 פניית התעניינות - בין לבין\nשם: ${inq.fullName}\nטלפון: ${inq.phone}\nאימייל: ${inq.email}\nתוכניות שמעניינות: ${(inq.programs || []).join(', ') || 'לא צוין'}\nכמה מילים: ${inq.notes || 'אין'}\nתאריך: ${new Date(inq.submittedAt).toLocaleDateString('he-IL')}`;
    navigator.clipboard.writeText(text);
    setCopiedId(inq.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const midlifeCount = inquiries.filter(
    (inq) =>
      (inq.source && inq.source.includes('אמצע החיים')) ||
      (inq.programs && inq.programs.some((p) => p.includes('אמצע החיים')))
  ).length;

  const filteredInquiries = inquiries.filter((inq) => {
    const isMidlife =
      (inq.source && inq.source.includes('אמצע החיים')) ||
      (inq.programs && inq.programs.some((p) => p.includes('אמצע החיים')));

    if (categoryFilter === 'midlife' && !isMidlife) return false;
    if (categoryFilter === 'general' && isMidlife) return false;

    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      inq.fullName.toLowerCase().includes(term) ||
      inq.phone.includes(term) ||
      inq.email.toLowerCase().includes(term) ||
      (inq.programs && inq.programs.some((p) => p.toLowerCase().includes(term))) ||
      (inq.notes && inq.notes.toLowerCase().includes(term))
    );
  });

  // LOCK SCREEN VIEW
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-brand-cream/60 flex items-center justify-center p-4" dir="rtl">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl max-w-md w-full border border-brand-beige text-center space-y-5"
        >
          <div className="w-14 h-14 bg-brand-orange/15 text-brand-orange rounded-full flex items-center justify-center mx-auto shadow-inner">
            <Lock className="w-7 h-7" />
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl font-black text-brand-green mb-1">פניות התעניינות - בין לבין</h1>
            <p className="text-xs text-gray-500">הזיני את קוד הגישה (9672) או לחצי לכניסה מהירה</p>
          </div>

          {/* Quick 1-click Unlock Button */}
          <button
            type="button"
            onClick={handleDirectPass}
            className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-brand-green to-brand-lightGreen hover:opacity-95 text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            <KeyRound className="w-4 h-4 text-brand-orange" />
            <span>כניסה ישירה כמנהלת (קוד 9672)</span>
          </button>

          <div className="relative flex items-center justify-center my-2">
            <div className="border-t border-brand-beige w-full"></div>
            <span className="bg-white px-3 text-[11px] text-gray-400 font-bold uppercase">או הקלדת קוד</span>
          </div>

          <div className="flex justify-center gap-3 dir-ltr">
            {[0, 1, 2, 3].map((idx) => (
              <input
                key={idx}
                id={`inq-pin-${idx}`}
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={pinDigits[idx]}
                onChange={(e) => handleDigitChange(idx, e.target.value)}
                className={`w-11 h-13 sm:w-12 sm:h-14 text-center text-2xl font-black rounded-xl border-2 transition-all outline-none ${
                  pinError 
                    ? 'border-red-500 bg-red-50 text-red-700' 
                    : pinDigits[idx] 
                    ? 'border-brand-orange bg-brand-orange/10 text-brand-green' 
                    : 'border-brand-beige bg-brand-cream/30 focus:border-brand-orange'
                }`}
              />
            ))}
          </div>

          {pinError && (
            <motion.div 
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-2 text-red-600 text-sm font-bold"
            >
              <AlertCircle className="w-4 h-4" />
              <span>קוד שגוי. נסי שוב או לחצי על כפתור הכניסה הישירה.</span>
            </motion.div>
          )}

          {/* Keypad for mobile */}
          <div className="grid grid-cols-3 gap-2 pt-1 max-w-xs mx-auto">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  if (k === 'C') {
                    setPinDigits(['', '', '', '']);
                    document.getElementById('inq-pin-0')?.focus();
                  } else if (k === '⌫') {
                    const idxToClear = pinDigits.map(d => Boolean(d)).lastIndexOf(true);
                    if (idxToClear >= 0) {
                      const newDigits = [...pinDigits];
                      newDigits[idxToClear] = '';
                      setPinDigits(newDigits);
                      document.getElementById(`inq-pin-${idxToClear}`)?.focus();
                    }
                  } else {
                    const firstEmptyIdx = pinDigits.findIndex(d => !d);
                    if (firstEmptyIdx !== -1) {
                      handleDigitChange(firstEmptyIdx, k);
                    }
                  }
                }}
                className="py-2.5 rounded-xl bg-brand-cream/40 hover:bg-brand-beige border border-brand-beige font-black text-base text-brand-green transition-all active:scale-95 shadow-xs cursor-pointer"
              >
                {k}
              </button>
            ))}
          </div>

          {/* Google Sign-in */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isSigningInGoogle}
              className="w-full py-2.5 px-4 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-4 h-4" />
              <span>{isSigningInGoogle ? 'מתחבר...' : 'כניסה באמצעות Google (daliat20@gmail.com)'}</span>
            </button>
          </div>

          <div className="pt-3 border-t border-brand-beige flex items-center justify-center">
            <Link 
              to="/" 
              className="text-xs font-bold text-gray-500 hover:text-brand-orange transition-colors flex items-center gap-1"
            >
              <ArrowRight className="w-3.5 h-3.5" />
              <span>חזרה לדף הראשי של בין לבין</span>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  // AUTHENTICATED INQUIRIES VIEW
  return (
    <div className="min-h-screen bg-brand-cream/60 font-sans selection:bg-brand-beige selection:text-brand-green relative overflow-hidden" dir="rtl">
      <ButterflyIcon size={250} className="absolute -top-10 -right-10 opacity-5 animate-drift -z-10" />
      <ButterflyIcon size={200} className="absolute bottom-10 -left-10 opacity-5 animate-float -z-10" />

      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-brand-beige shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-full shadow-xs border border-brand-beige/50 bg-white">
              <img 
                src="/logos/brand-main.webp" 
                alt="בין לבין לוגו" 
                className="w-full h-full object-contain rounded-full"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.src !== '/logos/brand-main.png') {
                    target.src = '/logos/brand-main.png';
                  }
                }}
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black text-brand-green leading-tight">פניות התעניינות מהאתר</h1>
                <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-green-300">
                  🔒 מאובטח
                </span>
              </div>
              <p className="text-xs font-bold text-brand-orange">בין לבין | מרחבים לנשים</p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setShowShareModal(true)}
              className="inline-flex items-center gap-1.5 bg-[#25D366]/15 hover:bg-[#25D366] text-brand-green hover:text-white border border-[#25D366]/40 px-3.5 py-2 rounded-full text-xs font-black transition-all cursor-pointer shadow-xs"
              title="שיתוף קישור ישיר לנייד של דלית ואלסי"
            >
              <Share2 className="w-3.5 h-3.5 text-brand-orange" />
              <span>קישור מהיר לנייד</span>
            </button>

            <button
              onClick={handleLockOut}
              className="inline-flex items-center gap-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-full text-xs font-bold transition-all border border-gray-200 cursor-pointer"
              title="נעילת מסך"
            >
              <LogOut className="w-3.5 h-3.5 text-brand-orange" />
              <span className="hidden sm:inline">נעילת מסך</span>
            </button>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-brand-green hover:text-brand-orange bg-brand-cream px-3 sm:px-4 py-2 rounded-full border border-brand-beige transition-all"
            >
              <span>לאתר הראשי</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        
        {/* Top Summary Banner */}
        <div className="bg-white p-5 sm:p-7 rounded-3xl shadow-sm border border-brand-beige mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
              <Users className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-brand-green">
                {inquiries.length} {inquiries.length === 1 ? 'פנייה התקבלה' : 'פניות התקבלו'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                נשים שהשאירו פרטים בטופס ההתעניינות בדף הראשי של בין לבין
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <button
              onClick={handleShareElsiWhatsApp}
              className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-4 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all shadow-xs cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>שליחה לאלסי בוואטסאפ</span>
            </button>

            <button
              onClick={handleCopyDirectLink}
              className="inline-flex items-center gap-2 bg-brand-cream hover:bg-brand-beige text-brand-green border border-brand-beige px-4 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer"
            >
              {copiedDirectLink ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-brand-orange" />}
              <span>{copiedDirectLink ? 'הקישור הועתק!' : 'העתקת קישור ישיר'}</span>
            </button>

            <div className="relative flex-1 md:w-64">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="חיפוש לפי שם, טלפון, תוכנית..."
                className="w-full pr-10 pl-4 py-2.5 rounded-full border border-brand-beige bg-brand-cream/30 text-sm focus:outline-none focus:border-brand-orange focus:bg-white transition-all text-right"
              />
              <Search className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Page Visits Analytics Card */}
        {pageStats.length > 0 && (
          <section className="bg-white p-5 sm:p-6 rounded-3xl shadow-sm border border-brand-beige mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center shrink-0">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-green leading-tight">
                    כניסות לאתר ולדפי הנחיתה
                  </h3>
                  <p className="text-[11px] sm:text-xs text-gray-500">
                    סופר כניסות מקישורי השיתוף הציבוריים בלבד • אינו סופר כניסות שלך מסביבת העבודה
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={toggleSelfExclude}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    isSelfExcluded
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-600 border-gray-200'
                  }`}
                  title="כניסות מסביבת העבודה, מחשבון הגוגל daliat20@gmail.com ומדפדפן זה מוחרגות אוטומטית מהמונה"
                >
                  <ShieldCheck className={`w-3.5 h-3.5 ${isSelfExcluded ? 'text-emerald-600' : 'text-gray-400'}`} />
                  <span>{isSelfExcluded ? 'מכשיר זה מוחרג מהספירה ✓' : 'ספירת בדיקות ממכשיר זה פעילה'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowVisitLogs((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                    showVisitLogs
                      ? 'bg-brand-green text-white border-brand-green'
                      : 'bg-brand-cream hover:bg-brand-beige text-brand-green border-brand-beige'
                  }`}
                >
                  <Clock className={`w-3.5 h-3.5 ${showVisitLogs ? 'text-amber-300' : 'text-brand-orange'}`} />
                  <span>יומן כניסות לפי שעה ({visitLogs.length})</span>
                  {showVisitLogs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() => setShowAllPageStats((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-brand-cream hover:bg-brand-beige text-brand-green border border-brand-beige transition-colors cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-brand-orange" />
                  <span>{showAllPageStats ? 'הצג רק דפים ראשיים' : `כל הדפים (${pageStats.length})`}</span>
                  {showAllPageStats ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Primary 3 Pages Highlight (Clickable to open hourly logs for each page) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {pageStats
                .filter((s) => s.meta.isPrimary)
                .map((stat) => {
                  const isActiveFilter = showVisitLogs && logPageFilter === stat.key;
                  return (
                    <button
                      key={stat.key}
                      type="button"
                      onClick={() => openVisitLogsForPage(stat.key)}
                      className={`text-right rounded-2xl border p-4 flex flex-col justify-between relative overflow-hidden transition-all cursor-pointer group ${
                        isActiveFilter
                          ? 'border-brand-orange bg-[#FFF9F4] ring-2 ring-brand-orange/25 shadow-md'
                          : 'border-brand-beige bg-brand-cream/35 hover:border-brand-orange/60 hover:bg-brand-cream/60'
                      }`}
                    >
                      <div
                        className="absolute top-0 right-0 left-0 h-1"
                        style={{ backgroundColor: stat.meta.accentColor }}
                      />
                      <div className="flex items-start justify-between gap-2 mb-2 pt-0.5 w-full">
                        <div>
                          <h4 className="font-black text-sm sm:text-base text-brand-green leading-snug group-hover:text-brand-orange transition-colors">
                            {stat.meta.title}
                          </h4>
                          <span className="text-[11px] text-gray-500 block">{stat.meta.subtitle}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-black px-2 py-0.5 rounded-full bg-white border border-brand-beige text-gray-600 shrink-0">
                          <Eye className="w-3 h-3 text-brand-orange" />
                          היום: {stat.todayVisits}
                        </span>
                      </div>

                      <div className="flex items-end justify-between gap-2 mt-2 pt-2 border-t border-brand-beige/70 w-full">
                        <div>
                          <span className="text-[11px] text-gray-500 block">סה״כ כניסות</span>
                          <span
                            className="text-2xl sm:text-3xl font-black leading-none"
                            style={{ color: stat.meta.accentColor }}
                          >
                            {stat.totalVisits.toLocaleString('he-IL')}
                          </span>
                        </div>
                        <div className="text-left">
                          <span className="text-[11px] text-gray-500 block">מבקרות ייחודיות</span>
                          <span className="text-sm font-black text-gray-800">
                            {stat.uniqueVisits.toLocaleString('he-IL')}
                          </span>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-brand-beige/50 flex items-center justify-between gap-2 w-full">
                        <span className="text-[10px] text-gray-400 font-mono truncate">
                          {stat.lastVisitAt
                            ? `ביקור אחרון: ${new Date(stat.lastVisitAt).toLocaleString('he-IL', {
                                timeZone: 'Asia/Jerusalem',
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}`
                            : 'טרם נרשמו כניסות מאז הפעלת המונה'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-black text-brand-orange shrink-0">
                          <Clock className="w-3 h-3" />
                          <span>לפי שעה</span>
                        </span>
                      </div>
                    </button>
                  );
                })}
            </div>

            {/* Hourly Visit Logs Panel */}
            {showVisitLogs && (
              <div ref={visitLogsRef} className="mt-4 pt-4 border-t border-brand-beige space-y-3 scroll-mt-24">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-orange" />
                    <h4 className="text-xs sm:text-sm font-black text-brand-green">
                      יומן שעות כניסה (שעון ישראל) • {visitLogs.length} רשומות
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { key: 'all', label: 'הכל' },
                        { key: 'home', label: 'אתר הבית' },
                        { key: 'midlife-workshop', label: 'אמצע החיים' },
                        { key: 'ahead-of-you', label: 'עוד לפנייך' },
                        { key: 'soul-training', label: 'אימון לנשמה' },
                        ...pageStats
                          .filter(
                            (s) =>
                              !s.meta.isPrimary &&
                              s.key !== 'soul-training' &&
                              s.totalVisits > 0
                          )
                          .map((s) => ({ key: s.key, label: s.meta.title })),
                      ] as { key: 'all' | TrackedPageKey; label: string }[]
                    ).map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        onClick={() => setLogPageFilter(f.key)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                          logPageFilter === f.key
                            ? 'bg-brand-orange text-white shadow-xs'
                            : 'bg-brand-cream text-gray-700 hover:bg-brand-beige'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {(() => {
                  const filteredLogs =
                    logPageFilter === 'all'
                      ? visitLogs
                      : visitLogs.filter((l) => l.pageKey === logPageFilter);

                  if (filteredLogs.length === 0) {
                    return (
                      <div className="text-center py-6 bg-brand-cream/30 rounded-2xl border border-dashed border-brand-beige text-xs text-gray-500">
                        עדיין לא נרשמו כניסות מהקישורים הציבוריים עבור בחירה זו.
                      </div>
                    );
                  }

                  // Group by hour bucket in Israel time so "לפי שעה" is immediately visible at a glance
                  const hourBucketsMap = new Map<
                    string,
                    { label: string; count: number; uniqueCount: number }
                  >();
                  filteredLogs.forEach((log) => {
                    const dt = new Date(log.visitedAt);
                    const datePart = dt.toLocaleDateString('he-IL', {
                      timeZone: 'Asia/Jerusalem',
                      day: 'numeric',
                      month: 'numeric',
                    });
                    const hourNum = Number(
                      new Intl.DateTimeFormat('en-GB', {
                        timeZone: 'Asia/Jerusalem',
                        hour: '2-digit',
                        hour12: false,
                      }).format(dt)
                    );
                    const hourStart = `${String(hourNum).padStart(2, '0')}:00`;
                    const bucketKey = `${datePart} ${hourStart}`;
                    const existing = hourBucketsMap.get(bucketKey);
                    if (existing) {
                      existing.count += 1;
                      if (log.isUnique) existing.uniqueCount += 1;
                    } else {
                      hourBucketsMap.set(bucketKey, {
                        label: `${datePart} • ${hourStart}–${String(hourNum).padStart(2, '0')}:59`,
                        count: 1,
                        uniqueCount: log.isUnique ? 1 : 0,
                      });
                    }
                  });
                  const hourBuckets = Array.from(hourBucketsMap.values()).slice(0, 12);

                  return (
                    <div className="space-y-3">
                      {/* Hourly summary strip */}
                      <div className="bg-brand-cream/40 rounded-2xl p-3 border border-brand-beige/80">
                        <div className="text-[11px] font-black text-brand-green mb-2">
                          סיכום לפי שעה ({filteredLogs.length} כניסות):
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {hourBuckets.map((b, idx) => (
                            <div
                              key={idx}
                              className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-brand-beige text-xs shadow-2xs"
                            >
                              <span className="font-mono font-bold text-gray-700" dir="ltr">
                                {b.label}
                              </span>
                              <span className="bg-brand-orange/15 text-brand-orange font-black px-2 py-0.5 rounded-full text-[11px]">
                                {b.count} {b.count === 1 ? 'כניסה' : 'כניסות'}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Exact timestamped entries list */}
                      <div className="max-h-96 overflow-y-auto divide-y divide-brand-beige/60 rounded-2xl border border-brand-beige bg-brand-cream/20">
                        {filteredLogs.map((log) => {
                          const meta = TRACKED_PAGES.find((p) => p.key === log.pageKey);
                          const dt = new Date(log.visitedAt);
                          const timeStr = dt.toLocaleTimeString('he-IL', {
                            timeZone: 'Asia/Jerusalem',
                            hour: '2-digit',
                            minute: '2-digit',
                          });
                          const dateStr = dt.toLocaleDateString('he-IL', {
                            timeZone: 'Asia/Jerusalem',
                            day: 'numeric',
                            month: 'numeric',
                          });

                          return (
                            <div
                              key={log.id}
                              className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs hover:bg-white/70 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="font-mono font-black text-brand-green bg-white px-2 py-0.5 rounded-lg border border-brand-beige shrink-0">
                                  {timeStr}
                                </span>
                                <span className="text-[11px] text-gray-400 font-mono shrink-0">{dateStr}</span>
                                <span
                                  className="font-black truncate px-2 py-0.5 rounded-full text-white text-[11px]"
                                  style={{ backgroundColor: meta?.accentColor || '#54634f' }}
                                >
                                  {meta?.title || log.pageKey}
                                </span>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 text-[11px]">
                                <span
                                  className={`px-2 py-0.5 rounded-full font-bold ${
                                    log.isUnique
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                      : 'bg-gray-100 text-gray-600'
                                  }`}
                                >
                                  {log.isUnique ? 'מבקרת חדשה' : 'ביקור חוזר'}
                                </span>
                                <span
                                  className="inline-flex items-center gap-1 text-gray-500"
                                  title={log.deviceType === 'mobile' ? 'נייד' : 'מחשב'}
                                >
                                  {log.deviceType === 'mobile' ? (
                                    <>
                                      <Smartphone className="w-3.5 h-3.5" />
                                      <span className="hidden sm:inline">נייד</span>
                                    </>
                                  ) : (
                                    <>
                                      <Monitor className="w-3.5 h-3.5" />
                                      <span className="hidden sm:inline">מחשב</span>
                                    </>
                                  )}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Secondary Pages Collapsible Grid (also clickable to view hourly logs) */}
            {showAllPageStats && (
              <div className="mt-4 pt-4 border-t border-brand-beige grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {pageStats
                  .filter((s) => !s.meta.isPrimary)
                  .map((stat) => (
                    <button
                      key={stat.key}
                      type="button"
                      onClick={() => openVisitLogsForPage(stat.key)}
                      className={`text-right rounded-xl border p-3 flex items-center justify-between gap-2 cursor-pointer transition-all ${
                        showVisitLogs && logPageFilter === stat.key
                          ? 'border-brand-orange bg-[#FFF9F4] ring-1 ring-brand-orange/30'
                          : 'border-brand-beige/80 bg-white hover:border-brand-orange/50'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-black text-xs text-brand-green truncate">{stat.meta.title}</div>
                        <div className="text-[10px] text-gray-400 truncate">{stat.meta.subtitle}</div>
                      </div>
                      <div className="text-left shrink-0">
                        <div className="text-base font-black text-brand-green leading-none">
                          {stat.totalVisits.toLocaleString('he-IL')}
                        </div>
                        <div className="text-[10px] text-gray-400 mt-0.5">
                          ייחודיות: {stat.uniqueVisits}
                        </div>
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </section>
        )}

        {/* Main Section Switcher: Inquiries vs Soul Training Questionnaire */}
        <div className="flex flex-wrap items-center gap-3 mb-6 pb-4 border-b border-brand-beige">
          <button
            type="button"
            onClick={() => setActiveSection('inquiries')}
            className={`px-5 py-2.5 rounded-2xl text-sm font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'inquiries'
                ? 'bg-brand-green text-white shadow-md'
                : 'bg-white text-gray-700 border border-brand-beige hover:bg-brand-cream'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>פניות התעניינות מהאתר ({inquiries.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveSection('soul')}
            className={`px-5 py-2.5 rounded-2xl text-sm font-black transition-all flex items-center gap-2 cursor-pointer ${
              activeSection === 'soul'
                ? 'bg-[#0E7490] text-white shadow-md ring-2 ring-cyan-200'
                : 'bg-white text-[#0E7490] border border-[#0E7490]/30 hover:bg-cyan-50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>נרשמות &quot;אימון לנשמה&quot; — שאלון מלא וייצוא ({soulRegistrations.length})</span>
          </button>
        </div>

        {activeSection === 'soul' ? (
          <SoulRegistrationsPanel registrations={soulRegistrations} />
        ) : (
          <>
        {/* Quick Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-brand-green text-white shadow-sm'
                : 'bg-white text-gray-700 border border-brand-beige hover:bg-brand-cream'
            }`}
          >
            כל הפניות ({inquiries.length})
          </button>
          
          <button
            onClick={() => setCategoryFilter('midlife')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all flex items-center gap-1.5 cursor-pointer ${
              categoryFilter === 'midlife'
                ? 'bg-[#C56B3E] text-white shadow-sm ring-2 ring-amber-300'
                : 'bg-white text-[#C56B3E] border border-[#C56B3E]/30 hover:bg-[#FFF4EB]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>מתעניינות בסדנת אמצע החיים ({midlifeCount})</span>
          </button>

          <button
            onClick={() => setCategoryFilter('general')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer ${
              categoryFilter === 'general'
                ? 'bg-brand-green text-white shadow-sm'
                : 'bg-white text-gray-700 border border-brand-beige hover:bg-brand-cream'
            }`}
          >
            פניות כלליות מהאתר ({inquiries.length - midlifeCount})
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-brand-beige">
            <div className="w-12 h-12 border-4 border-brand-orange border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-bold text-gray-600">טוען פניות...</p>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-brand-beige p-8">
            <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-4 text-brand-orange">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-brand-green mb-1">
              {searchTerm ? 'לא נמצאו פניות תואמות לחיפוש' : 'עדיין אין פניות חדשות בטופס ההתעניינות'}
            </h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
              כאשר מתעניינות ישאירו פרטים בטופס ההתעניינות באתר, הן יופיעו כאן מיד עם אפשרות לחיוג ושליחת וואטסאפ בלחיצה אחת.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-orange text-white px-5 py-2.5 rounded-full text-sm font-black transition-all"
            >
              <span>מעבר לאתר הראשי לבדיקת הטופס</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* List of Inquiries */}
            <div className="lg:col-span-7 space-y-3">
              {filteredInquiries.map((inq) => {
                const isSelected = selectedInquiry?.id === inq.id;
                const formattedDate = new Date(inq.submittedAt).toLocaleDateString('he-IL', {
                  day: 'numeric',
                  month: 'short',
                  hour: '2-digit',
                  minute: '2-digit'
                });

                return (
                  <motion.div
                    key={inq.id}
                    layout
                    onClick={() => setSelectedInquiry(inq)}
                    className={`bg-white p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer shadow-xs hover:shadow-md ${
                      isSelected
                        ? 'border-brand-orange ring-2 ring-brand-orange/20'
                        : 'border-brand-beige hover:border-brand-green/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h4 className="font-black text-base sm:text-lg text-brand-green">{inq.fullName}</h4>
                        <span className="text-[11px] text-gray-400 flex items-center gap-1 font-mono">
                          <Calendar className="w-3 h-3" />
                          <span>{formattedDate}</span>
                        </span>
                      </div>

                      {/* Quick Contact Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={`https://api.whatsapp.com/send?phone=972${inq.phone.replace(/\D/g, '').replace(/^0/, '')}&text=${encodeURIComponent(
                            `היי ${inq.fullName}, שמחנו מאוד שפנית והתעניינת בתוכניות של "בין לבין"! 🌸 איזה כיף, נשמח לתת לך את כל הפרטים.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                          title="שליחת וואטסאפ מהיר"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>

                        <a
                          href={`tel:${inq.phone}`}
                          className="w-9 h-9 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-colors shadow-xs"
                          title="חיוג טלפוני"
                        >
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-600 mb-3">
                      <span className="font-bold text-gray-800 font-mono">{inq.phone}</span>
                      {inq.email && <span className="text-gray-500 font-mono truncate max-w-[200px]">{inq.email}</span>}
                    </div>

                    {/* Programs Requested */}
                    {inq.programs && inq.programs.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {inq.programs.map((p, i) => (
                          <span
                            key={i}
                            className="bg-brand-orange/10 text-brand-orange border border-brand-orange/20 text-[11px] font-black px-2.5 py-0.5 rounded-full"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    )}

                    {inq.notes && (
                      <p className="text-xs text-gray-500 mt-2 bg-brand-cream/30 p-2 rounded-lg line-clamp-2">
                        "{inq.notes}"
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Inquiry Details Panel */}
            <div className="lg:col-span-5">
              {selectedInquiry ? (
                <div className="bg-white p-6 rounded-3xl border border-brand-beige shadow-sm sticky top-28 space-y-6">
                  <div className="flex items-start justify-between gap-3 border-b border-brand-beige pb-4">
                    <div>
                      <span className="text-[11px] font-bold text-brand-orange bg-brand-orange/10 px-2.5 py-0.5 rounded-full">
                        פרטי פנייה
                      </span>
                      <h3 className="text-xl font-black text-brand-green mt-1">{selectedInquiry.fullName}</h3>
                      <p className="text-xs text-gray-400 font-mono">
                        {new Date(selectedInquiry.submittedAt).toLocaleString('he-IL')}
                      </p>
                    </div>

                    <button
                      onClick={() => copyInquiryDetails(selectedInquiry)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-brand-green bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full transition-all cursor-pointer"
                      title="העתקת כל הפרטים"
                    >
                      {copiedId === selectedInquiry.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          <span className="text-green-700 font-bold">הועתק!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>העתקה</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Actions Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`https://api.whatsapp.com/send?phone=972${selectedInquiry.phone.replace(/\D/g, '').replace(/^0/, '')}&text=${encodeURIComponent(
                        `היי ${selectedInquiry.fullName}, שמחנו מאוד שפנית והתעניינת בתוכניות של "בין לבין"! 🌸 איזה כיף, נשמח לתת לך את כל הפרטים.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-black text-sm transition-all shadow-xs"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>שליחת וואטסאפ</span>
                    </a>

                    <a
                      href={`tel:${selectedInquiry.phone}`}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl font-black text-sm transition-all shadow-xs"
                    >
                      <Phone className="w-4 h-4" />
                      <span>חיוג טלפוני</span>
                    </a>
                  </div>

                  {/* Info details */}
                  <div className="space-y-4 text-sm">
                    <div className="bg-brand-cream/30 p-3.5 rounded-2xl border border-brand-beige/60">
                      <span className="text-xs text-gray-500 block mb-0.5">מספר טלפון</span>
                      <a href={`tel:${selectedInquiry.phone}`} className="font-mono font-bold text-base text-brand-green">
                        {selectedInquiry.phone}
                      </a>
                    </div>

                    {selectedInquiry.email && (
                      <div className="bg-brand-cream/30 p-3.5 rounded-2xl border border-brand-beige/60">
                        <span className="text-xs text-gray-500 block mb-0.5">כתובת אימייל</span>
                        <a href={`mailto:${selectedInquiry.email}`} className="font-mono text-sm text-brand-green hover:underline">
                          {selectedInquiry.email}
                        </a>
                      </div>
                    )}

                    {selectedInquiry.programs && selectedInquiry.programs.length > 0 && (
                      <div className="bg-brand-cream/30 p-3.5 rounded-2xl border border-brand-beige/60">
                        <span className="text-xs text-gray-500 block mb-2 font-bold">תוכניות שמעניינות אותה:</span>
                        <div className="flex flex-wrap gap-2">
                          {selectedInquiry.programs.map((p, i) => (
                            <span
                              key={i}
                              className="bg-brand-orange/15 text-brand-orange border border-brand-orange/30 text-xs font-black px-3 py-1 rounded-full"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedInquiry.notes && (
                      <div className="bg-brand-cream/30 p-3.5 rounded-2xl border border-brand-beige/60">
                        <span className="text-xs text-gray-500 block mb-1 font-bold">כמה מילים נוספות:</span>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedInquiry.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Delete button */}
                  <div className="pt-4 border-t border-brand-beige flex justify-end">
                    {deleteConfirmId === selectedInquiry.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-red-600 font-bold">בטוחה שברצונך למחוק?</span>
                        <button
                          onClick={() => handleDelete(selectedInquiry.id)}
                          disabled={deletingId === selectedInquiry.id}
                          className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
                        >
                          כן, מחקי
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="bg-gray-200 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg"
                        >
                          ביטול
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(selectedInquiry.id)}
                        className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>מחיקת פנייה זו</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white p-8 rounded-3xl border border-dashed border-brand-beige text-center text-gray-400 py-20">
                  <Users className="w-12 h-12 mx-auto mb-3 opacity-30 text-brand-green" />
                  <p className="font-bold text-sm text-gray-500">בחרי פנייה מהרשימה לצפייה בכל הפרטים ולפעולות מהירות</p>
                </div>
              )}
            </div>
          </div>
        )}
          </>
        )}

      </main>

      {/* Share / Mobile Shortcut Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4" dir="rtl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white p-6 sm:p-8 rounded-[2.5rem] max-w-lg w-full text-right space-y-6 shadow-2xl border-2 border-brand-orange/40 relative"
            >
              <button
                onClick={() => setShowShareModal(false)}
                className="absolute top-5 left-5 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/15 text-brand-orange flex items-center justify-center border border-brand-orange/20 shrink-0">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-brand-green">גישה מהירה מהנייד</h3>
                  <p className="text-xs sm:text-sm font-bold text-gray-500">קישור ישיר לדלית ולאלסי ללא צורך בהקלדת סיסמה</p>
                </div>
              </div>

              {/* Direct link box */}
              <div className="bg-brand-cream/50 p-4 rounded-2xl border border-brand-beige space-y-2">
                <span className="text-xs font-bold text-gray-500 block">הקישור הישיר שלך ושל אלסי:</span>
                <div className="bg-white p-3 rounded-xl border border-brand-beige font-mono text-xs text-gray-700 break-all select-all flex items-center justify-between gap-2">
                  <span>{getDirectLink()}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2.5">
                <button
                  onClick={handleShareElsiWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base transition-all shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>שליחת הקישור לאלסי בוואטסאפ</span>
                </button>

                <button
                  onClick={handleCopyDirectLink}
                  className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-orange text-white py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base transition-all shadow-md cursor-pointer"
                >
                  {copiedDirectLink ? <Check className="w-5 h-5 text-green-300" /> : <Copy className="w-5 h-5" />}
                  <span>{copiedDirectLink ? 'הקישור הישיר הועתק ללוח!' : 'העתקת הקישור הישיר'}</span>
                </button>
              </div>

              {/* Home screen tip */}
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-xs text-amber-900 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5 text-amber-800">
                  <Sparkles className="w-4 h-4 text-brand-orange" />
                  <span>טיפ: שמירה כצלמית (אפליקציה) במסך הבית</span>
                </div>
                <p className="leading-relaxed">
                  פתחי את הקישור בדפדפן הנייד (Safari ב-iPhone או Chrome ב-Android), לחצי על כפתור השיתוף/תפריט ובחרי <strong>"הוסף למסך הבית" (Add to Home Screen)</strong>. כך המסך ייפתח בלחיצה אחת כמו אפליקציה!
                </p>
              </div>

              <div className="text-center pt-1">
                <button
                  onClick={() => setShowShareModal(false)}
                  className="text-xs font-bold text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  סגירה
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InquiriesResponsesPage;
