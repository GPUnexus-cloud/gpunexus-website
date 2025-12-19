export default function Cta() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-r from-[#101826] via-[#121f2f] to-[#0b0f14] px-6 py-16 shadow-[0_40px_90px_rgba(0,0,0,0.45)] sm:px-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl" />
          <div className="absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">Move faster</p>
              <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
                Ready to lock in GPUs and capacity for your next deployment?
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Get a clear plan in days, not weeks. We deliver verified options, pricing, and timelines so you
                can commit with confidence.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="#contact"
                className="rounded-full bg-amber-300 px-7 py-3 text-center text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(245,158,11,0.35)] transition hover:-translate-y-0.5 hover:bg-amber-200"
              >
                Book a consultation
              </a>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Response within 24 hours
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
