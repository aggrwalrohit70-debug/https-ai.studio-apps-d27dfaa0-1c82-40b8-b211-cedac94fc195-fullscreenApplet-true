import {useState} from 'react';
import {ArrowRight, Plus} from 'lucide-react';
import {PART_CATEGORIES, type PartCategory} from '../data/partsData';

type FilterGroup = 'all' | 'mechanical' | 'electrical-ac' | 'body-multi';

interface CategoriesSectionProps {
  onSelectCategory: (categoryId: string, partName?: string) => void;
}

const FILTER_OPTIONS: {id: FilterGroup; label: string}[] = [
  {id: 'all', label: 'All Categories'},
  {id: 'mechanical', label: 'Engine, Brake & Steering'},
  {id: 'electrical-ac', label: 'AC & Electrical'},
  {id: 'body-multi', label: 'Body & Multi-Brand'},
];

function CategoryCardImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-500 text-sm font-medium px-4 text-center">
        {title}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function CategoriesSection({onSelectCategory}: CategoriesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('all');

  const visibleCategories =
    activeFilter === 'all'
      ? PART_CATEGORIES
      : PART_CATEGORIES.filter((cat) => cat.group === activeFilter);

  const getSpanClass = (cat: PartCategory, isAllView: boolean) => {
    if (!isAllView) {
      return 'lg:col-span-6';
    }
    if (cat.id === 'engine-mechanical') return 'lg:col-span-7';
    if (cat.id === 'brake-steering') return 'lg:col-span-5';
    if (cat.id === 'ac-cooling') return 'lg:col-span-5';
    if (cat.id === 'electrical-parts') return 'lg:col-span-7';
    if (cat.id === 'body-exterior') return 'lg:col-span-6';
    return 'lg:col-span-6';
  };

  return (
    <section id="categories" className="py-16 sm:py-24 bg-[#F6F8FB]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Segmented Filter Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#1769E0] mb-2">
              What we deal in
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#0B1322]">
              Spare parts for every vehicle system
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Select a category or click any specific component below to pre-fill your parts
              enquiry with our Kashmere Gate counter.
            </p>
          </div>

          {/* Functional Segmented Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter spare part categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1769E0] ${
                    isActive
                      ? 'bg-white text-[#0B1322] shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1322]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {visibleCategories.map((category) => {
            const isDark = Boolean(category.darkAccent);
            const hasImage = Boolean(category.image);

            return (
              <article
                key={category.id}
                className={`${getSpanClass(
                  category,
                  activeFilter === 'all'
                )} group rounded-xl border transition-colors duration-200 flex flex-col overflow-hidden ${
                  isDark
                    ? 'bg-[#0B1322] border-slate-800 text-white'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 text-[#0B1322]'
                }`}
              >
                {hasImage && category.image && (
                  <div className="aspect-[16/9] sm:aspect-[16/8] lg:aspect-[16/9] max-h-56 w-full overflow-hidden bg-slate-100 border-b border-slate-200/80">
                    <CategoryCardImage
                      src={category.image}
                      alt={category.imageAlt || category.title}
                      title={category.title}
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`font-display text-xl font-bold tracking-tight ${
                          isDark ? 'text-white' : 'text-[#0B1322]'
                        }`}
                      >
                        <span
                          className={`font-mono text-sm font-medium tabular-nums mr-2 ${
                            isDark ? 'text-[#70A9FF]' : 'text-[#1769E0]'
                          }`}
                        >
                          {category.index}.
                        </span>
                        {category.title}
                      </h3>
                    </div>

                    <p
                      className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {category.shortSummary}
                    </p>

                    {/* Clickable quick-add part list (clean hairline rows, zero pill bubbles) */}
                    <div
                      className={`mt-5 pt-4 border-t ${
                        isDark ? 'border-slate-800' : 'border-slate-100'
                      }`}
                    >
                      <p
                        className={`text-xs font-semibold mb-2.5 ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Click a part to add to your enquiry
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                        {category.commonParts.map((part) => (
                          <li key={part}>
                            <button
                              type="button"
                              onClick={() => onSelectCategory(category.id, part)}
                              className={`w-full text-left py-1.5 text-sm flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1769E0] rounded ${
                                isDark
                                  ? 'text-slate-200 hover:text-[#70A9FF]'
                                  : 'text-slate-700 hover:text-[#1769E0]'
                              }`}
                            >
                              <span className="truncate">{part}</span>
                              <Plus
                                className={`w-3.5 h-3.5 shrink-0 opacity-65 ${
                                  isDark ? 'text-[#70A9FF]' : 'text-[#1769E0]'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1769E0] ${
                        isDark
                          ? 'text-[#7FB2FF] hover:text-white'
                          : 'text-[#1769E0] hover:text-[#0F4AA6]'
                      }`}
                    >
                      <span>Enquire in {category.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
