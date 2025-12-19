const stats = [
  { label: 'GPU lots cleared', value: '1,300+' },
  { label: 'Average savings', value: '15-20%' },
  { label: 'Data centers brokered', value: '60+' },
  { label: 'Client retention', value: '98%' },
];

export default function Trust() {
  return (
    <section id="proof" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">
              Built for hyperscale buyers
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Trusted by AI companies deploying $50M+ in infrastructure.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-300">
            We align supply, pricing, and capacity while protecting you from gray market exposure.
          </p>
        </div>
        <dl className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 shadow-[0_25px_60px_rgba(0,0,0,0.35)]"
            >
              <dt className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{stat.label}</dt>
              <dd className="mt-4 text-3xl font-semibold text-white">{stat.value}</dd>
              <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-amber-300 to-rose-300" />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
