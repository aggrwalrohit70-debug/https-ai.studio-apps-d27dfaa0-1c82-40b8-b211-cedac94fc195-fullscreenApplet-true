import {ArrowUpRight} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '../data/partsData';

export function Footer() {
  const year = new Date().getFullYear();
  const quickWaUrl = buildWhatsAppUrl(
    'Hello RS CAR PARTS, I want to enquire about a car spare part.'
  );

  return (
    <>
      <footer className="bg-[#0B1322] text-slate-300 border-t border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800/90">
            <div>
              <a
                href="#home"
                className="font-display text-lg font-extrabold tracking-tight text-white"
              >
                {BUSINESS_INFO.name}
              </a>
              <p className="mt-1 text-sm text-slate-400">
                {BUSINESS_INFO.tagline} · {BUSINESS_INFO.address}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-300"
            >
              <a href="#home" className="hover:text-white transition-colors whitespace-nowrap">
                Home
              </a>
              <a
                href="#categories"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Categories
              </a>
              <a
                href="#part-finder"
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                Part Finder
              </a>
              <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
                About Us
              </a>
              <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
                Contact
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <span>
              © {year} {BUSINESS_INFO.name}. All rights reserved.
            </span>
            <span className="font-mono tabular-nums text-slate-300">
              {BUSINESS_INFO.shortLocation} · {BUSINESS_INFO.phoneDisplay}
            </span>
          </div>
        </div>
      </footer>

      {/* Compact Floating WhatsApp Action */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with RS CAR PARTS on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 h-11 px-4 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold shadow-lg shadow-slate-900/20 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
      >
        <span>WhatsApp</span>
        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </>
  );
}
