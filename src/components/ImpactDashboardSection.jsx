import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Info } from 'lucide-react';
import { IMPACT_SERIES } from '../data/foodbridgeData';

function AnimatedCounter({ target, suffix = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const startValue = displayValue;
    const duration = 450;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(startValue + (target - startValue) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, prefersReducedMotion]);

  return (
    <span className="font-mono-tabular">
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

const TIMEFRAMES = [
  { key: '7d', label: '7 Days' },
  { key: '30d', label: '30 Days' },
  { key: '90d', label: 'Quarterly' },
];

const CATEGORIES = [
  'All',
  'Prepared Meals',
  'Fresh Produce',
  'Bakery & Dry Goods',
];

export function ImpactDashboardSection() {
  const [timeframe, setTimeframe] = useState('30d');
  const [category, setCategory] = useState('All');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const activeData = IMPACT_SERIES[timeframe][category];
  const trend = activeData.trend;
  const maxMeals = Math.max(...trend.map((d) => d.meals), 1);

  // Build SVG coordinates for area/line chart (viewBox 640 x 226)
  const chartWidth = 640;
  const chartHeight = 200;
  const padX = 44;
  const padY = 24;
  const usableW = chartWidth - padX * 2;
  const usableH = chartHeight - padY * 2;

  const points = trend.map((item, idx) => {
    const x =
      trend.length === 1
        ? padX + usableW / 2
        : padX + (idx / (trend.length - 1)) * usableW;
    const y = padY + usableH - (item.meals / (maxMeals * 1.12)) * usableH;
    return { x, y, ...item };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padY + usableH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padY + usableH).toFixed(1)} Z`
      : '';

  const inspectedPoint = hoveredIdx !== null && points[hoveredIdx] ? points[hoveredIdx] : points[points.length - 1];

  return (
    <section
      id="impact"
      aria-labelledby="impact-heading"
      className="border-b border-[#17231D]/10 bg-[#FAF8F3] py-12 sm:py-16 dark:border-white/10 dark:bg-[#0B1410]"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Controls */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C85A17] dark:text-[#F59E0B]">
              <span>Impact Dashboard</span>
              <span aria-hidden="true">·</span>
              <span>Sample Demonstration Data Only</span>
            </div>
            <h2
              id="impact-heading"
              className="font-display mt-2 max-w-2xl text-3xl font-bold tracking-tight text-[#17231D] [text-wrap:balance] sm:text-4xl dark:text-[#FAF8F3]"
            >
              Illustrative redistribution &amp; waste reduction metrics
            </h2>
          </div>

          {/* Timeframe Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Select demonstration timeframe"
              className="inline-flex rounded-lg border border-[#17231D]/12 bg-white p-1 dark:border-white/12 dark:bg-[#14221B]"
            >
              {TIMEFRAMES.map((tf) => {
                const active = timeframe === tf.key;
                return (
                  <button
                    key={tf.key}
                    type="button"
                    onClick={() => {
                      setTimeframe(tf.key);
                      setHoveredIdx(null);
                    }}
                    aria-pressed={active}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      active
                        ? 'bg-[#1B4332] text-white dark:bg-[#D96B27]'
                        : 'text-[#44544B] hover:text-[#17231D] dark:text-[#B9C8BF] dark:hover:text-white'
                    }`}
                  >
                    {tf.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Filter metrics by food category"
            className="flex flex-wrap gap-1.5 rounded-lg border border-[#17231D]/10 bg-white/80 p-1 dark:border-white/10 dark:bg-[#14221B]"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setHoveredIdx(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                    active
                      ? 'bg-[#17231D] text-white dark:bg-[#A3E635] dark:text-[#0B1410]'
                      : 'text-[#44544B] hover:text-[#17231D] dark:text-[#B9C8BF] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 text-xs text-[#43534A] dark:text-[#B6C7BD]">
            <Info className="h-3.5 w-3.5 shrink-0 text-[#C85A17]" aria-hidden="true" />
            <span>Every figure below is sample demonstration data, not real-world performance.</span>
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#17231D]/12 bg-white p-5 dark:border-white/12 dark:bg-[#14221B]">
            <p className="text-[13px] font-medium text-[#43534A] dark:text-[#B6C7BD]">
              Meals Redistributed
            </p>
            <p className="mt-2 text-3xl font-bold text-[#1B4332] dark:text-[#A3E635]">
              <AnimatedCounter target={activeData.meals} />
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#2D6A4F] dark:text-[#6EE7B7]">
              {activeData.deltaLabel}
            </p>
          </div>

          <div className="rounded-2xl border border-[#17231D]/12 bg-white p-5 dark:border-white/12 dark:bg-[#14221B]">
            <p className="text-[13px] font-medium text-[#43534A] dark:text-[#B6C7BD]">
              Food Waste Reduced
            </p>
            <p className="mt-2 text-3xl font-bold text-[#17231D] dark:text-[#FAF8F3]">
              <AnimatedCounter target={activeData.wasteKg} suffix=" kg" />
            </p>
            <p className="mt-1.5 text-xs text-[#43534A] dark:text-[#B6C7BD]">
              Estimated edible surplus diverted
            </p>
          </div>

          <div className="rounded-2xl border border-[#17231D]/12 bg-white p-5 dark:border-white/12 dark:bg-[#14221B]">
            <p className="text-[13px] font-medium text-[#43534A] dark:text-[#B6C7BD]">
              Volunteers Involved
            </p>
            <p className="mt-2 text-3xl font-bold text-[#17231D] dark:text-[#FAF8F3]">
              <AnimatedCounter target={activeData.volunteers} />
            </p>
            <p className="mt-1.5 text-xs text-[#43534A] dark:text-[#B6C7BD]">
              Illustrative active courier &amp; hub roster
            </p>
          </div>

          <div className="rounded-2xl border border-[#17231D]/12 bg-white p-5 dark:border-white/12 dark:bg-[#14221B]">
            <p className="text-[13px] font-medium text-[#43534A] dark:text-[#B6C7BD]">
              Community Partners
            </p>
            <p className="mt-2 text-3xl font-bold text-[#C85A17] dark:text-[#F59E0B]">
              <AnimatedCounter target={activeData.partners} />
            </p>
            <p className="mt-1.5 text-xs text-[#43534A] dark:text-[#B6C7BD]">
              Fictional kitchens, NGOs &amp; pantries
            </p>
          </div>
        </div>

        {/* Interactive Trend Chart + Category Progress Indicators */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Interactive SVG Area/Line Chart */}
          <div className="rounded-2xl border border-[#17231D]/10 bg-white p-6 lg:col-span-8 dark:border-white/10 dark:bg-[#14221B]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#17231D]/10 pb-4 dark:border-white/10">
              <div>
                <h3 className="text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                  Illustrative Redistribution Trend ({category})
                </h3>
                <p className="text-xs text-[#617268] dark:text-[#93A49A]">
                  Hover or select any data point to inspect sample period output
                </p>
              </div>
              {inspectedPoint && (
                <div className="rounded-lg bg-[#FAF8F3] px-3 py-1.5 text-xs dark:bg-[#0B1410]">
                  <span className="font-semibold text-[#17231D] dark:text-[#FAF8F3]">
                    {inspectedPoint.label}:
                  </span>{' '}
                  <span className="font-mono-tabular font-semibold text-[#1B4332] dark:text-[#A3E635]">
                    {inspectedPoint.meals.toLocaleString()} meals
                  </span>{' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono-tabular text-[#D96B27] dark:text-[#F59E0B]">
                    {inspectedPoint.wasteKg.toLocaleString()} kg
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 w-full">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight + 26}`}
                role="img"
                aria-label="Illustrative food redistribution trend chart"
                className="h-auto w-full"
              >
                <defs>
                  <linearGradient
                    id="foodbridgeAreaGrad"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                    className="text-[#1B4332] dark:text-[#A3E635]"
                  >
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.24" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Guide Lines & Y-Axis Scale */}
                {[0.25, 0.5, 0.75, 1].map((ratio) => {
                  const yPos = padY + usableH - ratio * usableH;
                  const axisVal = Math.round(maxMeals * 1.12 * ratio);
                  return (
                    <g key={ratio}>
                      <line
                        x1={padX}
                        y1={yPos}
                        x2={chartWidth - padX}
                        y2={yPos}
                        stroke="currentColor"
                        strokeDasharray="3 3"
                        className="text-[#17231D]/10 dark:text-white/10"
                      />
                      {(ratio === 0.5 || ratio === 1) && (
                        <text
                          x={padX - 8}
                          y={yPos + 4}
                          textAnchor="end"
                          className="fill-[#617268] text-[10px] font-medium tabular-nums dark:fill-[#93A49A]"
                        >
                          {axisVal.toLocaleString()}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Area Fill */}
                {areaPath && (
                  <motion.path
                    key={`${timeframe}-${category}-area`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    d={areaPath}
                    fill="url(#foodbridgeAreaGrad)"
                  />
                )}

                {/* Trend Line */}
                {linePath && (
                  <motion.path
                    key={`${timeframe}-${category}-line`}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    d={linePath}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-[#1B4332] dark:text-[#A3E635]"
                  />
                )}

                {/* Interactive Data Points */}
                {points.map((pt, idx) => {
                  const isInspected =
                    hoveredIdx === idx || (hoveredIdx === null && idx === points.length - 1);
                  return (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isInspected ? 6 : 4}
                        className={
                          isInspected
                            ? 'fill-[#D96B27] stroke-white dark:stroke-[#0B1410]'
                            : 'fill-[#1B4332] stroke-white dark:fill-[#A3E635] dark:stroke-[#0B1410]'
                        }
                        strokeWidth="2"
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="18"
                        fill="transparent"
                        className="cursor-pointer"
                        tabIndex={0}
                        role="button"
                        aria-label={`${pt.label}: ${pt.meals} sample meals, ${pt.wasteKg} kg`}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        onClick={() => setHoveredIdx(idx)}
                      />
                      <text
                        x={pt.x}
                        y={chartHeight + 10}
                        textAnchor="middle"
                        className="fill-[#617268] text-[11px] font-medium dark:fill-[#93A49A]"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Breakdown Progress Indicators */}
          <div className="rounded-2xl border border-[#17231D]/10 bg-white p-6 lg:col-span-4 dark:border-white/10 dark:bg-[#14221B]">
            <h3 className="text-base font-semibold text-[#17231D] dark:text-[#FAF8F3]">
              Sample Share by Source
            </h3>
            <p className="mt-1 text-xs text-[#617268] dark:text-[#93A49A]">
              Illustrative distribution across {category.toLowerCase()}
            </p>

            <div className="mt-6 space-y-5">
              {activeData.breakdown.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-[#17231D] dark:text-[#EDF3EE]">{item.label}</span>
                    <span className="font-mono-tabular text-[#44544B] dark:text-[#B9C8BF]">
                      {item.kg.toLocaleString()} kg ({item.percent}%)
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF8F3] dark:bg-[#0B1410]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percent}%` }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full rounded-full bg-[#1B4332] dark:bg-[#A3E635]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
