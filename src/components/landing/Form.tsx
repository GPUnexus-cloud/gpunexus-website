"use client";

import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { Switch } from '@headlessui/react';

function classNames(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Form() {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="relative py-16 lg:py-20">
      <div className="h-full rounded-[28px] border border-white/10 bg-white/5 p-10 shadow-[0_35px_80px_rgba(0,0,0,0.4)]">
        <div className="text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-amber-200/80">Send a request</p>
          <h2 className="mt-4 text-3xl font-semibold text-white">Schedule a GPU sourcing brief.</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Share the details that matter most. We will respond within 24 hours with verified options.
          </p>
        </div>
        <form action="#" method="POST" className="mt-10">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="block text-sm font-semibold leading-6 text-white">
              First name
            </label>
            <div className="mt-2.5">
              <input
                type="text"
                name="first-name"
                id="first-name"
                autoComplete="given-name"
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 px-3.5 py-2 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div>
            <label htmlFor="last-name" className="block text-sm font-semibold leading-6 text-white">
              Last name
            </label>
            <div className="mt-2.5">
              <input
                type="text"
                name="last-name"
                id="last-name"
                autoComplete="family-name"
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 px-3.5 py-2 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="company" className="block text-sm font-semibold leading-6 text-white">
              Company
            </label>
            <div className="mt-2.5">
              <input
                type="text"
                name="company"
                id="company"
                autoComplete="organization"
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 px-3.5 py-2 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="email" className="block text-sm font-semibold leading-6 text-white">
              Email
            </label>
            <div className="mt-2.5">
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 px-3.5 py-2 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="phone-number" className="block text-sm font-semibold leading-6 text-white">
              Phone number
            </label>
            <div className="relative mt-2.5">
              <div className="absolute inset-y-0 left-0 flex items-center">
                <label htmlFor="country" className="sr-only">
                  Country
                </label>
                <select
                  id="country"
                  name="country"
                  className="h-full rounded-xl border-0 bg-transparent bg-none py-0 pl-4 pr-9 text-slate-400 focus:ring-2 focus:ring-inset focus:ring-amber-300 sm:text-sm"
                >
                  <option>US</option>
                  <option>CA</option>
                  <option>EU</option>
                </select>
                <ChevronDownIcon
                  className="pointer-events-none absolute right-3 top-0 h-full w-5 text-slate-400"
                  aria-hidden="true"
                />
              </div>
              <input
                type="tel"
                name="phone-number"
                id="phone-number"
                autoComplete="tel"
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 py-2 pl-20 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
              />
            </div>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-white">
              Message
            </label>
            <div className="mt-2.5">
              <textarea
                name="message"
                id="message"
                rows={4}
                className="block w-full rounded-xl border border-white/10 bg-[#0b0f14]/80 px-3.5 py-2 text-white shadow-sm focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/30 sm:text-sm sm:leading-6"
                defaultValue={''}
              />
            </div>
          </div>
          <Switch.Group as="div" className="flex gap-x-4 sm:col-span-2">
            <div className="flex h-6 items-center">
              <Switch
                checked={agreed}
                onChange={setAgreed}
                className={classNames(
                  agreed ? 'bg-amber-300' : 'bg-white/20',
                  'flex w-8 flex-none cursor-pointer rounded-full p-px ring-1 ring-inset ring-white/10 transition-colors duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300'
                )}
              >
                <span className="sr-only">Agree to policies</span>
                <span
                  aria-hidden="true"
                  className={classNames(
                    agreed ? 'translate-x-3.5' : 'translate-x-0',
                    'h-4 w-4 transform rounded-full bg-white shadow-sm ring-1 ring-gray-900/5 transition duration-200 ease-in-out'
                  )}
                />
              </Switch>
            </div>
            <Switch.Label className="text-sm leading-6 text-slate-400">
              By selecting this, you agree to our{' '}
              <a href="#" className="font-semibold text-amber-300">
                privacy&nbsp;policy
              </a>
              .
            </Switch.Label>
          </Switch.Group>
        </div>
          <div className="mt-10 flex flex-col gap-3">
            <button
              type="submit"
              className="block w-full rounded-full bg-amber-300 px-3.5 py-2.5 text-center text-sm font-semibold text-slate-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              Send request
            </button>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
              We respond within one business day
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
