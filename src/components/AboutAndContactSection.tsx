import {useState} from 'react';
import {ArrowUpRight, Check, Copy, MapPin, Phone} from 'lucide-react';
import {
  BUSINESS_INFO,
  CAR_MAKES,
  ORDER_STEPS,
  buildWhatsAppUrl,
} from '../data/partsData';

export function AboutAndContactSection() {
  const [addressCopied, setAddressCopied] = useState(false);

  const supportBrands = CAR_MAKES.filter((make) => make !== 'Other');

  const contactWhatsApp = buildWhatsAppUrl(
    'Hello RS CAR PARTS, please help me find a car spare part.'
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        `${BUSINESS_INFO.name}, ${BUSINESS_INFO.address}`
      );
      setAddressCopied(true);
      setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      setAddressCopied(false);
    }
  };

  return (
    <>
      {/* About & Ordering Process */}
      <section id="about" className="py-16 sm:py-24 bg-[#F6F8FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-[#1769E0] mb-2">
                  About {BUSINESS_INFO.name}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1322]">
                  A dependable name for original car spare parts
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Based in the well-known automotive spare parts hub of Kashmere Gate, Delhi,{' '}
                  <strong className="font-semibold text-[#0B1322]">{BUSINESS_INFO.name}</strong>{' '}
                  helps vehicle owners, independent workshops, and fleet operators source the right
                  component without guesswork.
                </p>
                <p className="mt-3 text-base text-slate-600 leading-relaxed">
                  Our focus is clear communication, accurate part identification using OEM part
                  numbers or vehicle details, and dependable service for both Delhi counter visits
                  and pan-India dispatch enquiries.
                </p>
              </div>

              {/* Clean unboxed multi-brand index (zero pill clutter) */}
              <div className="mt-8 pt-6 border-t border-slate-200/90">
                <p className="text-xs font-semibold text-slate-500 mb-3">
                  Multi-brand spare part enquiries handled
                </p>
                <p className="text-sm text-slate-700 leading-7">
                  {supportBrands.map((brand, idx) => (
                    <span key={brand}>
                      <span className="font-medium text-[#0B1322]">{brand}</span>
                      {idx < supportBrands.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-slate-400">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {/* Right Structured 3-Step Counter Process */}
            <div className="lg:col-span-6 bg-[#0B1322] text-white rounded-xl p-7 sm:p-9 border border-slate-800 flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-[#7FB2FF]">How sourcing works</p>
                <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-white">
                  From part number to confirmed dispatch
                </h3>

                <ol className="mt-7 divide-y divide-slate-800">
                  {ORDER_STEPS.map((item) => (
                    <li key={item.step} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-sm font-medium tabular-nums text-[#70A9FF] shrink-0">
                          {item.step}.
                        </span>
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            {item.title}
                          </h4>
                          <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <span className="text-sm text-slate-300">
                  Have an OEM part number ready?
                </span>
                <a
                  href={contactWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7FB2FF] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Message our counter</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Kashmere Gate Location */}
      <section id="contact" className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F6F8FB] border border-slate-200/90 rounded-xl p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Direct Actions */}
              <div className="lg:col-span-6">
                <p className="text-sm font-semibold text-[#1769E0] mb-2">Get in touch</p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1322]">
                  Let’s find your car part
                </h2>
                <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-lg">
                  We are located at PS Jain Motor Market, Kashmere Gate, Delhi. Reach out directly
                  on WhatsApp or phone for part availability, pricing, and delivery enquiries across
                  India.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={contactWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1769E0] hover:bg-[#1254B8] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769E0]"
                  >
                    <span>WhatsApp Us</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0B1322] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#1769E0] shrink-0" aria-hidden="true" />
                    <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Right Structured Store Details (hairline list, no nested cards) */}
              <div className="lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-10">
                <dl className="divide-y divide-slate-200">
                  <div className="pb-5">
                    <dt className="text-xs font-semibold text-slate-500">Store Address</dt>
                    <dd className="mt-1.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <span className="text-base font-semibold text-[#0B1322] leading-snug">
                        {BUSINESS_INFO.address}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769E0] hover:text-[#1254B8] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                      >
                        {addressCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="py-5">
                    <dt className="text-xs font-semibold text-slate-500">Phone & WhatsApp Desk</dt>
                    <dd className="mt-1.5 font-mono text-base font-semibold tabular-nums text-[#0B1322]">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="hover:text-[#1769E0] transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="py-5">
                    <dt className="text-xs font-semibold text-slate-500">Specialization</dt>
                    <dd className="mt-1.5 text-base font-semibold text-[#0B1322]">
                      {BUSINESS_INFO.businessType}
                    </dd>
                  </div>

                  <div className="pt-5">
                    <dt className="text-xs font-semibold text-slate-500">Pickup & Dispatch</dt>
                    <dd className="mt-1.5 flex items-start gap-2 text-sm text-slate-700 leading-relaxed">
                      <MapPin
                        className="w-4 h-4 text-[#1769E0] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS_INFO.deliveryScope}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
