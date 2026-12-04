import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { WEDDING } from '../data/wedding';
import { CornerFiligree, CrossBotanicalCrest } from './Ornaments';

interface EntranceCoverProps {
  onOpen: () => void;
}

export function EntranceCover({ onOpen }: EntranceCoverProps) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entrance-couple-title"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.03,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto px-5 py-8"
      style={{
        background:
          'radial-gradient(circle at 50% 34%, #FFFDF9 0%, #F7EFE2 56%, #E9DAC1 100%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[660px] overflow-hidden rounded-2xl border border-[#C29B4D]/45 bg-[#FFFDF9]/95 px-7 py-12 text-center shadow-[0_28px_72px_rgba(74,53,21,0.14)] sm:px-14 sm:py-16"
      >
        {/* Inner archival double-hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-[#C29B4D]/30"
        />

        {/* Four filigree botanical corners */}
        <CornerFiligree className="pointer-events-none absolute left-3.5 top-3.5 h-14 w-14 text-[#C29B4D]/70 sm:h-20 sm:w-20" />
        <CornerFiligree className="pointer-events-none absolute right-3.5 top-3.5 h-14 w-14 -scale-x-100 text-[#C29B4D]/70 sm:h-20 sm:w-20" />
        <CornerFiligree className="pointer-events-none absolute bottom-3.5 left-3.5 h-14 w-14 -scale-y-100 text-[#C29B4D]/70 sm:h-20 sm:w-20" />
        <CornerFiligree className="pointer-events-none absolute bottom-3.5 right-3.5 h-14 w-14 -scale-100 text-[#C29B4D]/70 sm:h-20 sm:w-20" />

        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <CrossBotanicalCrest className="mb-5 h-[72px] w-[72px] text-[#9A742B] sm:h-20 sm:w-20" />
          </motion.div>

          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#8A6522] uppercase">
            In the Grace of Our Lord Jesus Christ
          </p>

          <h1
            id="entrance-couple-title"
            className="font-serif text-[clamp(2.5rem,7vw,4.25rem)] font-medium leading-[1.08] tracking-[0.09em] text-[#241C14]"
          >
            <span className="block">{WEDDING.groom}</span>
            <span className="my-1 block font-serif text-[clamp(2rem,5.2vw,3.1rem)] font-normal italic tracking-normal text-[#9A742B]">
              &amp;
            </span>
            <span className="block">{WEDDING.bride}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-[440px] font-serif text-lg italic leading-relaxed text-[#56483A] sm:text-xl">
            With joyful hearts and gratitude to Almighty God, you are warmly
            invited to share in the sacred celebration of our{' '}
            {WEDDING.occasion}.
          </p>

          <motion.button
            type="button"
            onClick={onOpen}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.985 }}
            className="shimmer-sweep relative mt-8 inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#9B742B] via-[#C59F52] to-[#967028] px-9 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#FFFDF9] uppercase shadow-[0_14px_34px_rgba(138,101,34,0.34)] transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(138,101,34,0.44)] whitespace-nowrap"
          >
            <span>Open Your Invitation</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </motion.button>

          <p className="mt-7 flex flex-wrap items-center justify-center gap-2 text-xs tracking-[0.16em] text-[#7C6E5F] uppercase">
            <span>{WEDDING.churchName}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{WEDDING.location}</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
