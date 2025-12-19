export default function Partners() {
  return (
    <section id="partners" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">Partners</p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              Relationships that keep your pipeline reliable.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-300">
            We maintain direct lines with cloud operators, OEMs, and facility owners so inventory and capacity
            do not bottleneck growth.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {[
            {
              title: 'GPU cloud partners',
              copy: 'CoreWeave, Lambda, FluidStack, Nebius, Run:AI',
            },
            {
              title: 'Data center partners',
              copy: 'Equinix, Digital Realty, CyrusOne, Switch, Iron Mountain',
            },
            {
              title: 'Technology partners',
              copy: 'NVIDIA, AMD, Supermicro, Dell, HPE, Arista',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-white/10 bg-[#0f1720]/80 p-8 shadow-[0_25px_60px_rgba(0,0,0,0.3)]"
            >
              <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-200/80">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.copy}</p>
              <div className="mt-8 h-1 w-10 rounded-full bg-gradient-to-r from-cyan-300 to-amber-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
