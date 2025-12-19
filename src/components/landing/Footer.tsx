const footerNavigation = {
  solutions: [
    { name: 'GPU procurement', href: '#expertise' },
    { name: 'Cluster design', href: '#expertise' },
    { name: 'Data center access', href: '#partners' },
    { name: 'Managed logistics', href: '#contact' },
  ],
  support: [
    { name: 'How we work', href: '#expertise' },
    { name: 'Supplier vetting', href: '#partners' },
    { name: 'Security reviews', href: '#contact' },
    { name: 'Response SLA', href: '#contact' },
  ],
  company: [
    { name: 'About', href: '#expertise' },
    { name: 'Leadership', href: '#expertise' },
    { name: 'Partners', href: '#partners' },
    { name: 'Contact', href: '#contact' },
  ],
  legal: [
    { name: 'Privacy', href: '#' },
    { name: 'Terms', href: '#' },
    { name: 'Compliance', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0f14]" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8 lg:py-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-white">GPUNexus.ai</h3>
            <p className="text-sm text-slate-300">
              Strategic GPU brokerage and data-center infrastructure for ambitious AI teams.
            </p>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs uppercase tracking-[0.3em] text-slate-400">
              Building trusted AI supply lines
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Solutions</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNavigation.solutions.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-slate-300 hover:text-white">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Support</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNavigation.support.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-slate-300 hover:text-white">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Company</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNavigation.company.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-slate-300 hover:text-white">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">Legal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  {footerNavigation.legal.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-sm leading-6 text-slate-300 hover:text-white">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
          <p className="text-xs leading-5 text-slate-400">&copy; 2024 GPUNexus.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
