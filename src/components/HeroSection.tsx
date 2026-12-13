import {useState} from 'react';
import {ArrowRight, ArrowUpRight, Phone} from 'lucide-react';
import {BUSINESS_INFO, HERO_IMAGE, buildWhatsAppUrl} from '../data/partsData';

interface HeroSectionProps {
  onStartEnquiry: () => void;
}

const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Genuine-Parts Focused',
    detail: 'Original OEM and OES automotive spare parts verified by part number.',
  },
  {
    index: '02',
    title: 'Wide Spare Parts Range',
    detail: 'Engine, AC, electrical, brake, steering, and exterior body components.',
  },
  {
    index: '03',
    title: 'Delivery Across India',
    detail: 'Kashmere Gate counter pickup and nationwide dispatch enquiries.',
  },
] as const;

export function HeroSection({onStartEnquiry}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const directWhatsApp = buildWhatsAppUrl(
    'Hello RS CAR PARTS, I want to enquire about car spare parts.'
  );

  return (
    <section id="home" className="bg-[#0B1322] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-300 tracking-[0.01em] mb-6">
              <span className="font-medium text-[#7FB2FF]">{BUSINESS_INFO.tagline}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span>{BUSINESS_INFO.shortLocation}</span>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,4.5vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white max-w-xl">
              Keep your car running <span className="text-[#70A9FF]">right.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg tracking-[0.01em]">
              Looking for the right car spare part? Connect with {BUSINESS_INFO.name}, your
              original automotive parts specialist at PS Jain Motor Market, Kashmere Gate, Delhi.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartEnquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1769E0] hover:bg-[#1254B8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70A9FF]"
              >
                <span>Build a Parts Enquiry</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#categories"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-slate-100 border border-slate-600 hover:border-slate-400 hover:bg-white/5 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Explore Categories
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-800/90 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-mono tabular-nums text-white hover:text-[#70A9FF] transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#70A9FF] shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden sm:inline text-slate-700">
                /
              </span>
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Direct WhatsApp Counter</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 / Full-height Studio Automotive Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-xl overflow-hidden border border-slate-800 bg-[#101B2D]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-10 bg-gradient-to-br from-[#13243F] to-[#0B1322] text-center">
                  <svg
                    viewBox="0 0 120 120"
                    className="w-24 h-24 text-[#70A9FF] mb-4"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="4" />
                    <circle cx="60" cy="60" r="22" stroke="currentColor" strokeWidth="4" />
                    <circle cx="60" cy="60" r="7" fill="currentColor" />
                  </svg>
                  <span className="font-display text-lg font-bold text-white">
                    {BUSINESS_INFO.name}
                  </span>
                  <span className="text-sm text-slate-300 mt-1">{BUSINESS_INFO.tagline}</span>
                </div>
              )}

              {/* Measured bottom contrast scrim for quiet editorial caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070D17]/90 via-[#070D17]/45 to-transparent px-5 pt-12 pb-4 flex items-end justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-200 tracking-[0.01em]">
                  PS Jain Motor Market, Kashmere Gate, Delhi
                </p>
                <span className="font-mono text-xs tabular-nums text-slate-300 whitespace-nowrap shrink-0">
                  PIN 110006
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Proof & Capability Strip directly below the hero split */}
      <div className="bg-white text-[#111827] border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {TRUST_PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-6 md:py-7 md:px-6 first:md:pl-0 last:md:pr-0">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs font-medium tabular-nums text-[#1769E0]">
                    {pillar.index}.
                  </span>
                  <h2 className="font-display text-base font-bold text-[#0B1322]">
                    {pillar.title}
                  </h2>
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
