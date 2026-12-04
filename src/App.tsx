import {
  ArrowUp,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
  MapPin,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientParticles } from './components/AmbientParticles';
import { CountdownTimer } from './components/CountdownTimer';
import { EntranceCover } from './components/EntranceCover';
import {
  BotanicalCrossSpray,
  CornerFiligree,
  CrossDetailIcon,
  EditorialDivider,
  InterlockingRingsEmblem,
  SanctuaryDetailIcon,
} from './components/Ornaments';
import { ScratchRevealCard } from './components/ScratchRevealCard';
import { TopNav } from './components/TopNav';
import {
  WEDDING,
  copyWeddingDetailsToClipboard,
  downloadWeddingCalendarIcs,
} from './data/wedding';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const toastTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);

  // Lock page scrolling while the entrance invitation cover is displayed
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  const handleOpenInvitation = useCallback(() => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleReplayCover = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpened(false);
  }, []);

  const handleDownloadCalendar = useCallback(() => {
    downloadWeddingCalendarIcs();
    showToast('Calendar invitation (.ics) downloaded');
  }, [showToast]);

  const handleCopyDetails = useCallback(async () => {
    const ok = await copyWeddingDetailsToClipboard();
    if (ok) {
      setCopiedRecently(true);
      showToast('Wedding details & venue directions copied');
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = window.setTimeout(() => {
        setCopiedRecently(false);
      }, 2400);
    } else {
      showToast('Unable to copy automatically — please copy from the details below');
    }
  }, [showToast]);

  const detailCards = [
    {
      label: 'Sacred Occasion',
      value: WEDDING.occasion,
      note: 'A solemn covenant of love and faith before God',
      icon: CrossDetailIcon,
    },
    {
      label: 'Wedding Date',
      value: WEDDING.dateDisplay,
      note: `${WEDDING.dayOfWeek} in the joyous Christmas season`,
      icon: Calendar,
    },
    {
      label: 'Ceremony Time',
      value: `${WEDDING.timeDisplay} (IST)`,
      note: WEDDING.seatingNote,
      icon: Clock,
    },
    {
      label: 'Sanctuary & Location',
      value: WEDDING.churchName,
      note: WEDDING.location,
      icon: SanctuaryDetailIcon,
    },
  ];

  return (
    <div className="relative min-h-screen text-[#241C14]">
      {/* Subtle floating champagne-gold shimmer particles */}
      <AmbientParticles />

      {/* 1. ENTRANCE PAGE */}
      <AnimatePresence>
        {!isOpened && <EntranceCover onOpen={handleOpenInvitation} />}
      </AnimatePresence>

      {/* Sticky 3-zone editorial top navigation */}
      <TopNav
        visible={isOpened}
        onDownloadCalendar={handleDownloadCalendar}
      />

      {/* MAIN INVITATION EXPERIENCE */}
      <main
        aria-hidden={!isOpened}
        className={`relative z-10 transition-opacity duration-700 ${
          isOpened ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* 2. HERO & BIBLICAL VERSE (GENESIS 24:50) */}
        <section
          id="scripture"
          className="scroll-mt-20 px-5 pb-16 pt-24 text-center sm:px-8 sm:pb-24 sm:pt-32"
        >
          <div className="mx-auto max-w-4xl">
            <BotanicalCrossSpray className="mx-auto mb-6 w-full max-w-[340px] text-[#C29B4D]" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mb-14 sm:mb-16"
            >
              <p className="font-serif text-lg italic text-[#56483A] sm:text-xl">
                Celebrating the Covenant Union of
              </p>

              <h1 className="mt-3 font-serif text-[clamp(2.75rem,7.5vw,5rem)] font-medium leading-[1.08] tracking-[0.09em] text-[#241C14] text-balance">
                {WEDDING.groom}{' '}
                <span className="mx-1 font-serif text-[clamp(2.4rem,6.5vw,4.4rem)] font-normal italic tracking-normal text-[#9A742B]">
                  &amp;
                </span>{' '}
                {WEDDING.bride}
              </h1>

              <p className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium tracking-[0.22em] text-[#8A6522] uppercase">
                <span>{WEDDING.occasion}</span>
                <span aria-hidden="true" className="text-[#C29B4D]">
                  &middot;
                </span>
                <span>{WEDDING.dateDisplay}</span>
              </p>
            </motion.div>

            {/* Scripture Card — Genesis 24:50 */}
            <motion.article
              aria-label="Biblical Scripture — Genesis 24:50"
              initial={{ opacity: 0, y: 22 }}
              animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{
                delay: 0.14,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-[#C29B4D]/45 bg-[#FFFDF9] px-7 py-11 shadow-[0_20px_54px_rgba(74,53,21,0.07)] sm:px-14 sm:py-14"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#C29B4D]/25"
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-[#C29B4D]/40 bg-[#FAF6EE] text-[#8A6522]">
                  <CrossDetailIcon className="h-5 w-5" />
                </div>

                <blockquote className="max-w-2xl font-serif text-[clamp(1.35rem,3vw,2rem)] font-medium italic leading-[1.55] text-[#241C14]">
                  &ldquo;{WEDDING.scripture.quote}&rdquo;
                </blockquote>

                <div className="mt-7 flex items-center justify-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#8A6522] uppercase">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#C29B4D]/60"
                  />
                  <span>{WEDDING.scripture.reference}</span>
                  <span aria-hidden="true" className="text-[#C29B4D]">
                    &middot;
                  </span>
                  <span className="font-medium text-[#7C6E5F]">
                    {WEDDING.scripture.translation}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-[#C29B4D]/60"
                  />
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        {/* 3. SCRATCH-TO-REVEAL INTERACTION */}
        <section
          id="save-date"
          className="scroll-mt-20 border-y border-[#C29B4D]/20 bg-[#F3ECE0]/55 px-5 py-20 text-center sm:px-8 sm:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
              Save Our Sacred Date
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3rem)] font-medium leading-tight text-[#241C14] text-balance">
              Reveal Our Wedding Date
            </h2>

            <EditorialDivider variant="diamond" className="my-6" />

            <p className="mx-auto mb-9 max-w-lg font-serif text-lg italic text-[#56483A] sm:text-xl">
              Gently brush across the golden foil with your finger or mouse to
              uncover the blessed day the Lord has made.
            </p>

            <ScratchRevealCard />
          </motion.div>
        </section>

        {/* 4. FORMAL CHRISTIAN WEDDING INVITATION */}
        <section
          id="invitation"
          className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <article className="relative overflow-hidden rounded-2xl border border-[#C29B4D]/45 bg-[#FFFDF9] px-7 py-14 text-center shadow-[0_20px_54px_rgba(74,53,21,0.08)] sm:px-16 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-xl border border-[#C29B4D]/28"
              />
              <CornerFiligree className="pointer-events-none absolute left-4 top-4 h-12 w-12 text-[#C29B4D]/55 sm:h-16 sm:w-16" />
              <CornerFiligree className="pointer-events-none absolute right-4 top-4 h-12 w-12 -scale-x-100 text-[#C29B4D]/55 sm:h-16 sm:w-16" />
              <CornerFiligree className="pointer-events-none absolute bottom-4 left-4 h-12 w-12 -scale-y-100 text-[#C29B4D]/55 sm:h-16 sm:w-16" />
              <CornerFiligree className="pointer-events-none absolute bottom-4 right-4 h-12 w-12 -scale-100 text-[#C29B4D]/55 sm:h-16 sm:w-16" />

              <div className="relative z-10">
                <InterlockingRingsEmblem className="mx-auto mb-5 h-14 w-20 text-[#9A742B]" />

                <p className="text-xs font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
                  Invitation to Holy Matrimony
                </p>
                <h2 className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3rem)] font-medium leading-tight text-[#241C14] text-balance">
                  Together Before God
                </h2>

                <EditorialDivider variant="cross" className="my-6" />

                <p className="mx-auto max-w-xl font-serif text-lg leading-[1.8] text-[#56483A] sm:text-xl">
                  With hearts overflowing with thanksgiving to Almighty God, who
                  has lovingly ordained our paths as one, we joyfully request
                  the honour of your presence, blessings, and prayers at the{' '}
                  {WEDDING.occasion} of
                </p>

                {/* Couple Lockup */}
                <div className="my-10 border-y border-[#C29B4D]/30 bg-gradient-to-r from-transparent via-[#E8D5A7]/20 to-transparent py-8">
                  <div>
                    <p className="font-serif text-[clamp(2.2rem,5.5vw,3.5rem)] font-semibold leading-none tracking-[0.12em] text-[#241C14]">
                      {WEDDING.groom}
                    </p>
                    <p className="mt-2 text-[11px] font-medium tracking-[0.26em] text-[#8A6522] uppercase">
                      The Groom
                    </p>
                  </div>

                  <p
                    aria-hidden="true"
                    className="my-3 font-serif text-4xl italic text-[#9A742B]"
                  >
                    &amp;
                  </p>

                  <div>
                    <p className="font-serif text-[clamp(2.2rem,5.5vw,3.5rem)] font-semibold leading-none tracking-[0.12em] text-[#241C14]">
                      {WEDDING.bride}
                    </p>
                    <p className="mt-2 text-[11px] font-medium tracking-[0.26em] text-[#8A6522] uppercase">
                      The Bride
                    </p>
                  </div>
                </div>

                <p className="mx-auto max-w-xl font-serif text-lg leading-[1.8] text-[#56483A] sm:text-xl">
                  As we stand before the altar of our Lord at{' '}
                  <strong className="font-semibold text-[#241C14]">
                    {WEDDING.fullVenue}
                  </strong>
                  , on{' '}
                  <strong className="font-semibold text-[#241C14]">
                    {WEDDING.dateDisplay} at {WEDDING.timeDisplay}
                  </strong>
                  , to exchange sacred vows of love, faith, and lifelong
                  devotion, your presence will crown our celebration with warmth
                  and joy.
                </p>
              </div>
            </article>
          </motion.div>
        </section>

        {/* 5. LIVE COUNTDOWN TIMER (ASIA/KOLKATA) */}
        <section
          id="countdown"
          className="scroll-mt-20 border-y border-[#C29B4D]/20 bg-[#F3ECE0]/45 px-5 py-20 text-center sm:px-8 sm:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-4xl"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
              Counting the Moments
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3rem)] font-medium leading-tight text-[#241C14] text-balance">
              Until We Say &ldquo;I Do&rdquo;
            </h2>

            <EditorialDivider variant="diamond" className="my-6" />

            <CountdownTimer />

            <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-xs tracking-[0.14em] text-[#7C6E5F] uppercase">
              <span>{WEDDING.dateDisplay}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{WEDDING.timeDisplay}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{WEDDING.timeZoneLabel}</span>
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={handleDownloadCalendar}
                className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2.5 rounded-lg border border-[#C29B4D]/60 bg-[#FFFDF9] px-6 py-3 text-xs font-semibold tracking-[0.15em] text-[#8A6522] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8A6522] hover:bg-[#FAF6EE] whitespace-nowrap"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Add to Calendar (.ics)</span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* 6. WEDDING DETAILS */}
        <section
          id="details"
          className="scroll-mt-20 px-5 py-20 text-center sm:px-8 sm:py-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-5xl"
          >
            <p className="text-xs font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
              Celebration Details
            </p>
            <h2 className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,3rem)] font-medium leading-tight text-[#241C14] text-balance">
              When &amp; Where We Gather
            </h2>

            <EditorialDivider variant="cross" className="my-6" />

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {detailCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="group relative rounded-2xl border border-[#C29B4D]/40 bg-[#FFFDF9] px-7 py-9 text-center shadow-[0_12px_32px_rgba(74,53,21,0.06)] transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C29B4D]/45 bg-[#FAF6EE] text-[#8A6522]">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6522] uppercase">
                      {card.label}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#241C14] sm:text-[1.75rem]">
                      {card.value}
                    </h3>
                    <p className="mt-2 font-serif text-lg italic text-[#56483A]">
                      {card.note}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href={WEDDING.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#9B742B] via-[#C29B4D] to-[#967028] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#FFFDF9] uppercase shadow-[0_12px_28px_rgba(138,101,34,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(138,101,34,0.36)] whitespace-nowrap"
              >
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Venue Directions</span>
              </a>

              <button
                type="button"
                onClick={handleCopyDetails}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#C29B4D]/60 bg-[#FFFDF9] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#8A6522] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8A6522] hover:bg-[#FAF6EE] whitespace-nowrap"
              >
                {copiedRecently ? (
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copiedRecently ? 'Details Copied' : 'Copy Wedding Details'}
                </span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* 7. FINAL BLESSING & THANK-YOU SECTION */}
        <footer
          id="blessing"
          className="scroll-mt-20 px-5 pb-20 pt-8 text-center sm:px-8 sm:pb-28"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#C29B4D]/45 bg-gradient-to-b from-[#FFFDF9] to-[#F5ECDE] px-7 py-14 shadow-[0_20px_54px_rgba(74,53,21,0.08)] sm:px-16 sm:py-18">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#C29B4D]/25"
              />

              <div className="relative z-10">
                <p className="text-xs font-semibold tracking-[0.24em] text-[#8A6522] uppercase">
                  A Christian Blessing
                </p>
                <h2 className="mt-2.5 font-serif text-[clamp(2rem,4.5vw,2.85rem)] font-medium leading-tight text-[#241C14] text-balance">
                  Grace &amp; Peace Forevermore
                </h2>

                <EditorialDivider variant="cross" className="my-6" />

                <blockquote className="mx-auto max-w-2xl font-serif text-[clamp(1.25rem,2.8vw,1.65rem)] italic leading-[1.65] text-[#241C14]">
                  &ldquo;{WEDDING.blessing.quote}&rdquo;
                </blockquote>

                <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-[#8A6522] uppercase">
                  {WEDDING.blessing.reference}
                </p>

                <p className="mx-auto mt-8 max-w-xl font-serif text-lg leading-relaxed text-[#56483A] sm:text-xl">
                  Thank you for lifting us up in prayer and for sharing in the
                  joy of this unforgettable day. Your love, kindness, and
                  presence mean the world to us as we begin our covenant life
                  together in Christ.
                </p>

                <div className="mt-10 border-t border-[#C29B4D]/30 pt-9">
                  <p className="font-serif text-[clamp(2.5rem,6.5vw,4rem)] font-medium italic leading-tight text-[#8A6522]">
                    {WEDDING.groomDisplay} &amp; {WEDDING.brideDisplay}
                  </p>
                  <p className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-[0.22em] text-[#7C6E5F] uppercase">
                    <span>{WEDDING.dateDisplay}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{WEDDING.fullVenue}</span>
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-6">
                  <a
                    href="#scripture"
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#8A6522] uppercase transition-colors hover:text-[#241C14] whitespace-nowrap"
                  >
                    <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Back to Top</span>
                  </a>
                  <span aria-hidden="true" className="text-[#C29B4D]/60">
                    &middot;
                  </span>
                  <button
                    type="button"
                    onClick={handleReplayCover}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#7C6E5F] uppercase transition-colors hover:text-[#241C14] whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Replay Cover</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </footer>
      </main>

      {/* Subtle Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#241C14] px-5 py-3 text-xs font-medium tracking-wide text-[#FFFDF9] shadow-[0_14px_34px_rgba(36,28,20,0.28)] whitespace-nowrap"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
