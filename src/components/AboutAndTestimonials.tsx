import React from 'react';
import { motion } from 'motion/react';
import { CAPABILITIES } from '../data/defaultPortfolio';
import { PortfolioProfile } from '../types/portfolio';

interface AboutPageProps {
  profile: PortfolioProfile;
}

const ABOUT_PORTRAIT_URL = '/assets/aistudio/front_portrait_cutout.png';

const FourPointStar: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
  </svg>
);

export const AboutPage: React.FC<AboutPageProps> = ({ profile }) => {
  return (
    <section className="py-8 sm:py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Poster Composition */}
        <div className="relative flex flex-col justify-between overflow-hidden pb-6">
          {/* Layer 1: Giant Tall ABOUT ME Title */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-full flex justify-center pt-2 sm:pt-4"
          >
            <h1 className="w-full text-center font-black uppercase tracking-[-0.06em] leading-[0.82] text-[#050505] dark:text-white select-none text-[clamp(3.6rem,15.5vw,10.8rem)] origin-top scale-y-[1.42] drop-shadow-[0_10px_30px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)]">
              ABOUT ME
            </h1>
          </motion.div>

          {/* Layer 2: Large Centered Background-Free Portrait Overlapping Title */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: 'easeOut' }}
            className="relative z-10 -mt-16 sm:-mt-28 md:-mt-36 flex justify-center pointer-events-none"
          >
            <img
              src={ABOUT_PORTRAIT_URL}
              alt={profile.fullName}
              referrerPolicy="no-referrer"
              className="w-[380px] sm:w-[490px] md:w-[580px] lg:w-[640px] h-auto object-contain object-top portrait-blend-mask brightness-[1.14] contrast-[1.04] drop-shadow-[0_24px_54px_rgba(0,0,0,0.6)]"
            />
          </motion.div>

          {/* Layer 3: Signature, Centered Italic Bio & Bottom Metadata Bar Overlapping Lower Torso */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: 'easeOut' }}
            className="relative z-20 -mt-32 sm:-mt-44 md:-mt-52 pt-14 pb-2 px-2 sm:px-6 bg-gradient-to-t from-[#F1F0EC]/95 via-[#F1F0EC]/80 to-transparent dark:from-[#060709]/95 dark:via-[#060709]/80 dark:to-transparent"
          >
            <div className="flex flex-col items-center text-center">
              <div className="mb-3 -rotate-2">
                <p className="text-3xl sm:text-5xl italic font-bold tracking-tight text-[#050505] dark:text-white drop-shadow-[0_2px_12px_rgba(241,240,236,0.95)] dark:drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  {profile.fullName}
                </p>
                <svg
                  viewBox="0 0 260 18"
                  fill="none"
                  aria-hidden="true"
                  className="w-44 sm:w-56 h-3 mx-auto text-[#050505] dark:text-white opacity-80"
                >
                  <path
                    d="M6 12 C75 4, 185 4, 254 11"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <p className="max-w-xl mx-auto italic text-sm sm:text-base leading-relaxed font-medium text-[#111111] dark:text-neutral-100 drop-shadow-[0_1px_8px_rgba(241,240,236,0.95)] dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                I&apos;m Elijah Frimpong, a networking student and developer focused on building clean, well-structured web portals, desktop systems, and 3D visuals. I care about clarity, detail, and designing things that actually work for real people.
              </p>
            </div>

            <div className="mt-10 flex items-center justify-between gap-4 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#050505] dark:text-white">
              <span className="truncate">{profile.fullName}</span>

              <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                <FourPointStar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <FourPointStar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <FourPointStar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>

              <span className="truncate text-right">KTU · KOFORIDUA</span>
            </div>
          </motion.div>
        </div>

        {/* Clean Capabilities Strip Below Poster Fold */}
        <div className="mt-14 pt-12 border-t border-black/15 dark:border-white/20 divide-y divide-black/15 dark:divide-white/15">
          {CAPABILITIES.map((cap, i) => (
            <motion.div
              key={cap.index}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.08 + i * 0.05,
                ease: 'easeOut',
              }}
              className="py-5 flex items-baseline gap-5"
            >
              <span className="text-xs font-black text-[#050505] dark:text-white tabular-nums shrink-0">
                {cap.index}
              </span>
              <h2 className="text-sm sm:text-base font-bold text-[#050505] dark:text-white drop-shadow-[0_1px_8px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                {cap.title}
              </h2>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
