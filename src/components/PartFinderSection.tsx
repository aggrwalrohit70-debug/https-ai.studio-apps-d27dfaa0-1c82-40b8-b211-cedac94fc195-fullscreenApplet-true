import {useState, useMemo} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Phone,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CAR_MAKES,
  FUEL_TYPES,
  PART_CATEGORIES,
  buildWhatsAppUrl,
} from '../data/partsData';

export interface EnquiryItem {
  id: string;
  categoryTitle: string;
  partDetail: string;
}

interface PartFinderSectionProps {
  selectedCategoryId: string;
  onCategoryChange: (id: string) => void;
  items: EnquiryItem[];
  onAddItem: (categoryTitle: string, partDetail: string) => void;
  onRemoveItem: (id: string) => void;
  onClearItems: () => void;
  partDraft: string;
  onPartDraftChange: (value: string) => void;
}

export function PartFinderSection({
  selectedCategoryId,
  onCategoryChange,
  items,
  onAddItem,
  onRemoveItem,
  onClearItems,
  partDraft,
  onPartDraftChange,
}: PartFinderSectionProps) {
  const [carMake, setCarMake] = useState<string>('Maruti Suzuki');
  const [customMake, setCustomMake] = useState<string>('');
  const [carModel, setCarModel] = useState<string>('');
  const [carYear, setCarYear] = useState<string>('');
  const [fuelType, setFuelType] = useState<string>('Petrol');
  const [cityPincode, setCityPincode] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');

  const [validationError, setValidationError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [submittedNote, setSubmittedNote] = useState<boolean>(false);

  const activeCategoryTitle = useMemo(() => {
    const found = PART_CATEGORIES.find((cat) => cat.id === selectedCategoryId);
    return found ? found.title : 'Multi-Brand Enquiries';
  }, [selectedCategoryId]);

  const effectiveMake = carMake === 'Other' ? customMake.trim() || 'Other Brand' : carMake;

  const formattedMessage = useMemo(() => {
    const lines: string[] = [
      'Hello RS CAR PARTS,',
      'I would like to check availability and price for the following car spare part(s):',
      '',
      `Vehicle: ${effectiveMake}${carModel.trim() ? ` ${carModel.trim()}` : ''}${
        carYear.trim() ? ` (${carYear.trim()})` : ''
      } — ${fuelType}`,
    ];

    if (items.length > 0) {
      lines.push('', 'Requested Parts:');
      items.forEach((item, idx) => {
        lines.push(`${idx + 1}. [${item.categoryTitle}] ${item.partDetail}`);
      });
    }

    if (partDraft.trim()) {
      if (items.length === 0) {
        lines.push(`Category: ${activeCategoryTitle}`);
        lines.push(`Part / OEM No.: ${partDraft.trim()}`);
      } else {
        lines.push(`${items.length + 1}. [${activeCategoryTitle}] ${partDraft.trim()}`);
      }
    } else if (items.length === 0) {
      lines.push(`Category: ${activeCategoryTitle}`);
      lines.push('Part / OEM No.: [Please share your required part name or OEM number]');
    }

    if (cityPincode.trim()) {
      lines.push('', `Delivery / Pickup: ${cityPincode.trim()}`);
    }

    if (customerName.trim() || customerPhone.trim()) {
      lines.push(
        `Contact: ${[customerName.trim(), customerPhone.trim()].filter(Boolean).join(' · ')}`
      );
    }

    return lines.join('\n');
  }, [
    effectiveMake,
    carModel,
    carYear,
    fuelType,
    items,
    partDraft,
    activeCategoryTitle,
    cityPincode,
    customerName,
    customerPhone,
  ]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(formattedMessage), [formattedMessage]);

  const handleAddPartClick = () => {
    const trimmed = partDraft.trim();
    if (!trimmed) {
      setValidationError('Enter a part name or OEM part number before adding it to your list.');
      return;
    }
    onAddItem(activeCategoryTitle, trimmed);
    onPartDraftChange('');
    setValidationError('');
    setSubmittedNote(false);
  };

  const validateBeforeSend = (): boolean => {
    if (carMake === 'Other' && !customMake.trim()) {
      setValidationError('Please enter your car brand name.');
      return false;
    }
    if (!carModel.trim()) {
      setValidationError('Please enter your car model (for example: Swift, Creta, Nexon).');
      return false;
    }
    if (carYear.trim() && !/^(19|20)\d{2}$/.test(carYear.trim())) {
      setValidationError('Please enter a valid 4-digit manufacturing year (for example: 2019).');
      return false;
    }
    if (items.length === 0 && !partDraft.trim()) {
      setValidationError('Add at least one spare part name or OEM part number to enquire.');
      return false;
    }
    if (customerPhone.trim()) {
      const digitsOnly = customerPhone.replace(/\D/g, '');
      if (digitsOnly.length < 10 || digitsOnly.length > 12) {
        setValidationError('Please enter a valid 10-digit mobile number or leave it blank.');
        return false;
      }
    }
    setValidationError('');
    return true;
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateBeforeSend()) {
      e.preventDefault();
      return;
    }
    setSubmittedNote(true);
  };

  const handleCopy = async () => {
    if (!validateBeforeSend()) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setValidationError('Could not copy automatically. You can select and copy the message directly.');
    }
  };

  const handleLoadSample = () => {
    setCarMake('Maruti Suzuki');
    setCustomMake('');
    setCarModel('Swift Dzire');
    setCarYear('2019');
    setFuelType('Petrol');
    onCategoryChange('brake-steering');
    onPartDraftChange('Front Brake Pad Set (OEM 55810-75J00)');
    setCityPincode('Jaipur 302001');
    setValidationError('');
    setSubmittedNote(false);
  };

  const handleReset = () => {
    setCarMake('Maruti Suzuki');
    setCustomMake('');
    setCarModel('');
    setCarYear('');
    setFuelType('Petrol');
    setCityPincode('');
    setCustomerName('');
    setCustomerPhone('');
    onPartDraftChange('');
    onClearItems();
    setValidationError('');
    setSubmittedNote(false);
  };

  return (
    <section id="part-finder" className="py-16 sm:py-24 bg-white border-y border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1769E0] mb-2">
              Interactive Part Enquiry Builder
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1322]">
              Check part availability & price
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Enter your vehicle details and OEM part number or part name. We format your complete
              requirement so our Kashmere Gate team can reply faster on WhatsApp.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleLoadSample}
              className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#1769E0] hover:bg-[#1769E0]/8 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Fill sample enquiry
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0B1322] hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column */}
          <div className="lg:col-span-7 bg-[#F6F8FB] border border-slate-200/90 rounded-xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Car Make */}
              <div>
                <label
                  htmlFor="car-make"
                  className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                >
                  Car Make
                </label>
                <select
                  id="car-make"
                  value={carMake}
                  onChange={(e) => {
                    setCarMake(e.target.value);
                    setValidationError('');
                  }}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                >
                  {CAR_MAKES.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom Make if Other */}
              {carMake === 'Other' ? (
                <div>
                  <label
                    htmlFor="custom-make"
                    className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                  >
                    Specify Brand
                  </label>
                  <input
                    id="custom-make"
                    type="text"
                    value={customMake}
                    onChange={(e) => setCustomMake(e.target.value)}
                    placeholder="e.g., Jeep, Volvo, Chevrolet"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                  />
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="car-model"
                    className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                  >
                    Car Model <span className="text-[#1769E0]">*</span>
                  </label>
                  <input
                    id="car-model"
                    type="text"
                    value={carModel}
                    onChange={(e) => {
                      setCarModel(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="e.g., Swift Dzire, Creta, Innova"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                  />
                </div>
              )}

              {carMake === 'Other' && (
                <div className="sm:col-span-2">
                  <label
                    htmlFor="car-model-other"
                    className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                  >
                    Car Model <span className="text-[#1769E0]">*</span>
                  </label>
                  <input
                    id="car-model-other"
                    type="text"
                    value={carModel}
                    onChange={(e) => {
                      setCarModel(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="e.g., Compass, Cruze, XC60"
                    className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                  />
                </div>
              )}

              {/* Year */}
              <div>
                <label
                  htmlFor="car-year"
                  className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                >
                  Manufacturing Year
                </label>
                <input
                  id="car-year"
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={carYear}
                  onChange={(e) => {
                    setCarYear(e.target.value.replace(/\D/g, ''));
                    setValidationError('');
                  }}
                  placeholder="e.g., 2020"
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm font-mono tabular-nums text-[#0B1322] placeholder:font-sans placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                />
              </div>

              {/* Fuel Type */}
              <div>
                <span className="block text-sm font-semibold text-[#0B1322] mb-1.5">Fuel Type</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1 bg-slate-200/75 rounded-lg">
                  {FUEL_TYPES.map((fuel) => {
                    const active = fuelType === fuel;
                    return (
                      <button
                        key={fuel}
                        type="button"
                        onClick={() => setFuelType(fuel)}
                        className={`h-9 px-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-white text-[#0B1322] shadow-xs'
                            : 'text-slate-600 hover:text-[#0B1322]'
                        }`}
                      >
                        {fuel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Part Category */}
              <div className="sm:col-span-2 pt-2 border-t border-slate-200/80">
                <label
                  htmlFor="part-category"
                  className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                >
                  Part Category
                </label>
                <select
                  id="part-category"
                  value={selectedCategoryId}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                >
                  {PART_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.index}. {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Part Name or OEM Number + Add Button */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="part-detail"
                  className="block text-sm font-semibold text-[#0B1322] mb-1.5"
                >
                  Required Part Name or OEM Part Number <span className="text-[#1769E0]">*</span>
                </label>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    id="part-detail"
                    type="text"
                    value={partDraft}
                    onChange={(e) => {
                      onPartDraftChange(e.target.value);
                      setValidationError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddPartClick();
                      }
                    }}
                    placeholder="e.g., Front Brake Pads or OEM 55810-75J00"
                    className="flex-1 h-11 px-3.5 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none focus:ring-2 focus:ring-[#1769E0]/20"
                  />
                  <button
                    type="button"
                    onClick={handleAddPartClick}
                    className="inline-flex items-center justify-center gap-1.5 h-11 px-4 bg-[#0B1322] hover:bg-[#1B2B45] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Add to List</span>
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  Need multiple spares? Add each part to send a single combined list.
                </p>
              </div>

              {/* Optional Delivery & Contact */}
              <div className="sm:col-span-2 pt-2 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="city-pincode"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    City / Pincode (Optional)
                  </label>
                  <input
                    id="city-pincode"
                    type="text"
                    value={cityPincode}
                    onChange={(e) => setCityPincode(e.target.value)}
                    placeholder="e.g., Delhi or 411001"
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your name or workshop"
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm text-[#0B1322] placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="customer-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Mobile Number (Optional)
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setValidationError('');
                    }}
                    placeholder="10-digit mobile"
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-sm font-mono tabular-nums text-[#0B1322] placeholder:font-sans placeholder:text-slate-400 focus:border-[#1769E0] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {validationError && (
              <div
                role="alert"
                className="mt-5 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
              >
                {validationError}
              </div>
            )}
          </div>

          {/* Right Live Preview & Dispatch Column */}
          <div className="lg:col-span-5 bg-[#0B1322] text-white rounded-xl p-6 sm:p-7 border border-slate-800">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  WhatsApp Enquiry Preview
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Direct to {BUSINESS_INFO.name} ·{' '}
                  <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
                </p>
              </div>
              {items.length > 0 && (
                <span className="font-mono text-xs tabular-nums text-[#7FB2FF] whitespace-nowrap">
                  {items.length} {items.length === 1 ? 'part' : 'parts'} added
                </span>
              )}
            </div>

            {/* Added Multi-Part Items List */}
            {items.length > 0 && (
              <div className="mt-4 pb-4 border-b border-slate-800 space-y-2">
                <p className="text-xs font-medium text-slate-400">Added parts list</p>
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-1.5 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-xs tabular-nums text-[#70A9FF] mr-2">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span className="text-white font-medium break-words">
                        {item.partDetail}
                      </span>
                      <span className="block text-xs text-slate-400 pl-6">
                        {item.categoryTitle}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.partDetail}`}
                      className="p-1.5 text-slate-400 hover:text-red-400 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Formatted Message Preview */}
            <pre className="mt-4 p-4 rounded-lg bg-[#111D32] border border-slate-800/90 font-mono text-xs leading-relaxed text-slate-200 whitespace-pre-wrap break-words max-h-60 overflow-y-auto">
              {formattedMessage}
            </pre>

            {/* Confirmation Banner after clicking Send */}
            {submittedNote && (
              <div
                role="status"
                className="mt-4 px-4 py-3 rounded-lg bg-emerald-950/70 border border-emerald-700/60 text-xs text-emerald-100 leading-relaxed"
              >
                WhatsApp enquiry prepared for{' '}
                <span className="font-mono font-semibold">{BUSINESS_INFO.phoneDisplay}</span>. If
                WhatsApp did not open automatically, copy the enquiry text below and send it on
                WhatsApp.
              </div>
            )}

            {/* Primary & Secondary Actions */}
            <div className="mt-5 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <span>Send Enquiry on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 bg-white/8 hover:bg-white/14 border border-slate-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>Copied Text</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Copy Enquiry</span>
                    </>
                  )}
                </button>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 bg-white/8 hover:bg-white/14 border border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="font-mono tabular-nums">Call Counter</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
