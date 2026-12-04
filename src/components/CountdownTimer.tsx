import { useEffect, useState } from 'react';
import { WEDDING } from '../data/wedding';

interface CountdownState {
  phase: 'upcoming' | 'ceremony' | 'completed';
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const TARGET_MS = new Date(WEDDING.targetIsoIst).getTime();
const CEREMONY_END_MS = new Date(WEDDING.ceremonyEndIsoIst).getTime();

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

function computeCountdown(nowMs: number): CountdownState {
  const diff = TARGET_MS - nowMs;

  if (diff <= 0) {
    return {
      phase: nowMs <= CEREMONY_END_MS ? 'ceremony' : 'completed',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    phase: 'upcoming',
    days: padTwo(days),
    hours: padTwo(hours),
    minutes: padTwo(minutes),
    seconds: padTwo(seconds),
  };
}

export function CountdownTimer() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    computeCountdown(Date.now()),
  );

  useEffect(() => {
    const tick = () => setCountdown(computeCountdown(Date.now()));
    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (countdown.phase !== 'upcoming') {
    return (
      <div
        role="status"
        className="mx-auto max-w-2xl rounded-2xl border border-[#C29B4D]/55 bg-[#FFFDF9] px-8 py-10 text-center shadow-[0_14px_36px_rgba(94,66,20,0.08)]"
      >
        <p className="text-xs font-semibold tracking-[0.22em] text-[#8A6522] uppercase">
          {countdown.phase === 'ceremony'
            ? 'Today Is the Blessed Day'
            : 'In Loving Thanksgiving'}
        </p>
        <h3 className="mt-3 font-serif text-3xl font-medium text-[#241C14] sm:text-4xl">
          {countdown.phase === 'ceremony'
            ? 'The Holy Matrimony Has Begun'
            : 'United in Christ Forevermore'}
        </h3>
        <p className="mx-auto mt-3 max-w-lg font-serif text-lg italic leading-relaxed text-[#56483A] sm:text-xl">
          {countdown.phase === 'ceremony'
            ? `Rejoice with us as ${WEDDING.groomDisplay} & ${WEDDING.brideDisplay} unite in ${WEDDING.occasion} today at ${WEDDING.fullVenue}.`
            : `${WEDDING.groomDisplay} & ${WEDDING.brideDisplay} joyfully entered ${WEDDING.occasion} on ${WEDDING.dateDisplay} at ${WEDDING.fullVenue}.`}
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ];

  return (
    <div
      role="timer"
      aria-label="Countdown to the Christian Holy Matrimony of Dismen and Lauren"
      className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="relative rounded-2xl border border-[#C29B4D]/40 bg-[#FFFDF9] px-4 py-7 text-center shadow-[0_10px_28px_rgba(94,66,20,0.06)] sm:py-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-xl border border-[#C29B4D]/18"
          />
          <span className="block font-serif text-[clamp(2.35rem,5.5vw,3.65rem)] font-semibold leading-none tracking-tight text-[#241C14] tabular-nums">
            {unit.value}
          </span>
          <span className="mt-3 block text-[11px] font-semibold tracking-[0.22em] text-[#8A6522] uppercase">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
