"use client";

import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { SiNvidia } from 'react-icons/si';

const navigation = [
  { name: 'Services', href: '#expertise' },
  { name: 'Partners', href: '#partners' },
  { name: 'Proof', href: '#proof' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav
          className="mt-4 flex items-center justify-between rounded-full border border-white/10 bg-[#0b0f14]/80 px-6 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur"
          aria-label="Global"
        >
        <div className="flex lg:flex-1">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/40">
              <SiNvidia className="h-5 w-5" />
            </span>
            <span className="text-xl font-semibold tracking-tight text-white">
              GPUNexus<span className="text-amber-300">.ai</span>
            </span>
          </a>
        </div>
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-slate-200"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
        <div className="hidden items-center gap-x-10 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-200/80 transition hover:text-white"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-amber-300 px-5 py-2 text-sm font-semibold text-slate-950 shadow-[0_12px_30px_rgba(245,158,11,0.35)] transition hover:-translate-y-0.5 hover:bg-amber-200"
          >
            Request a brief
          </a>
        </div>
        </nav>
      </div>
      <Dialog as="div" className="lg:hidden" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
        <div className="fixed inset-0 z-50" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#0b0f14] px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-white/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5 text-amber-300">
              <span className="sr-only">GPUNexus.ai</span>
              <SiNvidia className="h-8 w-8" />
            </a>
            <button
              type="button"
              className="-m-2.5 rounded-md p-2.5 text-slate-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/25">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-white hover:bg-white/10"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  className="mt-4 block rounded-full bg-amber-300 px-4 py-2 text-center text-sm font-semibold text-slate-950"
                >
                  Request a brief
                </a>
              </div>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}
