import React, { useRef, useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

export const GALLERY_PHOTO_URLS: string[] = [
  'https://i.postimg.cc/L6HXW70S/IS-0800.jpg',
  'https://i.postimg.cc/yYmV7Ttm/IS-0576.jpg',
  'https://i.postimg.cc/2yCzPbG1/IS-0777.jpg',
  'https://i.postimg.cc/sDDjmWvx/c4957b4d-b80f-4f63-b14c-195536a30300.jpg',
  'https://i.postimg.cc/JhJM0cdx/15.jpg',
  'https://i.postimg.cc/7hPkBvPR/4acbfe3e-1a38-4398-ba25-d7ddbfb36579.jpg',
  'https://i.postimg.cc/kX4CKdpK/IMG-3644.avif',
  'https://i.postimg.cc/jjzYtqL8/IS-0475.jpg',
  'https://i.postimg.cc/28Vp3718/IS-0348.jpg',
  'https://i.postimg.cc/C52Qb9R0/IS-0554.jpg',
  'https://i.postimg.cc/MpVFjPq8/IS-1230.jpg',
  'https://i.postimg.cc/rmnnL7C4/IS-1097.jpg',
  'https://i.postimg.cc/fT0H6239/IS-1115.jpg',
];

interface BrandGallerySliderProps {
  badge?: string;
  title?: string;
  variant?: 'default' | 'editorial';
}

const EDITORIAL_FRAME_STYLES = [
  'h-52 sm:h-80 md:h-[22rem] rounded-t-[110px] sm:rounded-t-[130px] rounded-b-3xl border-4 border-[#9E2B25]/75',
  'h-48 sm:h-72 md:h-[19rem] rounded-[1.75rem] sm:rounded-[2rem] border-4 border-[#9E2B25]/60',
  'h-56 sm:h-[21rem] md:h-[23rem] rounded-t-[120px] sm:rounded-t-[140px] rounded-b-3xl border-4 border-[#2D5043]/65',
  'h-[12.5rem] sm:h-[19rem] md:h-[20rem] rounded-[1.75rem] sm:rounded-[2rem] border-4 border-[#B23A5F]/65',
];

export const BrandGallerySlider: React.FC<BrandGallerySliderProps> = ({
  badge,
  title,
  variant = 'default',
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const isEditorial = variant === 'editorial';

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return;
    const el = scrollContainerRef.current;
    const scrollAmount = 450;
    // In RTL, moving forward in the list scrolls towards negative or left
    const delta = direction === 'left' ? -scrollAmount : scrollAmount;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  // Mouse drag-to-scroll support
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeftState(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollContainerRef.current.scrollLeft = scrollLeftState - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxImg(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const innerContent = (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {(badge || title) && (
          <div className="text-center mb-6 space-y-2">
            {badge && (
              <div className="inline-block px-4 py-1.5 bg-[#0E7490]/10 text-[#0E7490] rounded-full text-xs sm:text-sm font-black border border-[#0E7490]/25 shadow-2xs">
                {badge}
              </div>
            )}
            {title && (
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
                {title}
              </h3>
            )}
            <div className="w-12 h-1 bg-[#0E7490] mx-auto rounded-full mt-2 opacity-80"></div>
          </div>
        )}

        {/* Frame / Window container for the single continuous scrollable gallery */}
        <div
          className={
            isEditorial
              ? 'relative bg-[#FFFDF8]/90 backdrop-blur-xs rounded-[1.75rem] sm:rounded-[2rem] border-2 border-[#9E2B25]/35 p-3 sm:p-6 shadow-[0_14px_40px_rgba(158,43,37,0.10)]'
              : 'relative bg-white/70 backdrop-blur-xs rounded-3xl border-2 border-brand-orange/25 p-3 sm:p-5 shadow-[0_10px_30px_rgba(203,119,69,0.08)]'
          }
        >
          {/* Side navigation arrows embedded on the frame */}
          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label="גלול ימינה"
            className={
              isEditorial
                ? 'absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#FAF3E8] hover:bg-[#C56B3E] text-[#1F3A2F] hover:text-white shadow-lg border-2 border-[#9E2B25]/45 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer'
                : 'absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-brand-orange text-gray-800 hover:text-white shadow-lg border border-brand-orange/30 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer backdrop-blur-xs'
            }
          >
            <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7" />
          </button>

          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label="גלול שמאלה"
            className={
              isEditorial
                ? 'absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#FAF3E8] hover:bg-[#C56B3E] text-[#1F3A2F] hover:text-white shadow-lg border-2 border-[#9E2B25]/45 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer'
                : 'absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/95 hover:bg-brand-orange text-gray-800 hover:text-white shadow-lg border border-brand-orange/30 flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer backdrop-blur-xs'
            }
          >
            <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7" />
          </button>

          {/* Continuous Filmstrip / Horizontal scroll track inside one single screen/frame */}
          <div
            ref={scrollContainerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className={`flex ${isEditorial ? 'items-end gap-3.5 sm:gap-5 py-2.5 sm:py-3 px-10 sm:px-14' : 'items-center gap-3 sm:gap-4 py-2 px-6 sm:px-12'} overflow-x-auto scroll-smooth select-none cursor-grab active:cursor-grabbing no-scrollbar ${
              isDragging ? 'scroll-auto' : ''
            }`}
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {GALLERY_PHOTO_URLS.map((url, index) => (
              <div
                key={index}
                onClick={() => setLightboxImg(url)}
                className={
                  isEditorial
                    ? `flex-none overflow-hidden bg-[#F3E7D6] shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.03] cursor-pointer ${EDITORIAL_FRAME_STYLES[index % EDITORIAL_FRAME_STYLES.length]}`
                    : 'flex-none h-64 sm:h-80 md:h-96 rounded-2xl overflow-hidden bg-gray-100 shadow-xs hover:shadow-xl transition-all duration-300 hover:scale-[1.02] cursor-pointer border border-black/5'
                }
              >
                <img
                  src={url}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-cover block pointer-events-none transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Gentle subtle scroll hint at the bottom */}
          <div
            className={
              isEditorial
                ? 'text-center pt-3 pb-1 text-sm text-[#4A5A4E] font-bold select-none'
                : 'text-center pt-3 pb-1 text-xs text-gray-500 font-medium select-none'
            }
          >
            גלילה לצדדים &bull; לחצי על תמונה להגדלה
          </div>
        </div>
      </div>

      {/* Lightbox when clicked to view clean image in full size */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            className="absolute top-5 right-5 z-60 w-11 h-11 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="סגור תמונה"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={lightboxImg}
            alt=""
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[88vh] object-contain rounded-2xl shadow-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );

  if (isEditorial) {
    return (
      <div className="pt-6 pb-12 sm:pt-8 sm:pb-16 relative overflow-hidden" dir="rtl">
        {innerContent}
      </div>
    );
  }

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 bg-[#fbf8f4] border-b border-brand-beige/80 relative overflow-hidden scroll-mt-20"
      dir="rtl"
    >
      {innerContent}
    </section>
  );
};
