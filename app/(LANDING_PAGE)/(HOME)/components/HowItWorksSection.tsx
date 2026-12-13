const steps = [
  {
    number: "1",
    title: "Bring your records as they are",
    body: "Upload Excel or CSV, snap a photo of your notebook or receipts, or just say or type a sale. KASU asks before it guesses.",
  },
  {
    number: "2",
    title: "KASU builds your Business Memory",
    body: "It cleans, de-duplicates and sorts everything into products, customers, costs and cash, and remembers your history.",
  },
  {
    number: "3",
    title: "Ask, understand, act",
    body: "See profit, cash and stock at a glance, or ask in plain language. Every answer shows its evidence and how sure KASU is.",
  },
];

const sources = [
  "Excel & CSV",
  "Notebook & receipt photo",
  "WhatsApp",
  "Bank & POS",
  "Voice & text",
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="w-full scroll-mt-20 border-t border-blue-50 bg-[#F9F9F9]"
    >
      <div className="mx-auto flex w-full max-w-[90rem] flex-col items-center px-[clamp(1.25rem,4.23vw,6rem)] py-[clamp(2.5rem,4.23vw,6rem)]">
        {/* Header */}
        <div className="flex w-full max-w-[49.875rem] flex-col items-center gap-[clamp(1.25rem,2.2vw,2rem)] text-center">
          <span className="inline-flex items-center rounded-lg border border-[#E7E7E7] bg-blue-100 px-[clamp(0.75rem,1.11vw,1.25rem)] py-2 text-[clamp(0.8125rem,0.78rem_+_0.14vw,0.9375rem)] leading-5 font-medium tracking-[-0.02em] text-blue-500">
            How it works
          </span>

          <div className="flex flex-col items-center gap-4">
            <h2 className="text-balance text-[clamp(1.75rem,1rem_+_1.67vw,3rem)] leading-[1.2] font-semibold tracking-[-0.02em] text-black">
              Messy records in. Clear answers out
            </h2>
            <p className="text-pretty text-[clamp(1rem,0.75rem_+_0.42vw,1.25rem)] leading-[1.555] tracking-[-0.02em] text-grey-400">
              Traditional software asks you to organise your data first. KASU
              does it for you.
            </p>
          </div>
        </div>

        {/* Steps */}
        <ol className="mt-[clamp(2rem,4.23vw,4.25rem)] grid w-full max-w-[77.8125rem] grid-cols-1 gap-4 lg:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col gap-2 rounded-lg bg-white p-[clamp(1rem,1.67vw,1.75rem)]"
            >
              <span className="flex size-[clamp(1.75rem,2.2vw,2.5rem)] items-center justify-center rounded bg-blue-400 text-[clamp(1rem,0.9rem_+_0.35vw,1.25rem)] leading-none font-medium tracking-[-0.02em] text-white">
                {step.number}
              </span>

              <div className="flex flex-col gap-2">
                <p className="text-[clamp(1rem,0.93rem_+_0.31vw,1.25rem)] leading-[1.555] font-medium tracking-[-0.02em] text-blue-700">
                  {step.title}
                </p>
                <p className="text-[clamp(0.8125rem,0.78rem_+_0.14vw,1rem)] leading-[1.43] tracking-[-0.02em] text-grey-500">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Supported sources */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
          {sources.map((source) => (
            <li
              key={source}
              className="rounded-lg border border-blue-50 bg-white px-[clamp(0.75rem,1.11vw,1.25rem)] py-2 text-[clamp(0.8125rem,0.78rem_+_0.14vw,0.9375rem)] leading-5 font-medium tracking-[-0.02em] text-grey-400"
            >
              {source}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
