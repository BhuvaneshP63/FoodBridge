import { motion } from 'framer-motion';
import { Building2, Store, UtensilsCrossed } from 'lucide-react';
import { MEDIA_ASSETS, PARTNER_EXAMPLES } from '../data/foodbridgeData';
import { SafeImage } from './SafeImage';

export function PartnersSection() {
  const getCategoryIcon = (category) => {
    if (category === 'NGO Partner') return Building2;
    if (category === 'Community Hub') return Store;
    return UtensilsCrossed;
  };

  return (
    <section
      id="partners"
      aria-labelledby="partners-heading"
      className="border-b border-[#17231D]/10 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0F1A14]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-2xl border border-[#17231D]/10 bg-[#FAF8F3] dark:border-white/10 dark:bg-[#14221B]">
              <SafeImage
                src={MEDIA_ASSETS.partnerKitchen}
                alt="Restaurant chef applying safety and timestamp labels to sealed nutritious surplus meal trays"
                fallbackTitle="Partner Kitchen Packaging & Safety Labeling"
                className="h-72 w-full object-cover sm:h-88 lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>NGO &amp; Restaurant Partners</span>
              <span aria-hidden="true">·</span>
              <span>Fictional Demonstration Examples</span>
            </div>
            <h2
              id="partners-heading"
              className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              How kitchens, NGOs, and community hubs collaborate
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#394940] sm:text-base dark:text-[#D1DDD5]">
              The organizations illustrated below are fictional demonstration concepts showing
              how food businesses and community partners could coordinate surplus recovery.
              No real partnerships or endorsements are implied.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PARTNER_EXAMPLES.map((partner, idx) => {
                const Icon = getCategoryIcon(partner.category);
                return (
                  <motion.article
                    key={partner.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="flex h-full flex-col justify-between rounded-xl border border-[#17231D]/12 bg-[#FAF8F3] p-5 transition-transform duration-150 hover:-translate-y-0.5 dark:border-white/12 dark:bg-[#14221B]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#43534A] dark:text-[#B6C7BD]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B4332] dark:text-[#A3E635]">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{partner.category}</span>
                        </span>
                        <span>Demo Example</span>
                      </div>
                      <h3 className="mt-2 text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                        {partner.name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                        {partner.roleSummary}
                      </p>
                    </div>
                    <div className="mt-3 border-t border-[#17231D]/10 pt-2.5 text-xs text-[#43534A] dark:border-white/10 dark:text-[#B6C7BD]">
                      <p>{partner.contributionModel}</p>
                      <p className="mt-0.5 font-semibold text-[#C85A17] dark:text-[#F59E0B]">
                        {partner.sampleSchedule}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
