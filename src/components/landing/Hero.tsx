export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-10 top-24 h-48 w-48 rounded-full bg-amber-300/20 blur-3xl" />
        <div className="absolute right-10 top-20 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-rose-300/10 blur-3xl" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 pb-24 pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:pb-32">
        <div className="fade-up">
          <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/80">
            Gpu brokerage for AI scale
          </p>
          <h1 className="mt-8 text-4xl font-semibold leading-tight text-white sm:text-6xl">
            Power dense AI clusters without the procurement chaos.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            GPUNexus aligns sourcing, pricing, and data-center capacity so your team can deploy faster with
            less risk. We operate globally with verified channels and rapid logistics.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(245,158,11,0.35)] transition hover:-translate-y-0.5 hover:bg-amber-200"
            >
              Schedule a strategy call
            </a>
            <a
              href="#expertise"
              className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200/80 transition hover:text-white"
            >
              View services
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-4 text-sm text-slate-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">NVIDIA H100 and H200</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">HGX, DGX, and clusters</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Colocation to 50+ MW</span>
          </div>
        </div>
        <div className="fade-up-delayed">
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 shadow-[0_40px_80px_rgba(0,0,0,0.45)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-200/70">
                  Live sourcing desk
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Spot inventory map</h2>
              </div>
              <span className="float-slow rounded-full border border-amber-300/40 bg-amber-300/20 px-3 py-1 text-xs font-semibold text-amber-200">
                Updated hourly
              </span>
            </div>
            <div className="mt-8 grid gap-4">
              {[
                { label: 'Verified channels', value: '180+ suppliers' },
                { label: 'Lead time window', value: '2-6 weeks' },
                { label: 'Price delta managed', value: '12-18%' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b0f14]/80 px-4 py-3"
                >
                  <span className="text-sm text-slate-300">{item.label}</span>
                  <span className="text-base font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Pipeline coverage</p>
              <div className="mt-3 h-2 w-full rounded-full bg-white/10">
                <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-amber-300 to-rose-300" />
              </div>
              <p className="mt-3 text-sm text-slate-300">
                $620M+ in GPU infrastructure sourced in the last 12 months.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
