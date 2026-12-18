import { motion } from 'framer-motion';
import { ArrowRight, Info, ShieldCheck } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/foodbridgeData';
import { SafeImage } from './SafeImage';

export function HeroSection({ onNavigate }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-headline"
      className="relative overflow-hidden border-b border-[#17231D]/10 bg-[#FAF8F3] pb-12 pt-8 sm:pb-14 sm:pt-10 lg:pb-16 lg:pt-12 dark:border-white/10 dark:bg-[#0B1410]"
    >
      {/* Subtle organic background radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-[#1B4332]/8 blur-3xl dark:bg-[#2D6A4F]/15"
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3D4E44] sm:text-[13px] dark:text-[#B6C7BD]">
              <span>FoodBridge Social-Impact Prototype</span>
              <span aria-hidden="true">·</span>
              <span>Community Redistribution Concept</span>
            </div>

            <h1
              id="hero-headline"
              className="font-display max-w-2xl text-[clamp(2.4rem,4.5vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#17231D] [text-wrap:balance] dark:text-[#FAF8F3]"
            >
              Good Food.{' '}
              <span className="text-[#1B4332] dark:text-[#A3E635]">
                Greater Impact.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#394940] sm:text-lg dark:text-[#D1DDD5]">
              FoodBridge is a community coordination concept connecting restaurants,
              households, NGOs, and local volunteers to redirect wholesome surplus
              food toward neighborhoods facing food insecurity.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('donate')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B4332] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#143627] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-[#D96B27] dark:hover:bg-[#C25A1B] dark:focus-visible:outline-[#D96B27]"
              >
                <span>Donate Food</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('volunteer')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#17231D]/20 bg-white px-6 py-3 text-sm font-semibold text-[#17231D] transition-colors duration-150 hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/20 dark:bg-[#14221B] dark:text-[#EDF3EE] dark:hover:bg-[#1C2F26]"
              >
                <span>Become a Volunteer</span>
              </button>
            </div>

            {/* Clear Demonstration-Project Notice */}
            <div className="mt-7 rounded-xl border border-[#17231D]/15 bg-white/90 p-4 backdrop-blur-sm dark:border-white/15 dark:bg-[#121F19]/90">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27] dark:text-[#F59E0B]"
                  aria-hidden="true"
                />
                <p className="text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  <strong className="font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                    Educational Demonstration Notice:
                  </strong>{' '}
                  This website is an AI-generated educational prototype created for a Web
                  Development Internship task at InAmigos Foundation. All listings,
                  partners, and metrics are illustrative sample data only—no live
                  food pickups or personal data submissions occur.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Media Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-center lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#17231D]/12 bg-[#EFECE3] shadow-sm dark:border-white/12 dark:bg-[#121F19] lg:h-full lg:min-h-[460px]">
              <SafeImage
                src={MEDIA_ASSETS.heroCommunity}
                alt="Community volunteers in forest green aprons sorting fresh vegetables, fruit, and meal containers into sustainable boxes"
                fallbackTitle="Community Surplus Food Sorting"
                priority
                className="h-72 w-full object-cover sm:h-96 lg:h-full"
              />

              {/* Measured contrast scrim & subtle glassmorphic workflow preview */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute inset-x-4 bottom-4 rounded-xl border border-white/20 bg-[#0F241A]/85 p-4 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#D5E3DA]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                      <span>Simulated Route Snapshot</span>
                      <span aria-hidden="true">·</span>
                      <span>Sample Hub Zone A</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">
                      24 Wholesome Grain Bowls Matched to Local Pantry
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('how-it-works')}
                    className="shrink-0 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Inspect Workflow
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
