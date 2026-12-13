import {useState, useCallback} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {CategoriesSection} from './components/CategoriesSection';
import {PartFinderSection, type EnquiryItem} from './components/PartFinderSection';
import {AboutAndContactSection} from './components/AboutAndContactSection';
import {Footer} from './components/Footer';
import {PART_CATEGORIES} from './data/partsData';

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('engine-mechanical');
  const [partDraft, setPartDraft] = useState<string>('');
  const [enquiryItems, setEnquiryItems] = useState<EnquiryItem[]>([]);

  const scrollToPartFinder = useCallback(() => {
    const target = document.getElementById('part-finder');
    if (target) {
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleSelectCategoryFromGrid = useCallback(
    (categoryId: string, partName?: string) => {
      setSelectedCategoryId(categoryId);
      if (partName) {
        const category = PART_CATEGORIES.find((c) => c.id === categoryId);
        const categoryTitle = category ? category.title : 'Multi-Brand Enquiries';
        setEnquiryItems((prev) => {
          const alreadyExists = prev.some(
            (item) =>
              item.partDetail.toLowerCase() === partName.toLowerCase() &&
              item.categoryTitle === categoryTitle
          );
          if (alreadyExists) return prev;
          return [
            ...prev,
            {
              id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              categoryTitle,
              partDetail: partName,
            },
          ];
        });
      }
      scrollToPartFinder();
    },
    [scrollToPartFinder]
  );

  const handleAddItem = useCallback((categoryTitle: string, partDetail: string) => {
    setEnquiryItems((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        categoryTitle,
        partDetail,
      },
    ]);
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setEnquiryItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearItems = useCallback(() => {
    setEnquiryItems([]);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#111827]">
      <Header />
      <main className="flex-1">
        <HeroSection onStartEnquiry={scrollToPartFinder} />
        <CategoriesSection onSelectCategory={handleSelectCategoryFromGrid} />
        <PartFinderSection
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          items={enquiryItems}
          onAddItem={handleAddItem}
          onRemoveItem={handleRemoveItem}
          onClearItems={handleClearItems}
          partDraft={partDraft}
          onPartDraftChange={setPartDraft}
        />
        <AboutAndContactSection />
      </main>
      <Footer />
    </div>
  );
}
