import {useState} from 'react';
import {Check, Pencil, RotateCcw} from 'lucide-react';
import {PLACEHOLDER_TESTIMONIALS} from '../data/portfolioData';
import type {PricingPackage} from '../types/portfolio';

interface PricingTestimonialsSectionProps {
  packages: PricingPackage[];
  onUpdatePrice: (id: string, nextPrice: number) => void;
  onResetPrices: () => void;
  onSelectPackage: (pkg: PricingPackage) => void;
}

function formatINR(amount: number): string {
  const safeAmount = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

export function PricingTestimonialsSection({
  packages,
  onUpdatePrice,
  onResetPrices,
  onSelectPackage,
}: PricingTestimonialsSectionProps) {
  const [editingPrices, setEditingPrices] = useState(false);

  return (
    <>
      {/* Pricing Packages */}
      <section
        id="pricing"
        className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Transparent Starting Rates
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                Website Packages
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                Clear starting options for common website needs. Final pricing depends on your specific project requirements, content, integrations, and timeline.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {editingPrices && (
                <button
                  type="button"
                  onClick={onResetPrices}
                  className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D1D5DB] bg-white px-3 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#F3F4F6] hover:text-[#0B0F19] dark:border-[#334155] dark:bg-[#0F141E] dark:text-[#94A3B8] dark:hover:bg-[#151C29] dark:hover:text-[#F8FAFC]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset Defaults
                </button>
              )}
              <button
                type="button"
                onClick={() => setEditingPrices((prev) => !prev)}
                className={`inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                  editingPrices
                    ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#3B82F6] dark:bg-[#172554]/60 dark:text-[#93C5FD]'
                    : 'border-[#D1D5DB] bg-white text-[#0B0F19] hover:bg-[#F3F4F6] dark:border-[#334155] dark:bg-[#0F141E] dark:text-[#F8FAFC] dark:hover:bg-[#151C29]'
                }`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                {editingPrices ? 'Done Editing' : 'Edit Prices'}
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {packages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors ${
                  pkg.highlighted
                    ? 'border-[#1D4ED8] bg-[#FAFAFB] dark:border-[#3B82F6] dark:bg-[#0F141E]'
                    : 'border-[#E5E7EB] bg-[#FAFAFB] dark:border-[#1F2937] dark:bg-[#0F141E]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                      {pkg.name}
                    </h3>
                    {pkg.highlighted && (
                      <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        Popular choice
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    {pkg.summary}
                  </p>

                  <div className="mt-6 border-y border-[#E5E7EB] py-5 dark:border-[#1F2937]">
                    <p className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
                      Starting at
                    </p>

                    {editingPrices ? (
                      <div className="mt-2 flex items-center gap-2">
                        <span className="font-mono text-lg font-medium text-[#4B5563] dark:text-[#94A3B8]">
                          ₹
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={500}
                          aria-label={`Starting price for ${pkg.name}`}
                          value={pkg.price}
                          onChange={(e) => {
                            const parsed = Number(e.target.value);
                            if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 10000000) {
                              onUpdatePrice(pkg.id, Math.round(parsed));
                            }
                          }}
                          className="font-mono h-10 w-full rounded-lg border border-[#D1D5DB] bg-white px-3 text-xl font-semibold text-[#0B0F19] tabular-nums focus:border-[#1D4ED8] focus:outline-none dark:border-[#334155] dark:bg-[#07090E] dark:text-[#F8FAFC] dark:focus:border-[#3B82F6]"
                        />
                      </div>
                    ) : (
                      <p className="font-display mt-1 text-4xl font-bold tracking-tight text-[#0B0F19] tabular-nums dark:text-[#F8FAFC]">
                        {formatINR(pkg.price)}
                      </p>
                    )}

                    <p className="mt-2 text-xs text-[#6B7280] dark:text-[#64748B]">
                      {pkg.timelineNote}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[#374151] dark:text-[#CBD5E1]">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold transition-colors ${
                    pkg.highlighted
                      ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#3B82F6] dark:text-[#07090E] dark:hover:bg-[#60A5FA]'
                      : 'border border-[#D1D5DB] bg-white text-[#0B0F19] hover:bg-[#F3F4F6] dark:border-[#334155] dark:bg-[#07090E] dark:text-[#F8FAFC] dark:hover:bg-[#151C29]'
                  }`}
                >
                  Choose {pkg.name}
                </button>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs leading-relaxed text-[#6B7280] dark:text-[#94A3B8]">
            Prices shown are editable starting estimates saved in your browser. Domain registration, web hosting, paid plugins, and custom feature requests are quoted separately based on project requirements.
          </p>
        </div>
      </section>

      {/* Testimonials (Explicitly Marked Placeholder Slots) */}
      <section className="border-b border-[#E5E7EB] bg-[#FAFAFB] py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#07090E]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Feedback Slots
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                Client Testimonials
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                These cards are clearly marked placeholder templates reserved for genuine feedback from future clients. No fictional reviews are displayed here.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PLACEHOLDER_TESTIMONIALS.map((item, idx) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-6 dark:border-[#334155] dark:bg-[#0F141E]"
              >
                <div>
                  <p className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#64748B]">
                    Placeholder 0{idx + 1} · {item.projectType}
                  </p>
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#E5E7EB] pt-4 dark:border-[#1F2937]">
                  <p className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                    {item.authorLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B7280] dark:text-[#64748B]">
                    {item.rolePlaceholder}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
