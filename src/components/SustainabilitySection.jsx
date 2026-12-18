import { motion } from 'framer-motion';
import { Globe2, Leaf, Recycle } from 'lucide-react';
import { SDG_GOALS } from '../data/foodbridgeData';

export function SustainabilitySection() {
  const icons = [Globe2, Recycle, Leaf];

  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="border-b border-[#17231D]/10 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0F1A14]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#A3E635]">
              Sustainability Alignment
            </p>
            <h2
              id="sustainability-heading"
              className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              How responsible food recovery supports global sustainability goals
            </h2>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-[#43534A] dark:text-[#B6C7BD]">
            Conceptual alignment only: FoodBridge is an independent educational prototype
            and carries no official affiliation or endorsement from the United Nations.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {SDG_GOALS.map((goal, idx) => {
            const Icon = icons[idx] ?? Globe2;
            return (
              <motion.article
                key={goal.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#17231D]/12 bg-[#FAF8F3] p-6 dark:border-white/12 dark:bg-[#14221B]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
                      {goal.code}
                    </span>
                    <Icon className="h-5 w-5 text-[#1B4332] dark:text-[#A3E635]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display mt-3 text-xl font-bold text-[#17231D] dark:text-[#FAF8F3]">
                    {goal.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-semibold text-[#1B4332] dark:text-[#A3E635]">
                    {goal.focus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                    {goal.explanation}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#17231D]/10 pt-3.5 text-[13px] text-[#43534A] dark:border-white/10 dark:text-[#B6C7BD]">
                  <strong className="font-semibold text-[#17231D] dark:text-[#EDF3EE]">
                    Concept Mechanism:
                  </strong>{' '}
                  {goal.exampleMechanism}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
