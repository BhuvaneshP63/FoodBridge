import { motion } from 'framer-motion';
import { CORE_VALUES, MEDIA_ASSETS } from '../data/foodbridgeData';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[#17231D]/10 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0F1A14]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Two-column editorial narrative + photo */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              About FoodBridge
            </p>
            <h2
              id="about-heading"
              className="font-display mt-2 max-w-xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              Bridging the gap between daily food surplus and neighborhood need
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#394940] dark:text-[#D1DDD5]">
              <div>
                <h3 className="text-base font-semibold text-[#17231D] dark:text-[#EDF3EE]">
                  The Food Waste Challenge
                </h3>
                <p className="mt-1.5">
                  Every day, restaurants, bakeries, grocers, and events finish service
                  with safe, unserved food while nearby community kitchens work hard to
                  meet rising household demand. Without a simple coordination layer,
                  fresh surplus often goes uncollected within its safe consumption window.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#17231D] dark:text-[#EDF3EE]">
                  Our Mission &amp; Vision
                </h3>
                <p className="mt-1.5">
                  FoodBridge is designed around a straightforward vision: a local food
                  ecosystem where edible surplus flows quickly and safely from kitchens to
                  communities—reducing avoidable waste while upholding human dignity.
                </p>
              </div>

              <div>
                <h3 className="text-base font-semibold text-[#17231D] dark:text-[#EDF3EE]">
                  How FoodBridge Proposes to Connect Communities
                </h3>
                <p className="mt-1.5">
                  Instead of leaving donors and shelters to coordinate through scattered
                  calls, the platform models a structured flow: donors post available
                  portions and preparation times, partner NGOs validate safety criteria,
                  and community volunteers handle short-distance transport.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#17231D]/10 bg-[#FAF8F3] dark:border-white/10 dark:bg-[#14221B]">
              <SafeImage
                src={MEDIA_ASSETS.aboutProduce}
                alt="Fresh surplus leafy greens, tomatoes, citrus, carrots, and artisan bread arranged neatly in wooden crates on a linen table"
                fallbackTitle="Fresh Surplus Produce & Artisan Bread"
                className="h-80 w-full object-cover sm:h-96 lg:h-full lg:min-h-[420px]"
              />
            </div>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="mt-12 border-t border-[#17231D]/10 pt-10 dark:border-white/10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#A3E635]">
                Guiding Principles
              </p>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#17231D] dark:text-[#FAF8F3]">
                Our Core Values
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#394940] dark:text-[#C5D4CA]">
              Every simulated workflow on FoodBridge is structured around four foundational
              commitments.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="flex h-full flex-col rounded-xl border border-[#17231D]/12 bg-[#FAF8F3] p-6 transition-transform duration-200 hover:-translate-y-0.5 dark:border-white/12 dark:bg-[#14221B]"
              >
                <span className="font-mono-tabular text-xs font-semibold text-[#C85A17] dark:text-[#F59E0B]">
                  {val.number}
                </span>
                <h4 className="mt-2 text-lg font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  {val.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  {val.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
