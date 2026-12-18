import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, HeartHandshake, Loader2, Shield, Users } from 'lucide-react';
import { MEDIA_ASSETS, SAMPLE_LOCATIONS, VOLUNTEER_ROLES } from '../data/foodbridgeData';
import { SafeImage } from './SafeImage';

export function VolunteerSection() {
  const [selectedRoleId, setSelectedRoleId] = useState(VOLUNTEER_ROLES[0].id);
  const [alias, setAlias] = useState('');
  const [availability, setAvailability] = useState('Weekends · Morning (9 AM – 1 PM)');
  const [sampleZone, setSampleZone] = useState(SAMPLE_LOCATIONS[0]);
  const [acknowledge, setAcknowledge] = useState(false);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const selectedRole = VOLUNTEER_ROLES.find((r) => r.id === selectedRoleId) ?? VOLUNTEER_ROLES[0];

  const containsSensitivePattern = (value) =>
    /\S+@\S+\.\S+/.test(value) || /\d{7,}/.test(value.replace(/[\s()-]/g, ''));

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!alias.trim() || alias.trim().length < 2) {
      nextErrors.alias = 'Enter a fictional sample volunteer handle (min 2 characters).';
    } else if (containsSensitivePattern(alias)) {
      nextErrors.alias = 'Use a fictional alias only—do not enter real emails or phone numbers.';
    }
    if (!availability.trim()) {
      nextErrors.availability = 'Select an availability window.';
    }
    if (!acknowledge) {
      nextErrors.acknowledge = 'Please confirm that you understand this is a simulated demonstration.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmittedRecord(null);

    window.setTimeout(() => {
      setSubmittedRecord({
        id: `VOL-${Math.floor(100 + Math.random() * 899)}`,
        alias: alias.trim(),
        roleTitle: selectedRole.title,
        availability,
        zone: sampleZone,
      });
      setIsSubmitting(false);
    }, 550);
  };

  return (
    <section
      id="volunteer"
      aria-labelledby="volunteer-heading"
      className="border-b border-[#17231D]/10 bg-[#FAF8F3] py-12 sm:py-16 dark:border-white/10 dark:bg-[#0B1410]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Intro + Community Photo */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>Volunteer Community</span>
              <span aria-hidden="true">·</span>
              <span>Simulated Participation</span>
            </div>
            <h2
              id="volunteer-heading"
              className="font-display mt-2 max-w-xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              People power the last mile between surplus and support
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#394940] dark:text-[#D1DDD5]">
              Volunteers turn food recovery from an abstract idea into reliable neighborhood
              action. Whether cycling short pickup routes or assisting NGO teams with sorting,
              every role strengthens community food resilience.
            </p>

            {/* Benefits & Community Participation */}
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="flex h-full flex-col rounded-xl border border-[#17231D]/12 bg-white p-4 dark:border-white/12 dark:bg-[#14221B]">
                <HeartHandshake className="h-5 w-5 text-[#1B4332] dark:text-[#A3E635]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  Direct Local Impact
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  Help reduce edible waste within your own neighborhood radius.
                </p>
              </div>
              <div className="flex h-full flex-col rounded-xl border border-[#17231D]/12 bg-white p-4 dark:border-white/12 dark:bg-[#14221B]">
                <Users className="h-5 w-5 text-[#C85A17] dark:text-[#F59E0B]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  Shared Community
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  Collaborate with local kitchens, student groups, and NGOs.
                </p>
              </div>
              <div className="flex h-full flex-col rounded-xl border border-[#17231D]/12 bg-white p-4 dark:border-white/12 dark:bg-[#14221B]">
                <Shield className="h-5 w-5 text-[#1B4332] dark:text-[#A3E635]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  Guided Training
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                  Learn practical food-safety checklists and cold-chain handling.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#17231D]/10 bg-white dark:border-white/10 dark:bg-[#14221B]">
              <SafeImage
                src={MEDIA_ASSETS.volunteerTeam}
                alt="Volunteers in forest green aprons loading insulated food redistribution totes outside a neighborhood center"
                fallbackTitle="Neighborhood Volunteer Distribution Team"
                className="h-80 w-full object-cover sm:h-96 lg:h-full lg:min-h-[380px]"
              />
            </div>
          </div>
        </div>

        {/* Volunteer Roles + Demo Registration Form */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive Roles List */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-2xl font-bold text-[#17231D] dark:text-[#FAF8F3]">
              Explore Volunteer Roles
            </h3>
            <p className="mt-1 text-sm text-[#394940] dark:text-[#C8D6CD]">
              Select a role below to pre-select it in the demonstration registration form.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {VOLUNTEER_ROLES.map((role) => {
                const isSelected = role.id === selectedRoleId;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    aria-pressed={isSelected}
                    className={`flex h-full flex-col rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:focus-visible:outline-[#A3E635] ${
                      isSelected
                        ? 'border-[#1B4332] bg-white ring-1 ring-[#1B4332]/20 dark:border-[#A3E635] dark:bg-[#14221B] dark:ring-[#A3E635]/20'
                        : 'border-[#17231D]/12 bg-white/80 hover:border-[#1B4332]/40 hover:bg-white dark:border-white/12 dark:bg-[#121F19] dark:hover:border-white/25'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2 text-xs text-[#43534A] dark:text-[#B6C7BD]">
                      <span className="font-semibold text-[#C85A17] dark:text-[#F59E0B]">
                        {role.commitment}
                      </span>
                      <span>{isSelected ? 'Selected' : 'Select'}</span>
                    </div>
                    <h4 className="mt-1.5 text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                      {role.title}
                    </h4>
                    <p className="mt-1 text-[13px] font-medium text-[#1B4332] dark:text-[#A3E635]">
                      {role.focus}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-[#394940] dark:text-[#C8D6CD]">
                      {role.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demo Registration Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#17231D]/12 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-white/12 dark:bg-[#14221B]"
          >
            <div className="border-b border-[#17231D]/10 pb-4 dark:border-white/10">
              <h3 className="text-lg font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                Volunteer Registration (Demonstration Only)
              </h3>
              <p className="mt-1 text-xs text-[#617268] dark:text-[#93A49A]">
                Do not enter real personal contact details. No data is stored or transmitted.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="volunteer-alias"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Alias / Display Handle
                </label>
                <input
                  id="volunteer-alias"
                  type="text"
                  value={alias}
                  onChange={(e) => setAlias(e.target.value)}
                  placeholder="e.g. Demo Rider Alex"
                  aria-invalid={Boolean(errors.alias)}
                  aria-describedby={errors.alias ? 'volunteer-alias-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.alias && (
                  <p id="volunteer-alias-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.alias}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="volunteer-role"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Preferred Role
                </label>
                <select
                  id="volunteer-role"
                  value={selectedRoleId}
                  onChange={(e) => setSelectedRoleId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                >
                  {VOLUNTEER_ROLES.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.title} ({role.commitment})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="volunteer-availability"
                    className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                  >
                    Sample Availability
                  </label>
                  <select
                    id="volunteer-availability"
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                  >
                    <option>Weekends · Morning (9 AM – 1 PM)</option>
                    <option>Weekdays · Afternoon (3 PM – 6 PM)</option>
                    <option>Weekdays · Evening (6 PM – 8 PM)</option>
                    <option>Flexible Demo Schedule</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="volunteer-zone"
                    className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                  >
                    Sample Hub Zone
                  </label>
                  <select
                    id="volunteer-zone"
                    value={sampleZone}
                    onChange={(e) => setSampleZone(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                  >
                    {SAMPLE_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#44544B] dark:text-[#B9C8BF]">
                  <input
                    type="checkbox"
                    checked={acknowledge}
                    onChange={(e) => setAcknowledge(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#17231D]/30 accent-[#1B4332] dark:accent-[#D96B27]"
                  />
                  <span>
                    I understand this is a fictional demonstration form and no real volunteer
                    onboarding or personal data collection takes place.
                  </span>
                </label>
                {errors.acknowledge && (
                  <p className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.acknowledge}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1B4332] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143627] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-[#D96B27] dark:hover:bg-[#C25A1B]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Simulating Registration...</span>
                  </>
                ) : (
                  <span>Simulate Volunteer Sign-Up</span>
                )}
              </button>

              <AnimatePresence>
                {submittedRecord && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="rounded-xl border border-[#1B4332]/30 bg-[#1B4332]/8 p-4 dark:border-[#A3E635]/30 dark:bg-[#1B4332]/35"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332] dark:text-[#A3E635]"
                        aria-hidden="true"
                      />
                      <div className="text-xs leading-relaxed text-[#17231D] dark:text-[#EDF3EE]">
                        <p className="font-semibold">
                          Simulated Volunteer Confirmation ({submittedRecord.id})
                        </p>
                        <p className="mt-1 text-[#44544B] dark:text-[#D5E3DA]">
                          Welcome, <strong>{submittedRecord.alias}</strong>! Your sample role{' '}
                          <strong>{submittedRecord.roleTitle}</strong> ({submittedRecord.availability})
                          at {submittedRecord.zone} is confirmed for demonstration preview only.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
