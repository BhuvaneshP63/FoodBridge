import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/foodbridgeData';

function StepIllustration({ step }) {
  if (step === 1) {
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
        <rect x="14" y="12" width="92" height="56" rx="10" className="fill-[#1B4332]/10 dark:fill-[#2D6A4F]/30" />
        <rect x="26" y="22" width="44" height="8" rx="4" className="fill-[#1B4332] dark:fill-[#A3E635]" />
        <rect x="26" y="36" width="68" height="6" rx="3" className="fill-[#17231D]/20 dark:fill-white/25" />
        <rect x="26" y="48" width="52" height="6" rx="3" className="fill-[#17231D]/15 dark:fill-white/20" />
        <circle cx="92" cy="26" r="7" className="fill-[#D96B27]" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
        <rect x="14" y="12" width="92" height="56" rx="10" className="fill-[#1B4332]/10 dark:fill-[#2D6A4F]/30" />
        <path
          d="M60 20L80 28V42C80 53 71 60 60 64C49 60 40 53 40 42V28L60 20Z"
          className="fill-[#1B4332] dark:fill-[#2D6A4F]"
        />
        <path
          d="M52 41L57.5 46.5L69 35"
          stroke="#FAF8F3"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }
  if (step === 3) {
    return (
      <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
        <rect x="14" y="12" width="92" height="56" rx="10" className="fill-[#1B4332]/10 dark:fill-[#2D6A4F]/30" />
        <path
          d="M28 52H92"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeDasharray="4 4"
          className="text-[#1B4332]/40 dark:text-white/30"
        />
        <circle cx="34" cy="52" r="5" className="fill-[#D96B27]" />
        <circle cx="86" cy="52" r="5" className="fill-[#1B4332] dark:fill-[#A3E635]" />
        <rect x="47" y="25" width="26" height="18" rx="4" className="fill-[#1B4332] dark:fill-[#A3E635]" />
        <path d="M54 34H66" stroke="#FAF8F3" strokeWidth="2.2" strokeLinecap="round" className="dark:stroke-[#0B1410]" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 80" className="h-20 w-full" aria-hidden="true">
      <rect x="14" y="12" width="92" height="56" rx="10" className="fill-[#1B4332]/10 dark:fill-[#2D6A4F]/30" />
      <path d="M36 42L60 23L84 42V58H36V42Z" className="fill-[#1B4332] dark:fill-[#2D6A4F]" />
      <rect x="53" y="43" width="14" height="15" rx="2" className="fill-[#FAF8F3]" />
      <circle cx="60" cy="34" r="4" className="fill-[#D96B27]" />
    </svg>
  );
}

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentStepData = WORKFLOW_STEPS.find((s) => s.stepNumber === activeStep) ?? WORKFLOW_STEPS[0];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-[#17231D]/10 bg-[#FAF8F3] py-12 sm:py-16 dark:border-white/10 dark:bg-[#0B1410]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>How It Works</span>
              <span aria-hidden="true">·</span>
              <span>Simulated Workflow Demonstration</span>
            </div>
            <h2
              id="how-it-works-heading"
              className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              Four coordinated steps from surplus kitchen to community table
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B4332] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#143627] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-[#D96B27] dark:hover:bg-[#C25A1B]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause Walkthrough</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>Play Walkthrough</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(1);
              }}
              className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[#17231D]/15 bg-white px-4 py-2 text-sm font-medium text-[#17231D] transition-colors hover:bg-[#F3EFE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/15 dark:bg-[#14221B] dark:text-[#EDF3EE] dark:hover:bg-[#1C2F26]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Animated Connecting Bridge Bar */}
        <div className="relative mt-10 hidden lg:block" aria-hidden="true">
          <div className="h-1 w-full rounded-full bg-[#17231D]/10 dark:bg-white/10" />
          <motion.div
            className="absolute left-0 top-0 h-1 rounded-full bg-[#1B4332] dark:bg-[#A3E635]"
            initial={false}
            animate={{ width: `${(activeStep / 4) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* 4 Interactive Step Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step) => {
            const isSelected = activeStep === step.stepNumber;
            const isCompleted = step.stepNumber < activeStep;

            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveStep(step.stepNumber);
                }}
                aria-pressed={isSelected}
                className={`group flex h-full flex-col rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:focus-visible:outline-[#A3E635] ${
                  isSelected
                    ? 'border-[#1B4332] bg-white shadow-sm ring-1 ring-[#1B4332]/20 dark:border-[#A3E635] dark:bg-[#14221B] dark:ring-[#A3E635]/20'
                    : 'border-[#17231D]/10 bg-white/70 hover:border-[#1B4332]/40 hover:bg-white dark:border-white/10 dark:bg-[#121F19]/80 dark:hover:border-white/25 dark:hover:bg-[#14221B]'
                }`}
              >
                <div className="mb-3 flex w-full items-center justify-between text-xs">
                  <span
                    className={`font-mono-tabular font-semibold ${
                      isSelected
                        ? 'text-[#D96B27] dark:text-[#A3E635]'
                        : isCompleted
                        ? 'text-[#1B4332] dark:text-[#A3E635]'
                        : 'text-[#617268] dark:text-[#93A49A]'
                    }`}
                  >
                    Step 0{step.stepNumber}
                  </span>
                  <span className="text-[#43534A] dark:text-[#B6C7BD]">
                    {isSelected ? 'Inspecting' : isCompleted ? 'Completed' : 'Click to inspect'}
                  </span>
                </div>

                <StepIllustration step={step.stepNumber} />

                <h3 className="mt-4 text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  {step.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#1B4332] dark:text-[#A3E635]">
                  {step.actor}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  {step.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Simulated State Inspector Strip */}
        <motion.div
          key={currentStepData.stepNumber}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#17231D]/15 bg-white p-5 sm:flex-row sm:items-center dark:border-white/15 dark:bg-[#14221B]"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#43534A] dark:text-[#B6C7BD]">
              <span className="font-semibold text-[#C85A17] dark:text-[#F59E0B]">
                Simulated Step {currentStepData.stepNumber} Output
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentStepData.sampleAction}</span>
            </div>
            <p className="text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]">
              {currentStepData.simulationDetail}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
            }}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#17231D]/15 bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#17231D] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] sm:self-center dark:border-white/15 dark:bg-[#0B1410] dark:text-[#EDF3EE] dark:hover:bg-[#182720]"
          >
            <span>Next Step ({activeStep === 4 ? 1 : activeStep + 1}/4)</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
