import React, { forwardRef, useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';

const getBrowserLocale = () => {
  if (typeof navigator !== 'undefined') {
    const lang = navigator.language || (navigator.languages && navigator.languages[0]) || '';
    if (lang.toLowerCase().startsWith('hi')) {
      return 'hi';
    }
  }
  return 'en';
};

const ChatBubbleButton = forwardRef(({ onClick, isOpen, hasOpened, onOpen }, ref) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isAnimatingPulse, setIsAnimatingPulse] = useState(false);
  const [showLabel, setShowLabel] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Guessed language for the help pill on first load
  const browserLang = getBrowserLocale();
  const labelText = browserLang === 'hi' ? 'मदद चाहिए?' : 'Need help?';

  useEffect(() => {
    // Detect prefers-reduced-motion
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
    }
    
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted || hasOpened || prefersReducedMotion) return;

    // Sequence:
    // 1. Scales in (0s to 0.6s)
    // 2. Idle for 1.5s
    // 3. Play one-time attention pulse (at 2.1s)
    const pulseTimer = setTimeout(() => {
      setIsAnimatingPulse(true);
    }, 1500);

    const pulseEndTimer = setTimeout(() => {
      setIsAnimatingPulse(false);
      // 4. Slide out help label pill
      setShowLabel(true);
    }, 2700);

    // 5. Dismiss label pill after 4 seconds
    const labelDismissTimer = setTimeout(() => {
      setShowLabel(false);
    }, 6700);

    return () => {
      clearTimeout(pulseTimer);
      clearTimeout(pulseEndTimer);
      clearTimeout(labelDismissTimer);
    };
  }, [isMounted, hasOpened, prefersReducedMotion]);

  const handleButtonClick = () => {
    setShowLabel(false);
    onClick();
    if (!isOpen) {
      onOpen(); // Set hasOpened to true in parent
    }
  };

  const getButtonClass = () => {
    const base = "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-cta text-white flex items-center justify-center shadow-lifted hover:scale-105 active:scale-95 hover:shadow-2xl transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue cursor-pointer";
    if (prefersReducedMotion) return base;
    
    let animClass = "";
    if (isAnimatingPulse) {
      animClass = " animate-attention-pulse";
    } else if (isMounted) {
      animClass = " animate-bubble-entrance";
    }
    return `${base}${animClass}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 pointer-events-none">
      {/* Help text label pill */}
      {showLabel && !isOpen && !hasOpened && (
        <div
          className={`bg-brand-navy text-white text-xs font-bold px-4 py-2.5 rounded-full shadow-lg border border-white/10 pointer-events-auto select-none transition-all duration-500 whitespace-nowrap mb-1 mr-14 ${
            prefersReducedMotion ? '' : 'animate-slide-in-label'
          }`}
        >
          {labelText}
        </div>
      )}

      {/* Button Trigger */}
      <button
        ref={ref}
        onClick={handleButtonClick}
        className={getButtonClass()}
        aria-label={isOpen ? "Close Chat Assistant" : "Open Chat Assistant"}
        aria-expanded={isOpen}
        type="button"
        style={{ pointerEvents: 'auto' }}
      >
        {/* Unread/Notification dot (teal) */}
        {!hasOpened && !isOpen && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#12C7B6] border-2 border-white z-20 shadow-sm" />
        )}

        {/* Floating pulse glow rings during pulse animation */}
        {isAnimatingPulse && !prefersReducedMotion && (
          <span className="absolute inset-0 rounded-full bg-[#1D5FD6] opacity-35 animate-ping pointer-events-none scale-110" />
        )}

        {/* Rotate and Cross-fade Icon transitions */}
        <div className="relative w-6 h-6 flex items-center justify-center">
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 transform ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? 'rotate-90 opacity-0 scale-50'
                : 'rotate-0 opacity-100 scale-100'
            }`}
          >
            <MessageSquare className="w-6 h-6 fill-white/10" />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 transform ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen
                ? 'rotate-0 opacity-100 scale-100'
                : '-rotate-90 opacity-0 scale-50'
            }`}
          >
            <X className="w-6 h-6" />
          </div>
        </div>
      </button>
    </div>
  );
});

export default ChatBubbleButton;
