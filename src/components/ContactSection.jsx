import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Loader2, Send } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Concept Feedback');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentTicketId, setSentTicketId] = useState(null);

  const validate = () => {
    const next = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Enter a sample name or alias (min 2 characters).';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid sample email format (e.g. demo@example.org).';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Enter a sample message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setIsSubmitting(true);
    setSentTicketId(null);

    window.setTimeout(() => {
      setSentTicketId(`MSG-${Math.floor(1000 + Math.random() * 9000)}`);
      setIsSubmitting(false);
      setMessage('');
    }, 550);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white py-12 sm:py-16 dark:bg-[#0F1A14]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Context */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>Contact</span>
              <span aria-hidden="true">·</span>
              <span>Simulated Inquiry Form</span>
            </div>
            <h2
              id="contact-heading"
              className="font-display mt-2 text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              Share concept feedback or explore partnership ideas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#394940] sm:text-base dark:text-[#D1DDD5]">
              This interactive contact section demonstrates client-side form validation,
              loading states, and confirmation feedback for the FoodBridge prototype.
            </p>

            <div className="mt-6 rounded-2xl border border-[#17231D]/12 bg-[#FAF8F3] p-5 dark:border-white/12 dark:bg-[#14221B]">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332] dark:text-[#A3E635]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  <p className="font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                    Demonstration Privacy &amp; Scope Notice
                  </p>
                  <p>
                    No external email service, backend API, or database is connected.
                    Real phone numbers, street addresses, or official contact channels
                    are intentionally omitted.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#17231D]/12 bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7 dark:border-white/12 dark:bg-[#14221B]"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Name / Alias
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Jordan Demo"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Email (Format Demo)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@example.org"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Inquiry Category
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                >
                  <option>General Concept Feedback</option>
                  <option>Restaurant Donor Concept Inquiry</option>
                  <option>NGO Coordination Simulation</option>
                  <option>Volunteer Experience Question</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a sample message to test form validation and simulated feedback..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[13px] text-[#43534A] dark:text-[#B6C7BD]">
                Simulated submission only
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143627] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-[#D96B27] dark:hover:bg-[#C25A1B]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Simulating Send...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Demo Message</span>
                  </>
                )}
              </button>
            </div>

            <AnimatePresence>
              {sentTicketId && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  role="status"
                  className="mt-5 rounded-xl border border-[#1B4332]/30 bg-[#1B4332]/8 p-4 dark:border-[#A3E635]/30 dark:bg-[#1B4332]/35"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332] dark:text-[#A3E635]"
                      aria-hidden="true"
                    />
                    <div className="text-xs leading-relaxed text-[#17231D] dark:text-[#EDF3EE]">
                      <p className="font-semibold">
                        Simulated Contact Feedback ({sentTicketId})
                      </p>
                      <p className="mt-1 text-[#44544B] dark:text-[#D5E3DA]">
                        Thank you, <strong>{name}</strong>. Your inquiry under{' '}
                        <strong>{topic}</strong> was validated locally. No message was
                        sent to any external server.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}
