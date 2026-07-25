import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, Phone, MessageSquare, RotateCcw, Home, Calendar } from 'lucide-react';
import { i18n } from '../../lib/chatbot/i18n';
import { isBookingIntent } from '../../lib/chatbot/intent';
import { Button } from '../SharedUI';
import { treatmentsData } from '../../data/treatments';
import logo from '../../assets/logo.png';

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path d="M12.004 0C5.378 0 0 5.375 0 12c0 2.112.551 4.164 1.597 5.973L.037 24l6.15-1.614c1.748.953 3.714 1.455 5.812 1.456 6.626 0 12.004-5.375 12.004-12 0-3.21-1.252-6.227-3.524-8.497C18.209 1.254 15.207 0 12.004 0zm.006 21.996c-1.792 0-3.55-.482-5.084-1.393l-.364-.216-3.782.992.997-3.69-.236-.377A9.914 9.914 0 0 1 2.008 12c0-5.508 4.485-9.992 9.998-9.992 2.67 0 5.176 1.04 7.062 2.927 1.887 1.888 2.925 4.394 2.925 7.065 0 5.51-4.485 9.996-9.992 9.996z" />
  </svg>
);

export default function ChatWidget({ isOpen, onClose, triggerButtonRef }) {
  // Session UI states
  const [isLanguageChosen, setIsLanguageChosen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Conversational booking flow state machine
  // Steps: idle | name | phone | treatment | date | confirm | submitting | done
  const [bookingStep, setBookingStep] = useState('idle');
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingTreatment, setBookingTreatment] = useState('');
  const [bookingDate, setBookingDate] = useState('');

  // Date state temporary holder
  const [tempDate, setTempDate] = useState('');

  const messagesEndRef = useRef(null);
  const widgetRef = useRef(null);
  const inputRef = useRef(null);

  const t = i18n[language];

  // Initialize messages on opening the widget
  useEffect(() => {
    if (isOpen && isLanguageChosen && messages.length === 0) {
      setMessages([
        {
          id: 'greeting',
          role: 'assistant',
          content: t.greeting,
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen, isLanguageChosen, messages.length, t.greeting]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading, bookingStep]);

  // Reset language choice if widget is closed (per requirements)
  useEffect(() => {
    if (!isOpen) {
      setIsLanguageChosen(false);
      setMessages([]);
      handleResetStates();
    }
  }, [isOpen]);

  // Escape key listener to close widget
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
        triggerButtonRef?.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, triggerButtonRef]);

  // Focus input when step changes
  useEffect(() => {
    if (isOpen && isLanguageChosen && bookingStep !== 'treatment' && bookingStep !== 'date' && bookingStep !== 'confirm') {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen, isLanguageChosen, bookingStep]);

  const handleResetStates = () => {
    setBookingStep('idle');
    setBookingName('');
    setBookingPhone('');
    setBookingTreatment('');
    setBookingDate('');
    setTempDate('');
    setInputVal('');
  };

  const handleStartOver = () => {
    handleResetStates();
    setMessages([
      {
        id: `greeting-${Date.now()}`,
        role: 'assistant',
        content: t.greeting,
        timestamp: new Date()
      }
    ]);
  };

  const handleLanguageChoice = (lang) => {
    setLanguage(lang);
    setIsLanguageChosen(true);
  };

  // Helper for tomorrows date for validation minimum
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Conversational Booking Flow States router
  const processBookingStep = async (userInput) => {
    const text = userInput.trim();
    
    // Check cancel trigger
    if (text.toLowerCase() === 'cancel' || text === 'रद्द करें' || text === 'रद्द') {
      handleCancelBooking();
      return;
    }

    if (bookingStep === 'name') {
      if (!text) {
        addAssistantMessage(t.invalidName);
        return;
      }
      setBookingName(text);
      addUserMessage(text);
      setBookingStep('phone');
      addAssistantMessage(t.askPhone);
    } 
    
    else if (bookingStep === 'phone') {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(text)) {
        addAssistantMessage(t.invalidPhone);
        return;
      }
      setBookingPhone(text);
      addUserMessage(text);
      setBookingStep('treatment');
      addAssistantMessage(t.askTreatment);
    }
  };

  const handleSelectTreatment = (slug, title) => {
    const displayName = language === 'hi' ? t.treatments[slug] || title : title;
    setBookingTreatment(displayName);
    addUserMessage(displayName);
    setBookingStep('date');
    addAssistantMessage(t.askDate);
  };

  const handleSelectDate = (dateVal) => {
    if (!dateVal) return;
    
    const selected = new Date(dateVal);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selected <= today) {
      addAssistantMessage(t.invalidDate);
      return;
    }

    setBookingDate(dateVal);
    addUserMessage(dateVal);
    setBookingStep('confirm');

    // Generate confirm summary
    const formattedSummary = t.confirmSummary
      .replace('{name}', bookingName)
      .replace('{phone}', bookingPhone)
      .replace('{treatment}', bookingTreatment)
      .replace('{date}', dateVal);

    addAssistantMessage(formattedSummary);
  };

  const handleConfirmBooking = async () => {
    setBookingStep('submitting');
    setIsLoading(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: bookingName,
          phone: bookingPhone,
          treatment: bookingTreatment,
          date: bookingDate,
          message: "Booked conversationally via Urovita Chatbot"
        })
      });

      if (response.status === 201 || response.ok) {
        setBookingStep('done');
        addAssistantMessage(t.bookingSuccess);
      } else {
        throw new Error("Failed booking appointment");
      }
    } catch (err) {
      console.error("Booking error:", err);
      setBookingStep('done');
      addAssistantMessage(t.bookingError, true); // show actions
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditBooking = () => {
    addUserMessage(t.edit);
    setBookingStep('name');
    addAssistantMessage(t.askName);
  };

  const handleCancelBooking = () => {
    addUserMessage(t.cancel);
    handleResetStates();
    addAssistantMessage(t.greeting);
  };

  const addAssistantMessage = (content, showContactActions = false) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content,
        showContactActions,
        timestamp: new Date()
      }
    ]);
  };

  const addUserMessage = (content) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        role: 'user',
        content,
        timestamp: new Date()
      }
    ]);
  };

  const handleSendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    // Handle Cancel globally during booking
    if (bookingStep !== 'idle' && (trimmed.toLowerCase() === 'cancel' || trimmed === 'रद्द करें' || trimmed === 'रद्द')) {
      handleCancelBooking();
      setInputVal('');
      return;
    }

    // Router for booking state active
    if (bookingStep !== 'idle') {
      setInputVal('');
      processBookingStep(trimmed);
      return;
    }

    // Normal Information Flow:
    addUserMessage(trimmed);
    setInputVal('');
    setIsLoading(true);

    // If intent classifier flags booking request, trigger conversational flow
    if (isBookingIntent(trimmed)) {
      setIsLoading(false);
      setBookingStep('name');
      addAssistantMessage(t.bookingStart);
      addAssistantMessage(t.askName);
      return;
    }

    try {
      const history = messages
        .filter((m) => m.id !== 'greeting' && !m.id.startsWith('greeting'))
        .map((m) => ({
          role: m.role,
          content: m.content
        }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: trimmed,
          language,
          history
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      addAssistantMessage(data.reply, data.showContactActions);
    } catch (err) {
      console.error('ChatWidget error fetching API:', err);
      const hospitalPhone = "+91 98765 43210";
      const fallbackText = language === 'hi'
        ? `मैं यह जानकारी Urovita की वेबसाइट के डेटा से नहीं दे पा रहा हूं। इसके लिए कृपया ${hospitalPhone} पर कॉल करें या हमें WhatsApp पर मैसेज करें, हमारी टीम आपकी सीधे मदद करेगी।`
        : `I'm not able to answer that from Urovita's website information. For anything beyond this, please call us at ${hospitalPhone} or message us on WhatsApp, and our team will help you directly.`;

      addAssistantMessage(fallbackText, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  const triggerBookingIntent = () => {
    setBookingStep('name');
    addAssistantMessage(t.bookingStart);
    addAssistantMessage(t.askName);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={widgetRef}
          role="dialog"
          aria-label={isLanguageChosen ? t.title : "Choose Language"}
          aria-modal="true"
          initial={{ opacity: 0, scale: 0.85, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 50 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28, mass: 0.8 }}
          className="fixed bottom-24 right-6 z-50 w-[360px] sm:w-[400px] h-[550px] max-h-[calc(100vh-8rem)] glass-panel rounded-2xl flex flex-col overflow-hidden shadow-2xl border border-brand-border"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-blue to-brand-blueDark p-4 flex items-center justify-between text-white shadow-sm shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                <MessageSquare className="w-4 h-4 text-brand-skyTint" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-extrabold text-sm tracking-tight">
                  {isLanguageChosen ? t.title : "Urovita Assistant"}
                </span>
                <span className="text-[10px] text-brand-skyTint/70 font-semibold">
                  {isLanguageChosen ? t.subtitle : "Online support"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Reset/Start Over Button */}
              {isLanguageChosen && (
                <button
                  onClick={handleStartOver}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                  aria-label={t.startOver}
                  title={t.startOver}
                  type="button"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                aria-label="Close chat panel"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Upfront Language Choice Screen */}
          {!isLanguageChosen ? (
            <div className="flex-grow flex flex-col items-center justify-center p-6 text-center bg-brand-skyTint/10">
              <div className="w-14 h-14 rounded-full bg-white border border-brand-border shadow-sm p-1 mb-4 flex items-center justify-center">
                <img src={logo} alt="Urovita Logo" className="w-full h-full object-contain" />
              </div>
              <h3 className="font-extrabold text-brand-navy text-sm tracking-tight mb-8 max-w-xs leading-relaxed">
                {i18n.en.langSelectPrompt}
              </h3>
              
              <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                <button
                  onClick={() => handleLanguageChoice('en')}
                  className="bg-white border-2 border-brand-border hover:border-brand-blue hover:text-brand-blue rounded-2xl p-4 flex flex-col items-center justify-center font-bold text-sm text-brand-navy shadow-sm transition-all cursor-pointer hover:shadow-md active:scale-95"
                >
                  <span className="text-lg mb-1">🇺🇸</span>
                  {i18n.en.englishOption}
                </button>
                <button
                  onClick={() => handleLanguageChoice('hi')}
                  className="bg-white border-2 border-brand-border hover:border-brand-blue hover:text-brand-blue rounded-2xl p-4 flex flex-col items-center justify-center font-bold text-sm text-brand-navy shadow-sm transition-all cursor-pointer hover:shadow-md active:scale-95"
                >
                  <span className="text-lg mb-1">🇮🇳</span>
                  {i18n.hi.hindiOption}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Messages Area */}
              <div className="flex-grow overflow-y-auto p-4 space-y-4 no-scrollbar bg-brand-skyTint/10 text-left">
                {messages.map((msg, msgIndex) => {
                  const isUser = msg.role === 'user';
                  const isLastMessage = msgIndex === messages.length - 1;

                  return (
                    <div key={msg.id} className="flex flex-col space-y-2">
                      <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                        <div className="max-w-[85%] flex flex-col gap-2">
                          {/* Message Bubble */}
                          <div
                            aria-live={!isUser ? 'polite' : 'off'}
                            className={`p-3 rounded-2xl text-xs sm:text-sm font-semibold leading-relaxed shadow-sm whitespace-pre-line ${
                              isUser
                                ? 'bg-brand-blue text-white rounded-tr-none'
                                : 'bg-white text-brand-navy border border-brand-border rounded-tl-none'
                            }`}
                          >
                            {msg.content}
                          </div>

                          {/* Fallback Contact Action Buttons */}
                          {!isUser && msg.showContactActions && (
                            <div className="flex gap-2 mt-1 w-full justify-start animate-fade-in">
                              <Button
                                variant="filled"
                                onClick={() => window.open('tel:+919876543210', '_self')}
                                className="py-2.5 px-4 text-xs font-bold bg-brand-blue text-white shadow-none hover:shadow-sm"
                              >
                                <Phone className="w-3.5 h-3.5" />
                                {t.callNow}
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => window.open('https://wa.me/919876543210', '_blank')}
                                className="py-2.5 px-4 text-xs font-bold border-brand-blue text-brand-blue"
                              >
                                <WhatsAppIcon className="w-3.5 h-3.5 fill-brand-blue" />
                                {t.whatsApp}
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Conversational Booking Flow Interfaces */}
                      {!isUser && isLastMessage && (
                        <>
                          {/* 1. Treatment Selector Chips */}
                          {bookingStep === 'treatment' && (
                            <div className="flex flex-col gap-1.5 mt-1 max-w-[85%] animate-fade-in">
                              {treatmentsData.map((treat) => (
                                <button
                                  key={treat.slug}
                                  type="button"
                                  onClick={() => handleSelectTreatment(treat.slug, treat.title)}
                                  className="text-xs text-left bg-white text-brand-navy hover:bg-brand-blue hover:text-white font-bold border border-brand-border px-3 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm active:scale-98"
                                >
                                  {language === 'hi' ? t.treatments[treat.slug] || treat.title : treat.title}
                                </button>
                              ))}
                              
                              {/* Cancel Chip */}
                              <button
                                type="button"
                                onClick={handleCancelBooking}
                                className="text-xs text-center border-2 border-dashed border-gray-300 text-gray-500 hover:text-red-500 py-2 rounded-xl transition-all cursor-pointer font-bold mt-1"
                              >
                                {t.cancel}
                              </button>
                            </div>
                          )}

                          {/* 2. Date Picker Bubble */}
                          {bookingStep === 'date' && (
                            <div className="bg-white border border-brand-border p-3 rounded-2xl rounded-tl-none shadow-sm flex flex-col gap-2.5 max-w-[85%] mt-1 animate-fade-in">
                              <div className="flex items-center gap-2 border border-brand-border rounded-xl px-2.5 py-2 bg-brand-skyTint/10">
                                <Calendar className="w-4 h-4 text-brand-blue" />
                                <input
                                  type="date"
                                  min={getMinDate()}
                                  value={tempDate}
                                  onChange={(e) => setTempDate(e.target.value)}
                                  className="w-full bg-transparent border-none text-xs font-semibold text-brand-navy focus:outline-none"
                                />
                              </div>
                              <div className="flex gap-2">
                                <Button
                                  variant="filled"
                                  disabled={!tempDate}
                                  onClick={() => handleSelectDate(tempDate)}
                                  className="py-1.5 px-3 text-xs font-bold flex-grow"
                                >
                                  {language === 'hi' ? 'जारी रखें' : 'Continue'}
                                </Button>
                                <Button
                                  variant="outline"
                                  onClick={handleCancelBooking}
                                  className="py-1.5 px-3 text-xs font-bold border-brand-blue text-brand-blue"
                                >
                                  {t.cancel}
                                </Button>
                              </div>
                            </div>
                          )}

                          {/* 3. Confirm Summary Buttons */}
                          {bookingStep === 'confirm' && (
                            <div className="flex gap-2.5 mt-1 animate-fade-in">
                              <Button
                                variant="filled"
                                onClick={handleConfirmBooking}
                                className="py-2.5 px-4 text-xs font-bold"
                              >
                                {t.confirm}
                              </Button>
                              <Button
                                variant="outline"
                                onClick={handleEditBooking}
                                className="py-2.5 px-4 text-xs font-bold border-brand-blue text-brand-blue"
                              >
                                {t.edit}
                              </Button>
                              <button
                                type="button"
                                onClick={handleCancelBooking}
                                className="text-xs text-gray-500 hover:text-red-500 font-bold px-3 transition-colors cursor-pointer"
                              >
                                {t.cancel}
                              </button>
                            </div>
                          )}
                        </>
                      )}

                      {/* Contextual Action Chips (Rendered under the last assistant message) */}
                      {!isUser && isLastMessage && !isLoading && bookingStep === 'idle' && (
                        <div className="flex flex-wrap gap-2 pt-1.5 justify-start max-w-[90%] animate-fade-in">
                          {/* Fallback extra menu action chip */}
                          {msg.showContactActions && (
                            <button
                              type="button"
                              onClick={handleStartOver}
                              className="text-[10px] bg-white hover:bg-brand-navy hover:text-white text-brand-navy font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm"
                            >
                              {t.backToMenu}
                            </button>
                          )}

                          {/* Standard chips */}
                          {!msg.showContactActions && msg.id !== 'greeting' && !msg.id.startsWith('greeting') && (
                            <>
                              <button
                                type="button"
                                onClick={handleStartOver}
                                className="text-[10px] bg-white hover:bg-brand-navy hover:text-white text-brand-navy font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                              >
                                {t.askAnother}
                              </button>
                              <button
                                type="button"
                                onClick={triggerBookingIntent}
                                className="text-[10px] bg-white hover:bg-brand-blue hover:text-white text-brand-blue font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                              >
                                {t.bookAppointment}
                              </button>
                              <button
                                type="button"
                                onClick={handleStartOver}
                                className="text-[10px] bg-brand-skyTint/30 text-brand-textBody font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm"
                              >
                                {t.backToMenu}
                              </button>
                            </>
                          )}
                        </div>
                      )}

                      {/* Post-Booking completed Chips */}
                      {!isUser && isLastMessage && bookingStep === 'done' && (
                        <div className="flex flex-wrap gap-2 pt-1.5 justify-start animate-fade-in">
                          <button
                            type="button"
                            onClick={triggerBookingIntent}
                            className="text-[10px] bg-white hover:bg-brand-blue hover:text-white text-brand-blue font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            {t.bookAnother}
                          </button>
                          <button
                            type="button"
                            onClick={handleStartOver}
                            className="text-[10px] bg-white hover:bg-brand-navy hover:text-white text-brand-navy font-bold border border-brand-border px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                          >
                            {t.backToMenu}
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-brand-border p-3 rounded-2xl rounded-tl-none flex items-center gap-1.5 shadow-sm">
                      <span className="w-2 h-2 rounded-full bg-brand-blue/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-brand-blue/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-brand-blue/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}

                {/* Suggested Question Chips (Only shown on greeting menu page) */}
                {messages.length === 1 && !isLoading && bookingStep === 'idle' && (
                  <div className="flex flex-col gap-2 pt-2 animate-fade-in">
                    <div className="flex flex-wrap gap-2">
                      {t.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSendMessage(suggestion)}
                          className="text-xs bg-white text-brand-blue hover:bg-brand-blue hover:text-white font-bold border border-brand-border px-3 py-2.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                        >
                          {suggestion}
                        </button>
                      ))}
                      {/* Booking Chip */}
                      <button
                        type="button"
                        onClick={triggerBookingIntent}
                        className="text-xs bg-brand-blue text-white hover:bg-brand-blueDark font-bold border border-brand-border px-4 py-2.5 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                      >
                        {t.bookAppointment}
                      </button>
                    </div>

                    {/* Change Language link (only on greeting/home menu) */}
                    <div className="pt-2 text-left">
                      <button
                        type="button"
                        onClick={() => setIsLanguageChosen(false)}
                        className="text-[10px] text-brand-blue hover:underline font-bold transition-all cursor-pointer"
                      >
                        {t.changeLanguage}
                      </button>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Row */}
              <form
                onSubmit={handleFormSubmit}
                className="p-3 border-t border-brand-border bg-white flex items-center gap-2 shrink-0"
              >
                {/* During treatment/date/confirm/submitting steps, text input is disabled */}
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder={
                    bookingStep !== 'idle'
                      ? (language === 'hi' ? "विवरण टाइप करें या cancel लिखें..." : "Type detail or cancel...")
                      : t.placeholder
                  }
                  disabled={isLoading || bookingStep === 'treatment' || bookingStep === 'date' || bookingStep === 'confirm' || bookingStep === 'submitting'}
                  className="flex-grow bg-brand-skyTint/25 border border-brand-border focus:border-brand-blue rounded-full py-2.5 px-4 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-4 focus:ring-brand-blue/15 text-brand-navy placeholder-brand-textBody/40 disabled:opacity-50"
                />
                
                {/* Show Cancel chip inline in input row if user is in booking flow */}
                {bookingStep !== 'idle' && (
                  <button
                    type="button"
                    onClick={handleCancelBooking}
                    className="text-xs font-bold text-gray-400 hover:text-red-500 px-1 shrink-0 transition-colors cursor-pointer"
                  >
                    {language === 'hi' ? 'रद्द' : 'Cancel'}
                  </button>
                )}

                <button
                  type="submit"
                  disabled={isLoading || !inputVal.trim() || bookingStep === 'treatment' || bookingStep === 'date' || bookingStep === 'confirm' || bookingStep === 'submitting'}
                  className="w-10 h-10 rounded-full bg-brand-blue hover:bg-brand-blueDark disabled:bg-brand-blue/30 text-white flex items-center justify-center shadow-md active:scale-95 transition-all cursor-pointer shrink-0"
                  aria-label="Send message"
                >
                  <Send className="w-4.5 h-4.5" />
                </button>
              </form>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
