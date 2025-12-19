import { CheckCircleIcon } from '@heroicons/react/20/solid';

const capabilities = [
  {
    title: 'GPU procurement',
    description: 'Secure high-demand inventory with verified channels, compliant paperwork, and escrow options.',
    items: [
      'Verified global supplier network',
      'Negotiated pricing and warranties',
      'Logistics, customs, and delivery',
    ],
  },
  {
    title: 'Cluster architecture',
    description: 'Design the right mix of compute, power, and cooling before you commit capital.',
    items: [
      'Right-size H100, H200, and L40S',
      'Rack, POD, and campus design',
      'Capacity forecasts and roadmap',
    ],
  },
  {
    title: 'Data center access',
    description: 'Match your timeline to available MW without vendor lock-in or opaque contracts.',
    items: [
      'Colocation and build-to-suit',
      'Site selection and negotiation',
      'Lifecycle support for expansion',
    ],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">Services</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Procurement, design, and capacity in one integrated partner.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            GPUNexus runs point on sourcing, architecture, and data-center access so your team focuses on model
            performance, not supply volatility.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <div
              key={capability.title}
              className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8"
            >
              <h3 className="text-2xl font-semibold text-white">{capability.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{capability.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                {capability.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-none text-amber-300" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 h-1 w-12 rounded-full bg-gradient-to-r from-amber-300 to-cyan-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
