import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
} from 'lucide-react';
import {
  IMAGES,
  businessConfig,
  getWhatsAppUrl,
  hasValidWhatsApp,
  trackWhatsAppClick,
} from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppButton';

export interface PlannerPrefill {
  eventType?: string;
  style?: string;
  requirements?: string;
  nonce: number;
}

interface DecorationPlannerProps {
  prefill?: PlannerPrefill;
}

const STYLE_OPTIONS = [
  {
    id: 'Royal Elegance',
    en: 'Royal Elegance',
    ur: 'شاہانہ وقار',
    image: IMAGES.weddingStage,
  },
  {
    id: 'Floral Romance',
    en: 'Floral Romance',
    ur: 'پھولوں کی نزاکت',
    image: IMAGES.floralReception,
  },
  {
    id: 'Traditional Pakistani',
    en: 'Traditional Pakistani',
    ur: 'روایتی پاکستانی انداز',
    image: IMAGES.mehndiStage,
  },
  {
    id: 'Modern Minimal',
    en: 'Modern Minimal',
    ur: 'جدید اور سادہ وقار',
    image: IMAGES.nikkahEntrance,
  },
  {
    id: 'Customized Theme',
    en: 'Customized Theme',
    ur: 'کسٹمائزڈ تھیم',
    image: IMAGES.venueAfter,
  },
];

