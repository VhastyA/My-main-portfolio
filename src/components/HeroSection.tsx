import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PortfolioProfile } from '../types/portfolio';
import { PageId } from './Navbar';

interface HeroSectionProps {
  profile: PortfolioProfile;
  onNavigate: (page: PageId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onNavigate,
}) => {
  return (
    <section className="relative min-h-[calc(100vh-8rem)] flex flex-col justify-between overflow-hidden">
      <div className="relative flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 flex flex-col justify-between">
        <div className="relative flex-1 flex flex-col items-center justify-center my-auto py-4">
          <div className="relative w-full flex flex-col items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full text-center font-black uppercase tracking-tighter leading-[0.85] text-[#050505] dark:text-white select-none text-[clamp(3.8rem,16vw,12rem)] drop-shadow-[0_12px_36px_rgba(241,240,236,0.9)] dark:drop-shadow-[0_14px_42px_rgba(0,0,0,0.85)]"
            >
              {profile.firstName}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
              className="w-full flex flex-col sm:flex-row items-center justify-between gap-2 mt-4 px-1 text-xs sm:text-sm font-semibold text-[#050505] dark:text-neutral-100 drop-shadow-[0_2px_10px_rgba(241,240,236,0.95)] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              <span>{profile.roleTitle}</span>
              <span>
                {profile.fullName} · {profile.location}
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: 'easeOut' }}
              className="relative z-10 -mt-16 sm:-mt-28 md:-mt-36 lg:-mt-44 flex justify-center pointer-events-none"
            >
              <img
                src={profile.portraitUrl}
                alt={profile.fullName}
                referrerPolicy="no-referrer"
                className="h-[480px] sm:h-[580px] md:h-[650px] lg:h-[710px] max-h-[75vh] w-auto object-contain object-top portrait-blend-mask brightness-[1.08] contrast-[1.04] drop-shadow-[0_20px_48px_rgba(0,0,0,0.55)]"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
          className="relative z-20 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#050505] dark:bg-white text-white dark:text-[#050505] text-xs font-bold shadow-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center px-6 py-3 rounded-full border border-black/25 dark:border-white/35 bg-white/80 dark:bg-[#0A0C12]/80 text-[#050505] dark:text-white text-xs font-bold hover:bg-[#050505] hover:text-white dark:hover:bg-white dark:hover:text-[#050505] transition-colors whitespace-nowrap shrink-0"
            >
              About Me
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-xs sm:text-sm font-semibold text-[#050505] dark:text-neutral-100 hover:underline transition-colors drop-shadow-[0_2px_10px_rgba(241,240,236,0.95)] dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          >
            {profile.email}
          </button>
        </motion.div>
      </div>
    </section>
  );
};
