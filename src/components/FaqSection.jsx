import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/foodbridgeData';

export function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-b border-[#17231D]/10 bg-[#FAF8F3] py-12 sm:py-16 dark:border-white/10 dark:bg-[#0B1410]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-2 text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
          >
            Understanding how the FoodBridge prototype works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#394940] sm:text-base dark:text-[#D1DDD5]">
            Clear answers on workflow design, participant roles, food safety standards,
            and demonstration scope.
          </p>
        </div>

        <div className="mt-8 divide-y divide-[#17231D]/10 overflow-hidden rounded-2xl border border-[#17231D]/12 bg-white dark:divide-white/10 dark:border-white/12 dark:bg-[#14221B]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-semibold text-[#17231D] transition-colors hover:bg-[#FAF8F3]/70 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1B4332] dark:text-[#FAF8F3] dark:hover:bg-[#1B2D24]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#394940] transition-transform duration-200 dark:text-[#C5D4CA] ${
                        isOpen ? 'rotate-180 text-[#1B4332] dark:text-[#A3E635]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#394940] dark:text-[#D1DDD5]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
