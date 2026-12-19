import {PROCESS_STEPS, WHY_CHOOSE_ME} from '../data/portfolioData';

export function WhyProcessSection() {
  return (
    <>
      {/* Why Choose Me */}
      <section className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#0B0F17]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              Working Together
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
              Why Choose Me?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
              Clear expectations, dependable execution, and websites crafted to serve real customers instead of chasing temporary trends.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 border-t border-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-4 dark:border-[#1F2937]">
            {WHY_CHOOSE_ME.map((benefit, index) => (
              <div
                key={benefit.title}
                className="border-b border-[#E5E7EB] py-7 sm:pr-6 lg:border-r lg:px-6 lg:nth-[4n+1]:pl-0 lg:nth-[4n]:border-r-0 lg:nth-[4n]:pr-0 dark:border-[#1F2937]"
              >
                <p className="font-mono text-xs text-[#6B7280] tabular-nums dark:text-[#64748B]">
                  {String(index + 1).padStart(2, '0')}.
                </p>
                <h3 className="font-display mt-3 text-base font-semibold leading-snug text-[#0B0F19] dark:text-[#F8FAFC]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process */}
      <section
        id="process"
        className="border-b border-[#E5E7EB] bg-[#FAFAFB] py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#07090E]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              Step by Step
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
              My Work Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
              A straightforward six-step workflow designed to keep your project transparent, organized, and moving forward on schedule.
            </p>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 dark:border-[#1F2937] dark:bg-[#0F141E]"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]">
                    {step.number}.
                  </span>
                  <h3 className="font-display mt-3 text-lg font-bold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                    {step.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-[#E5E7EB] pt-3.5 text-xs font-medium text-[#6B7280] dark:border-[#1F2937] dark:text-[#94A3B8]">
                  Outcome: {step.outcome}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
