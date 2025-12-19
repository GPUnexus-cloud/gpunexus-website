import { BuildingOffice2Icon, EnvelopeIcon, PhoneIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  return (
    <section id="contact" className="relative py-16 lg:py-20">
      <div className="h-full rounded-[28px] border border-white/10 bg-[#0f1720]/80 p-10 shadow-[0_35px_80px_rgba(0,0,0,0.4)]">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">Contact</p>
        <h2 className="mt-4 text-3xl font-semibold text-white">Talk with our sourcing team.</h2>
        <p className="mt-6 text-base leading-7 text-slate-300">
          Share your capacity goals and timing. We will return a tailored sourcing brief within 24 hours.
        </p>
        <dl className="mt-10 space-y-6 text-sm leading-7 text-slate-300">
          <div className="flex gap-x-4">
            <dt className="flex-none">
              <span className="sr-only">Address</span>
              <BuildingOffice2Icon className="h-6 w-6 text-amber-200" aria-hidden="true" />
            </dt>
            <dd>
              888 Mission Street
              <br />
              San Francisco, CA 94103
            </dd>
          </div>
          <div className="flex gap-x-4">
            <dt className="flex-none">
              <span className="sr-only">Telephone</span>
              <PhoneIcon className="h-6 w-6 text-amber-200" aria-hidden="true" />
            </dt>
            <dd>
              <a className="hover:text-white" href="tel:+1-415-555-0199">
                +1 (415) 555-0199
              </a>
            </dd>
          </div>
          <div className="flex gap-x-4">
            <dt className="flex-none">
              <span className="sr-only">Email</span>
              <EnvelopeIcon className="h-6 w-6 text-amber-200" aria-hidden="true" />
            </dt>
            <dd>
              <a className="hover:text-white" href="mailto:hello@gpunexus.ai">
                hello@gpunexus.ai
              </a>
            </dd>
          </div>
        </dl>
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">What to include</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>Preferred GPU model and quantity</li>
            <li>Target deployment date</li>
            <li>Power, cooling, and footprint needs</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
