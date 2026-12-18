import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { INITIAL_DEMO_DONATIONS, SAMPLE_LOCATIONS } from '../data/foodbridgeData';

const DONOR_CATEGORIES = [
  'Restaurant / Café',
  'Bakery / Grocer',
  'Catering / Event',
  'Household (Sample)',
];

const FOOD_CATEGORIES = [
  'Prepared Meals',
  'Fresh Produce',
  'Bakery & Dry Goods',
  'Packaged Staples',
];

const STATUS_SEQUENCE = [
  'Pending Review',
  'NGO Approved',
  'Volunteer Assigned',
  'Distributed (Demo)',
];

export function DonateFoodSection() {
  const [donorCategory, setDonorCategory] = useState('Restaurant / Café');
  const [donorLabel, setDonorLabel] = useState('Sample Courtyard Kitchen');
  const [foodCategory, setFoodCategory] = useState('Prepared Meals');
  const [foodItem, setFoodItem] = useState('Unserved Vegetable Pulao & Dal');
  const [quantity, setQuantity] = useState('24 portions');
  const [prepTime, setPrepTime] = useState('12:30');
  const [collectionTime, setCollectionTime] = useState('15:00');
  const [sampleLocation, setSampleLocation] = useState(SAMPLE_LOCATIONS[0]);

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [history, setHistory] = useState(INITIAL_DEMO_DONATIONS);
  const [statusFilter, setStatusFilter] = useState('All');

  const containsSensitivePattern = (value) =>
    /\S+@\S+\.\S+/.test(value) || /\d{7,}/.test(value.replace(/[\s()-]/g, ''));

  const loadSamplePreset = () => {
    setDonorCategory('Bakery / Grocer');
    setDonorLabel('Sunlit Harvest Market (Sample)');
    setFoodCategory('Fresh Produce');
    setFoodItem('Organic Apples, Carrots & Leafy Greens');
    setQuantity('16 kg');
    setPrepTime('09:00');
    setCollectionTime('16:30');
    setSampleLocation(SAMPLE_LOCATIONS[1]);
    setErrors({});
    setConfirmation(null);
  };

  const validate = () => {
    const nextErrors = {};
    if (!donorLabel.trim() || donorLabel.trim().length < 3) {
      nextErrors.donorLabel = 'Enter a fictional sample donor label (min 3 characters).';
    } else if (containsSensitivePattern(donorLabel)) {
      nextErrors.donorLabel = 'Use fictional labels only—avoid entering real emails or phone numbers.';
    }
    if (!foodItem.trim() || foodItem.trim().length < 3) {
      nextErrors.foodItem = 'Describe the sample food item (min 3 characters).';
    } else if (containsSensitivePattern(foodItem)) {
      nextErrors.foodItem = 'Use fictional descriptions only—avoid entering real emails or phone numbers.';
    }
    if (!quantity.trim() || !/\d/.test(quantity)) {
      nextErrors.quantity = 'Provide an estimated sample quantity with a number (e.g., 20 portions or 10 kg).';
    }
    if (!prepTime) {
      nextErrors.prepTime = 'Select a sample preparation time.';
    }
    if (!collectionTime) {
      nextErrors.collectionTime = 'Select a preferred sample collection time.';
    } else if (prepTime && collectionTime <= prepTime) {
      nextErrors.collectionTime = 'Preferred collection time should be later than preparation time.';
    }
    if (!sampleLocation) {
      nextErrors.sampleLocation = 'Select a sample demonstration zone.';
    }
    return nextErrors;
  };

  const formatTimeLabel = (time24) => {
    if (!time24 || !time24.includes(':')) return time24;
    const [hStr, mStr] = time24.split(':');
    const hour = Number(hStr);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;
    return `${hour12}:${mStr} ${suffix}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    setConfirmation(null);

    window.setTimeout(() => {
      const newEntry = {
        id: `DEMO-${Math.floor(411 + Math.random() * 500)}`,
        donorCategory,
        donorLabel: donorLabel.trim(),
        foodCategory,
        foodItem: foodItem.trim(),
        quantity: quantity.trim(),
        prepTime: formatTimeLabel(prepTime),
        collectionTime: formatTimeLabel(collectionTime),
        sampleLocation,
        status: 'Pending Review',
        createdAtLabel: 'Simulated · Just now',
      };

      setHistory((prev) => [newEntry, ...prev]);
      setConfirmation(newEntry);
      setIsSubmitting(false);
    }, 600);
  };

  const advanceDemoStatus = (id) => {
    setHistory((prev) =>
      prev.map((entry) => {
        if (entry.id !== id) return entry;
        const idx = STATUS_SEQUENCE.indexOf(entry.status);
        const nextStatus = STATUS_SEQUENCE[(idx + 1) % STATUS_SEQUENCE.length];
        return { ...entry, status: nextStatus };
      })
    );
  };

  return (
    <section
      id="donate"
      aria-labelledby="donate-heading"
      className="border-b border-[#17231D]/10 bg-white py-12 sm:py-16 dark:border-white/10 dark:bg-[#0F1A14]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>Donate Food</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Demonstration Form</span>
            </div>
            <h2
              id="donate-heading"
              className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              Simulate logging a surplus food donation
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#394940] sm:text-base dark:text-[#D1DDD5]">
              Explore how donors submit surplus food details for NGO verification.
              Use fictional sample data only—do not enter real personal information,
              home addresses, or payment details.
            </p>
          </div>

          <button
            type="button"
            onClick={loadSamplePreset}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-[#17231D]/15 bg-[#FAF8F3] px-4 py-2 text-sm font-medium text-[#17231D] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] lg:self-auto dark:border-white/15 dark:bg-[#14221B] dark:text-[#EDF3EE] dark:hover:bg-[#1C2F26]"
          >
            <Sparkles className="h-4 w-4 text-[#D96B27]" aria-hidden="true" />
            <span>Load Sample Preset</span>
          </button>
        </div>

        {/* Form + Live Preview Split */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#17231D]/12 bg-[#FAF8F3] p-6 sm:p-8 lg:col-span-7 dark:border-white/12 dark:bg-[#14221B]"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[#17231D]/10 pb-4 dark:border-white/10">
              <h3 className="text-lg font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                Surplus Food Details (Sample Only)
              </h3>
              <span className="text-xs font-medium text-[#617268] dark:text-[#93A49A]">
                Client-side simulation
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {/* Donor Category */}
              <div>
                <label
                  htmlFor="donor-category"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Donor Category
                </label>
                <select
                  id="donor-category"
                  value={donorCategory}
                  onChange={(e) => setDonorCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE] dark:focus:border-[#A3E635]"
                >
                  {DONOR_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sample Donor Label */}
              <div>
                <label
                  htmlFor="donor-label"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Donor Label
                </label>
                <input
                  id="donor-label"
                  type="text"
                  value={donorLabel}
                  onChange={(e) => setDonorLabel(e.target.value)}
                  placeholder="e.g. Sample Courtyard Kitchen"
                  aria-invalid={Boolean(errors.donorLabel)}
                  aria-describedby={errors.donorLabel ? 'donor-label-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.donorLabel && (
                  <p id="donor-label-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.donorLabel}
                  </p>
                )}
              </div>

              {/* Food Category */}
              <div>
                <label
                  htmlFor="food-category"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Food Category
                </label>
                <select
                  id="food-category"
                  value={foodCategory}
                  onChange={(e) => setFoodCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                >
                  {FOOD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Estimated Quantity */}
              <div>
                <label
                  htmlFor="estimated-quantity"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Estimated Quantity
                </label>
                <input
                  id="estimated-quantity"
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="e.g. 24 portions or 12 kg"
                  aria-invalid={Boolean(errors.quantity)}
                  aria-describedby={errors.quantity ? 'quantity-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.quantity && (
                  <p id="quantity-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.quantity}
                  </p>
                )}
              </div>

              {/* Sample Food Description */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="food-item"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Food Description
                </label>
                <input
                  id="food-item"
                  type="text"
                  value={foodItem}
                  onChange={(e) => setFoodItem(e.target.value)}
                  placeholder="e.g. Unserved Vegetable Pulao & Dal"
                  aria-invalid={Boolean(errors.foodItem)}
                  aria-describedby={errors.foodItem ? 'food-item-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.foodItem && (
                  <p id="food-item-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.foodItem}
                  </p>
                )}
              </div>

              {/* Preparation Time */}
              <div>
                <label
                  htmlFor="prep-time"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Preparation Time
                </label>
                <input
                  id="prep-time"
                  type="time"
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  aria-invalid={Boolean(errors.prepTime)}
                  aria-describedby={errors.prepTime ? 'prep-time-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.prepTime && (
                  <p id="prep-time-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.prepTime}
                  </p>
                )}
              </div>

              {/* Preferred Collection Time */}
              <div>
                <label
                  htmlFor="collection-time"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Preferred Collection Time
                </label>
                <input
                  id="collection-time"
                  type="time"
                  value={collectionTime}
                  onChange={(e) => setCollectionTime(e.target.value)}
                  aria-invalid={Boolean(errors.collectionTime)}
                  aria-describedby={errors.collectionTime ? 'collection-time-error' : undefined}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                />
                {errors.collectionTime && (
                  <p id="collection-time-error" className="mt-1 text-xs text-red-700 dark:text-red-400">
                    {errors.collectionTime}
                  </p>
                )}
              </div>

              {/* Sample Location */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="sample-location"
                  className="block text-sm font-medium text-[#17231D] dark:text-[#EDF3EE]"
                >
                  Sample Location (Fictional Demo Zones)
                </label>
                <select
                  id="sample-location"
                  value={sampleLocation}
                  onChange={(e) => setSampleLocation(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#17231D]/20 bg-white px-3.5 py-2.5 text-sm text-[#17231D] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20 dark:border-white/20 dark:bg-[#0B1410] dark:text-[#EDF3EE]"
                >
                  {SAMPLE_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#17231D]/10 pt-5 dark:border-white/10">
              <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                Simulated locally in your browser. No real data is transmitted.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B4332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#143627] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:bg-[#D96B27] dark:hover:bg-[#C25A1B]"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Simulating Submission...</span>
                  </>
                ) : (
                  <span>Submit Sample Donation</span>
                )}
              </button>
            </div>
          </form>

          {/* Right Live Preview & Safety Notice */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Live Preview Card */}
            <div className="rounded-2xl border border-[#17231D]/12 bg-white p-6 dark:border-white/12 dark:bg-[#14221B]">
              <div className="flex items-center justify-between border-b border-[#17231D]/10 pb-3 dark:border-white/10">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1B4332] dark:text-[#A3E635]">
                  Live Submission Preview
                </h3>
                <span className="text-xs text-[#617268] dark:text-[#93A49A]">
                  Draft Summary
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                    {donorCategory}
                  </p>
                  <p className="text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                    {donorLabel.trim() || 'Sample Donor Label'}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF8F3] p-4 dark:bg-[#0B1410]">
                  <p className="text-xs font-medium text-[#D96B27] dark:text-[#F59E0B]">
                    {foodCategory}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#17231D] dark:text-[#EDF3EE]">
                    {foodItem.trim() || 'Sample Food Item'}
                  </p>
                  <p className="font-mono-tabular mt-1 text-sm text-[#44544B] dark:text-[#B9C8BF]">
                    Estimated Quantity: {quantity.trim() || '—'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-[#44544B] dark:text-[#B9C8BF]">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#1B4332] dark:text-[#A3E635]" aria-hidden="true" />
                    <span>Prep: {formatTimeLabel(prepTime) || '—'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#D96B27]" aria-hidden="true" />
                    <span>Pickup: {formatTimeLabel(collectionTime) || '—'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs text-[#44544B] dark:text-[#B9C8BF]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1B4332] dark:text-[#A3E635]" aria-hidden="true" />
                  <span>{sampleLocation}</span>
                </div>
              </div>
            </div>

            {/* Simulated Confirmation Banner */}
            <AnimatePresence>
              {confirmation && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className="rounded-2xl border border-[#1B4332]/30 bg-[#1B4332]/8 p-5 dark:border-[#A3E635]/30 dark:bg-[#1B4332]/40"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1B4332] dark:text-[#A3E635]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                        Simulated Donation Logged ({confirmation.id})
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#44544B] dark:text-[#D5E3DA]">
                        Your sample entry for <strong>{confirmation.quantity}</strong> of{' '}
                        <strong>{confirmation.foodItem}</strong> has been added to the
                        demonstration log below with status{' '}
                        <strong>Pending Review</strong>. No external transmission occurred.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Food Safety Notice */}
            <div className="rounded-2xl border border-[#D96B27]/35 bg-[#D96B27]/8 p-5 dark:border-[#F59E0B]/35 dark:bg-[#D96B27]/14">
              <div className="flex items-start gap-3">
                <ShieldAlert
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#C85A17] dark:text-[#F59E0B]"
                  aria-hidden="true"
                />
                <div>
                  <h4 className="text-sm font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                    Food Safety &amp; Partner Approval Notice
                  </h4>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#394940] dark:text-[#D1DDD5]">
                    Real-world food donations require strict hygiene checks, verified
                    preparation timestamps, safe temperature maintenance, allergen labeling,
                    and formal approval from qualified NGO food-safety partners prior to
                    collection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Donation History Log */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#17231D]/12 bg-[#FAF8F3] dark:border-white/12 dark:bg-[#14221B]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#17231D]/10 px-6 py-4 dark:border-white/10">
            <div>
              <h3 className="text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                Sample Donation Log (Demonstration Queue)
              </h3>
              <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                Click &ldquo;Advance Status&rdquo; on any row to simulate NGO review and volunteer dispatch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-[#617268] dark:text-[#93A49A]">
                <AlertTriangle className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
                <span>Fictional Sample Records</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHistory(INITIAL_DEMO_DONATIONS);
                  setStatusFilter('All');
                  setConfirmation(null);
                }}
                className="min-h-[32px] shrink-0 whitespace-nowrap rounded-lg border border-[#17231D]/15 bg-white px-3 py-1 text-xs font-medium text-[#17231D] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/15 dark:bg-[#0B1410] dark:text-[#EDF3EE] dark:hover:bg-[#1E3128]"
              >
                Reset Queue
              </button>
            </div>
          </div>

          {/* Status Filter Bar */}
          <div
            role="group"
            aria-label="Filter sample donations by status"
            className="flex flex-wrap gap-1.5 border-b border-[#17231D]/8 bg-white/50 px-6 py-2.5 dark:border-white/8 dark:bg-[#0B1410]/40"
          >
            {['All', ...STATUS_SEQUENCE].map((statusOption) => {
              const active = statusFilter === statusOption;
              return (
                <button
                  key={statusOption}
                  type="button"
                  onClick={() => setStatusFilter(statusOption)}
                  aria-pressed={active}
                  className={`min-h-[32px] shrink-0 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                    active
                      ? 'bg-[#1B4332] text-white dark:bg-[#D96B27]'
                      : 'text-[#44544B] hover:bg-white hover:text-[#17231D] dark:text-[#B9C8BF] dark:hover:bg-[#14221B] dark:hover:text-white'
                  }`}
                >
                  {statusOption}
                </button>
              );
            })}
          </div>

          {(() => {
            const filteredHistory =
              statusFilter === 'All'
                ? history
                : history.filter((item) => item.status === statusFilter);

            if (filteredHistory.length === 0) {
              return (
                <div className="px-6 py-10 text-center">
                  <p className="text-sm font-medium text-[#17231D] dark:text-[#FAF8F3]">
                    No sample entries currently in &ldquo;{statusFilter}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#617268] dark:text-[#93A49A]">
                    Advance a record&apos;s status or switch back to &ldquo;All&rdquo; to view every demonstration entry.
                  </p>
                </div>
              );
            }

            return (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#17231D]/10 bg-white/70 text-xs font-semibold uppercase tracking-wider text-[#44544B] dark:border-white/10 dark:bg-[#0B1410]/60 dark:text-[#A8B8AF]">
                      <th className="px-5 py-3">Sample ID</th>
                      <th className="px-5 py-3">Donor &amp; Category</th>
                      <th className="px-5 py-3">Food Item</th>
                      <th className="px-5 py-3">Quantity</th>
                      <th className="px-5 py-3">Collection Window</th>
                      <th className="px-5 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Demo Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#17231D]/8 dark:divide-white/8">
                    {filteredHistory.map((entry) => (
                      <tr
                        key={entry.id}
                        className="transition-colors hover:bg-white/70 dark:hover:bg-[#1B2B23]/60"
                      >
                        <td className="font-mono-tabular px-5 py-3.5 text-xs font-medium text-[#17231D] dark:text-[#EDF3EE]">
                          {entry.id}
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="font-medium text-[#17231D] dark:text-[#FAF8F3]">
                            {entry.donorLabel}
                          </p>
                          <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                            {entry.donorCategory}
                          </p>
                        </td>
                        <td className="px-5 py-3.5">
                          <p className="text-[#17231D] dark:text-[#EDF3EE]">{entry.foodItem}</p>
                          <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                            {entry.foodCategory}
                          </p>
                        </td>
                        <td className="font-mono-tabular px-5 py-3.5 font-medium text-[#17231D] dark:text-[#EDF3EE]">
                          {entry.quantity}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#44544B] dark:text-[#B9C8BF]">
                          {entry.collectionTime}
                        </td>
                        <td className="px-5 py-3.5">
                          <span
                            className={`text-xs font-semibold ${
                              entry.status === 'Distributed (Demo)'
                                ? 'text-[#1B4332] dark:text-[#A3E635]'
                                : entry.status === 'NGO Approved' || entry.status === 'Volunteer Assigned'
                                ? 'text-[#2D6A4F] dark:text-[#6EE7B7]'
                                : 'text-[#D96B27] dark:text-[#F59E0B]'
                            }`}
                          >
                            {entry.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => advanceDemoStatus(entry.id)}
                            className="inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#17231D]/15 bg-white px-3 py-1.5 text-xs font-medium text-[#17231D] transition-colors hover:bg-[#EFECE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] dark:border-white/15 dark:bg-[#0B1410] dark:text-[#EDF3EE] dark:hover:bg-[#1E3128]"
                          >
                            <RefreshCw className="h-3 w-3" aria-hidden="true" />
                            <span>Advance Status</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