function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DecorationPlanner: React.FC<DecorationPlannerProps> = ({ prefill }) => {
  const { t, language, isRTL } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [styleChoice, setStyleChoice] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [cityVenue, setCityVenue] = useState('');
  const [requirements, setRequirements] = useState('');
  const [inspirationUrl, setInspirationUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const today = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }, []);

  const [calendarMonth, setCalendarMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  useEffect(() => {
    if (!prefill || prefill.nonce === 0) return;
    if (prefill.eventType) setEventType(prefill.eventType);
    if (prefill.style) setStyleChoice(prefill.style);
    if (prefill.requirements) {
      setRequirements((prev) =>
        prev.trim() ? prev : prefill.requirements || ''
      );
    }
    setErrorMsg('');
  }, [prefill]);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ date: Date | null; iso: string }> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ date: null, iso: `empty-${i}` });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      cells.push({ date, iso: formatDateISO(date) });
    }
    return cells;
  }, [calendarMonth]);

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1 && !eventType) {
      setErrorMsg(t.planner.validation.selectEventType);
      return false;
    }
    if (step === 2 && !eventDate) {
      setErrorMsg(t.planner.validation.selectDate);
      return false;
    }
    if (step === 3 && !guestCount) {
      setErrorMsg(t.planner.validation.selectGuests);
      return false;
    }
    if (step === 4 && !styleChoice) {
      setErrorMsg(t.planner.validation.selectStyle);
      return false;
    }
    if (step === 5) {
      if (!fullName.trim()) {
        setErrorMsg(t.planner.validation.enterName);
        return false;
      }
      if (phone.replace(/\D/g, '').length < 7) {
        setErrorMsg(t.planner.validation.enterPhone);
        return false;
      }
      if (!cityVenue.trim()) {
        setErrorMsg(t.planner.validation.enterCity);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const formattedMessage = useMemo(() => {
    const lines = [
      `Assalam-o-Alaikum ${businessConfig.businessName},`,
      `I would like to request a decoration quotation with the following celebration details:`,
      ``,
      `• Event Type: ${eventType || 'Not specified'}`,
      `• Event Date: ${eventDate || 'Not specified'}`,
      `• Estimated Guests: ${guestCount || 'Not specified'}`,
      `• Decoration Style: ${styleChoice || 'Not specified'}`,
      `• Name: ${fullName.trim() || 'Not provided'}`,
      `• Contact Number: ${phone.trim() || 'Not provided'}`,
      `• City / Venue: ${cityVenue.trim() || 'Not provided'}`,
    ];
    if (requirements.trim()) {
      lines.push(`• Decoration Requirements: ${requirements.trim()}`);
    }
    if (inspirationUrl.trim()) {
      lines.push(`• Inspiration / Reference Link: ${inspirationUrl.trim()}`);
    }
    lines.push('', 'Looking forward to discussing our event styling.');
    return lines.join('\n');
  }, [
    eventType,
    eventDate,
    guestCount,
    styleChoice,
    fullName,
    phone,
    cityVenue,
    requirements,
    inspirationUrl,
  ]);

  const handleDownloadICS = () => {
    const selected = eventDate ? new Date(`${eventDate}T18:00:00`) : new Date();
    const end = new Date(selected.getTime() + 4 * 60 * 60 * 1000);
    const toICSDate = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    const summary = `${businessConfig.businessName} — ${eventType || 'Event'} Decoration`;
    const description = [
      `Event Type: ${eventType || 'TBD'}`,
      `Decoration Style: ${styleChoice || 'TBD'}`,
      `Estimated Guests: ${guestCount || 'TBD'}`,
      cityVenue ? `Location: ${cityVenue}` : '',
      requirements ? `Notes: ${requirements.replace(/\n/g, ' ')}` : '',
    ]
      .filter(Boolean)
      .join('\\n');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//RS Events//Decoration Inquiry Planner//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      `UID:rs-events-${Date.now()}@rsevents`,
      `DTSTAMP:${toICSDate(new Date())}`,
      `DTSTART:${toICSDate(selected)}`,
      `DTEND:${toICSDate(end)}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      cityVenue ? `LOCATION:${cityVenue}` : '',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .filter(Boolean)
      .join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rs-events-${eventDate || 'celebration'}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopySummary = async () => {
    if (!validateCurrentStep()) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateCurrentStep()) {
      e.preventDefault();
      return;
    }
    trackWhatsAppClick('decoration_planner_submit', eventType || 'planner');
  };

  const whatsappEnabled = hasValidWhatsApp(businessConfig);
  const whatsappHref = whatsappEnabled
    ? getWhatsAppUrl(formattedMessage, businessConfig)
    : null;

  const stepLabels = [
    t.planner.steps.eventType,
    t.planner.steps.eventDate,
    t.planner.steps.guestCount,
    t.planner.steps.style,
    t.planner.steps.details,
  ];

  const progressPercent = (step / 5) * 100;

  return (
    <section
      id="planner"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.planner.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.planner.subtitle}
          </p>
        </div>

        {/* Inline 5-Step Planner Container */}
        <div className="bg-white border border-[#E5E2DA] p-6 sm:p-10 lg:p-12">
          {/* Progress Header & Animated Bar */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span
                className={`text-[#B8963E] font-mono tabular-nums ${
                  isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.2em]'
                }`}
              >
                {t.planner.stepOf} {step} / 5
              </span>

              <div className="hidden sm:flex items-center gap-4">
                {stepLabels.map((label, idx) => {
                  const stepNum = idx + 1;
                  const isCurrent = stepNum === step;
                  const isCompleted = stepNum < step;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => {
                        if (stepNum <= step) {
                          setErrorMsg('');
                          setStep(stepNum);
                        }
                      }}
                      disabled={stepNum > step}
                      className={`text-xs transition-colors flex items-center gap-1.5 ${
                        isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                      } ${
                        isCurrent
                          ? 'text-[#0A0A0A] font-semibold'
                          : isCompleted
                          ? 'text-[#B8963E] cursor-pointer'
                          : 'text-[#6B6B6B]/50 cursor-not-allowed'
                      }`}
                    >
                      <span className="font-mono tabular-nums">0{stepNum}.</span>
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="w-full h-[2px] bg-[#E5E2DA] overflow-hidden">
              <motion.div
                className="h-full bg-[#B8963E]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>

          <h3
            className={`text-[#0A0A0A] mb-7 ${
              isRTL
                ? 'font-urdu text-2xl sm:text-3xl'
                : 'font-editorial text-2xl sm:text-3xl font-normal'
            }`}
          >
            {t.planner.stepTitles[step - 1]}
          </h3>

          {/* Step Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={prefersReducedMotion ? false : { opacity: 0, x: isRTL ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, x: isRTL ? 10 : -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* STEP 1: EVENT TYPE */}
              {step === 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
                  {t.planner.eventTypes.map((opt) => {
                    const selected = eventType === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setEventType(opt.value);
                          setErrorMsg('');
                        }}
                        aria-pressed={selected}
                        className={`p-4 border text-start transition-colors cursor-pointer focus-ring-gold flex items-center justify-between gap-2 ${
                          selected
                            ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A]'
                            : 'border-[#E5E2DA] bg-white text-[#0A0A0A] hover:border-[#B8963E]/60'
                        }`}
                      >
                        <span className={isRTL ? 'font-urdu text-base' : 'text-sm font-medium'}>
                          {opt.label}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 2: WORKING CALENDAR PICKER */}
              {step === 2 && (
                <div className="max-w-lg mx-auto">
                  <div className="border border-[#E5E2DA] bg-[#FAF8F3] p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-5">
                      <button
                        type="button"
                        onClick={() =>
                          setCalendarMonth(
                            (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                          )
                        }
                        aria-label="Previous month"
                        className="w-9 h-9 border border-[#E5E2DA] bg-white flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
                      >
                        <ChevronLeft className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                      </button>

                      <span
                        className={`text-[#0A0A0A] font-medium ${
                          isRTL ? 'font-urdu text-lg' : 'font-editorial text-xl'
                        }`}
                      >
                        {t.planner.calendar.months[calendarMonth.getMonth()]}{' '}
                        <span className="font-mono tabular-nums">
                          {calendarMonth.getFullYear()}
                        </span>
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          setCalendarMonth(
                            (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                          )
                        }
                        aria-label="Next month"
                        className="w-9 h-9 border border-[#E5E2DA] bg-white flex items-center justify-center hover:border-[#B8963E] transition-colors cursor-pointer"
                      >
                        <ChevronRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                      </button>
                    </div>

                    {/* Weekday headers */}
                    <div className="grid grid-cols-7 gap-1 mb-2 text-center">
                      {t.planner.calendar.weekdays.map((day) => (
                        <div
                          key={day}
                          className={`py-1 text-[#6B6B6B] ${
                            isRTL ? 'font-urdu text-xs' : 'text-[11px] uppercase tracking-wider'
                          }`}
                        >
                          {day}
                        </div>
                      ))}
                    </div>

                    {/* Calendar day grid */}
                    <div className="grid grid-cols-7 gap-1">
                      {calendarDays.map((cell) => {
                        if (!cell.date) {
                          return <div key={cell.iso} className="h-10" />;
                        }
                        const isPast = cell.date < today;
                        const isSelected = eventDate === cell.iso;
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            disabled={isPast}
                            onClick={() => {
                              setEventDate(cell.iso);
                              setErrorMsg('');
                            }}
                            aria-pressed={isSelected}
                            className={`h-10 text-sm font-mono tabular-nums transition-colors flex items-center justify-center focus-ring-gold ${
                              isSelected
                                ? 'bg-[#0A0A0A] text-[#FAF8F3] font-semibold border border-[#B8963E]'
                                : isPast
                                ? 'text-[#6B6B6B]/35 cursor-not-allowed'
                                : 'bg-white text-[#0A0A0A] border border-transparent hover:border-[#B8963E] cursor-pointer'
                            }`}
                          >
                            {cell.date.getDate()}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm text-[#0A0A0A]">
                        <CalendarIcon className="w-4 h-4 text-[#B8963E]" />
                        <span className={isRTL ? 'font-urdu text-sm' : 'text-xs text-[#6B6B6B]'}>
                          {t.planner.calendar.selectedLabel}:
                        </span>
                        <span className="font-mono tabular-nums font-medium">
                          {eventDate || '—'}
                        </span>
                      </div>

                      {eventDate && (
                        <button
                          type="button"
                          onClick={() => setEventDate('')}
                          className={`text-xs text-[#6B6B6B] hover:text-[#0A0A0A] underline cursor-pointer ${
                            isRTL ? 'font-urdu' : ''
                          }`}
                        >
                          {t.planner.calendar.clear}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: GUEST COUNT */}
              {step === 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5">
                  {t.planner.guestCounts.map((opt) => {
                    const selected = guestCount === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setGuestCount(opt.value);
                          setErrorMsg('');
                        }}
                        aria-pressed={selected}
                        className={`p-5 border text-start transition-colors cursor-pointer focus-ring-gold flex items-center justify-between gap-2 ${
                          selected
                            ? 'border-[#B8963E] bg-[#FAF8F3] text-[#0A0A0A]'
                            : 'border-[#E5E2DA] bg-white text-[#0A0A0A] hover:border-[#B8963E]/60'
                        }`}
                      >
                        <span
                          className={`tabular-nums ${
                            isRTL ? 'font-urdu text-base' : 'text-sm font-medium'
                          }`}
                        >
                          {opt.label}
                        </span>
                        {selected && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 4: VISUAL DECORATION STYLE */}
              {step === 4 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {STYLE_OPTIONS.map((styleOpt) => {
                    const selected = styleChoice === styleOpt.id;
                    return (
                      <button
                        key={styleOpt.id}
                        type="button"
                        onClick={() => {
                          setStyleChoice(styleOpt.id);
                          setErrorMsg('');
                        }}
                        aria-pressed={selected}
                        className={`group text-start border transition-colors cursor-pointer flex flex-col overflow-hidden focus-ring-gold ${
                          selected
                            ? 'border-[#B8963E] bg-[#FAF8F3]'
                            : 'border-[#E5E2DA] bg-white hover:border-[#B8963E]/60'
                        }`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-[#F6F4EF]">
                          <ResilientImage
                            src={styleOpt.image}
                            alt={language === 'ur' ? styleOpt.ur : styleOpt.en}
                            fallbackTitle={styleOpt.en}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 flex items-center justify-between gap-2">
                          <span
                            className={`text-[#0A0A0A] ${
                              isRTL ? 'font-urdu text-base' : 'font-editorial text-base font-medium'
                            }`}
                          >
                            {language === 'ur' ? styleOpt.ur : styleOpt.en}
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#B8963E] shrink-0" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* STEP 5: CONTACT DETAILS & SUBMISSION */}
              {step === 5 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="planner-fullname"
                          className={`block mb-1.5 text-[#0A0A0A] ${
                            isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                          }`}
                        >
                          {t.planner.fields.fullName} *
                        </label>
                        <input
                          id="planner-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.planner.fields.fullNamePlaceholder}
                          className="w-full px-4 py-3 bg-[#FAF8F3] border border-[#E5E2DA] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-phone"
                          className={`block mb-1.5 text-[#0A0A0A] ${
                            isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                          }`}
                        >
                          {t.planner.fields.phone} *
                        </label>
                        <input
                          id="planner-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.planner.fields.phonePlaceholder}
                          className="w-full px-4 py-3 bg-[#FAF8F3] border border-[#E5E2DA] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="planner-city"
                        className={`block mb-1.5 text-[#0A0A0A] ${
                          isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.fields.cityVenue} *
                      </label>
                      <input
                        id="planner-city"
                        type="text"
                        value={cityVenue}
                        onChange={(e) => setCityVenue(e.target.value)}
                        placeholder={t.planner.fields.cityVenuePlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF8F3] border border-[#E5E2DA] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-requirements"
                        className={`block mb-1.5 text-[#0A0A0A] ${
                          isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.fields.requirements}
                      </label>
                      <textarea
                        id="planner-requirements"
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder={t.planner.fields.requirementsPlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF8F3] border border-[#E5E2DA] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-inspiration"
                        className={`block mb-1.5 text-[#0A0A0A] ${
                          isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.fields.inspiration}
                      </label>
                      <input
                        id="planner-inspiration"
                        type="url"
                        value={inspirationUrl}
                        onChange={(e) => setInspirationUrl(e.target.value)}
                        placeholder={t.planner.fields.inspirationPlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF8F3] border border-[#E5E2DA] text-sm text-[#0A0A0A] focus:outline-none focus:border-[#B8963E]"
                      />
                    </div>
                  </div>

                  {/* Structured Inquiry Summary & Actions */}
                  <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#E5E2DA] p-6 flex flex-col justify-between gap-5">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#B8963E] font-medium mb-3">
                        {t.planner.steps.details}
                      </p>
                      <dl className="space-y-2 text-sm border-b border-[#E5E2DA] pb-4 mb-4">
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#6B6B6B]">{t.planner.steps.eventType}</dt>
                          <dd className="text-[#0A0A0A] font-medium">{eventType || '—'}</dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#6B6B6B]">{t.planner.steps.eventDate}</dt>
                          <dd className="text-[#0A0A0A] font-mono tabular-nums font-medium">
                            {eventDate || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#6B6B6B]">{t.planner.steps.guestCount}</dt>
                          <dd className="text-[#0A0A0A] font-medium tabular-nums">
                            {guestCount || '—'}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className="text-[#6B6B6B]">{t.planner.steps.style}</dt>
                          <dd className="text-[#0A0A0A] font-medium">{styleChoice || '—'}</dd>
                        </div>
                      </dl>

                      {!whatsappEnabled && (
                        <p
                          className={`text-xs text-[#6B6B6B] leading-relaxed ${
                            isRTL ? 'font-urdu text-sm leading-loose' : ''
                          }`}
                        >
                          {t.planner.ownerPendingNote}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2.5">
                      {whatsappEnabled && whatsappHref && (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleWhatsAppSubmit}
                          className={`w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 bg-[#25D366] text-white hover:bg-[#1FB857] transition-colors cursor-pointer ${
                            isRTL ? 'font-urdu text-base py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                          }`}
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>{t.planner.sendWhatsApp}</span>
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer ${
                          isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                        }`}
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? t.planner.copiedSummary : t.planner.copySummary}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadICS}
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-white text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer ${
                          isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                        }`}
                      >
                        <Download className="w-4 h-4" />
                        <span>{t.planner.saveDate}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Validation feedback */}
          {errorMsg && (
            <p
              role="alert"
              className={`mt-5 text-sm text-[#8B2E2E] ${isRTL ? 'font-urdu text-base' : ''}`}
            >
              {errorMsg}
            </p>
          )}

          {/* Step Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`px-6 py-3 border border-[#E5E2DA] text-[#0A0A0A] transition-colors focus-ring-gold ${
                isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
              } ${
                step === 1
                  ? 'opacity-40 cursor-not-allowed'
                  : 'hover:border-[#B8963E] hover:text-[#B8963E] cursor-pointer'
              }`}
            >
              {t.planner.previous}
            </button>

            {step < 5 && (
              <button
                type="button"
                onClick={handleNext}
                className={`px-7 py-3 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer focus-ring-gold ${
                  isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.16em] font-medium'
                }`}
              >
                {t.planner.next}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
