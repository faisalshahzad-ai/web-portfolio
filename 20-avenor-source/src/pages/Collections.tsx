import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import {
  AVENOR_IMAGES,
  COLLECTION_CATEGORIES,
  COLLECTION_PRODUCTS,
  ProductItem,
} from '../data/avenorData';
import { useShortlist } from '../context/ShortlistContext';
import { AnimatedSection } from '../components/AnimatedSection';
import { CinemaBackdrop } from '../components/CinemaBackdrop';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { PageShell } from '../components/PageShell';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title';

export default function Collections() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCollection = searchParams.get('collection') || 'All';
  const [selectedCollection, setSelectedCollection] = useState(initialCollection);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(null);

  const { addItem, openDrawer, totalCount } = useShortlist();

  useEffect(() => {
    const paramCol = searchParams.get('collection');
    if (
      paramCol &&
      COLLECTION_CATEGORIES.includes(paramCol as (typeof COLLECTION_CATEGORIES)[number])
    ) {
      setSelectedCollection(paramCol);
    }
  }, [searchParams]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCollectionSelect = (col: string) => {
    setSelectedCollection(col);
    if (col === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ collection: col });
    }
  };

  const visibleProducts = useMemo(() => {
    const list =
      selectedCollection === 'All'
        ? [...COLLECTION_PRODUCTS]
        : COLLECTION_PRODUCTS.filter((p) => p.collection === selectedCollection);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.demoPrice - b.demoPrice);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.demoPrice - a.demoPrice);
    } else if (sortBy === 'title') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [selectedCollection, sortBy]);

  return (
    <PageShell theme="collections">
      {/* 1. Full-Width Photographic Introduction (Dark Chocolate #30241F) */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-[#30241F] text-[#F4E9DA]">
        <CinemaBackdrop
          posterSrc={AVENOR_IMAGES.collectionsObjects}
          posterAlt="Brushed copper alabaster lamp and turned walnut vessel on travertine stone"
          scrimClassName="bg-gradient-to-r from-[#30241F]/92 via-[#30241F]/70 to-[#30241F]/40"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#D8C2A7] mb-4">
              Objects & Digital Editions · Illustrative Demo Catalog
            </p>
            <h1 className="font-display text-4xl sm:text-6xl font-medium leading-[1.06]">
              Curated Forms for Considered Spaces.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#F4E9DA]/85 leading-relaxed">
              Explore signature objects, studio editions, and digital architecture kits. All prices shown are illustrative demonstration figures.
            </p>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            className="min-h-[46px] px-6 py-3 rounded-md bg-[#D8C2A7] text-[#30241F] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2.5 hover:bg-[#F4E9DA] transition-colors w-fit shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Demo Shortlist ({totalCount})</span>
          </button>
        </div>
      </section>

      {/* 2. Horizontal Featured Collection Carousel */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#30241F] text-[#F4E9DA] border-t border-[#D8C2A7]/15">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#D8C2A7]">
                Featured Slider
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Highlights From the Archive
              </h2>
            </div>
            <p className="text-xs text-[#D8C2A7]/80">
              Drag, swipe, or click any edition to inspect specifications.
            </p>
          </div>

          <HorizontalSlider
            items={COLLECTION_PRODUCTS}
            ariaLabel="Featured AVENOR collection pieces"
            renderItem={(item) => (
              <div className="group rounded-xl overflow-hidden bg-[#3B2D27] border border-[#D8C2A7]/18">
                <button
                  type="button"
                  onClick={() => setPreviewProduct(item)}
                  className="block w-full text-left"
                  data-cursor="Details"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover av-image-zoom"
                      style={{ objectPosition: item.objectPosition }}
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#D8C2A7]/80">{item.collection}</p>
                    <div className="mt-1 flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-medium text-[#F4E9DA]">
                        {item.title}
                      </h3>
                      <span className="text-sm font-semibold tabular-nums text-[#D8C2A7]">
                        ${item.demoPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            )}
          />
        </div>
      </AnimatedSection>

      {/* 3. Filterable & Sortable Product Grid (Cream #F4E9DA) */}
      <section className="py-16 sm:py-24 bg-[#F4E9DA] text-[#30241F]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#30241F]/15">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Collection filter">
              {COLLECTION_CATEGORIES.map((col) => {
                const active = selectedCollection === col;
                return (
                  <button
                    key={col}
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleCollectionSelect(col)}
                    className="min-h-[40px] px-4 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: active ? '#30241F' : '#E9DAC6',
                      color: active ? '#F4E9DA' : '#30241F',
                    }}
                  >
                    {col}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-[#6C5244]" aria-hidden="true" />
              <label htmlFor="collections-sort" className="text-xs font-semibold uppercase tracking-wider text-[#6C5244]">
                Sort
              </label>
              <select
                id="collections-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[40px] px-3 py-2 rounded-md bg-[#E9DAC6] border border-[#30241F]/18 text-xs font-semibold text-[#30241F] focus:outline-none"
              >
                <option value="featured">Featured Order</option>
                <option value="price-asc">Demo Price: Low to High</option>
                <option value="price-desc">Demo Price: High to Low</option>
                <option value="title">Alphabetical</option>
              </select>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPreview={setPreviewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Preview Modal */}
      <AnimatePresence>
        {previewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label={previewProduct.title}
            className="fixed inset-0 z-50 bg-[#30241F]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <div className="relative w-full max-w-4xl bg-[#F4E9DA] text-[#30241F] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
              <button
                type="button"
                onClick={() => setPreviewProduct(null)}
                aria-label="Close product preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#30241F] text-[#F4E9DA] inline-flex items-center justify-center hover:bg-[#A66E48] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="md:col-span-6 bg-[#E9DAC6]">
                <img
                  src={previewProduct.image}
                  alt={previewProduct.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 md:h-full object-cover"
                  style={{ objectPosition: previewProduct.objectPosition }}
                />
              </div>

              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#A66E48] font-semibold">
                    {previewProduct.collection} · {previewProduct.editionNote}
                  </p>
                  <h3 className="font-display text-3xl font-semibold mt-2">
                    {previewProduct.title}
                  </h3>
                  <p className="font-display text-2xl font-semibold tabular-nums mt-3">
                    ${previewProduct.demoPrice.toFixed(2)}{' '}
                    <span className="font-sans text-xs font-normal text-[#6C5244]">
                      Illustrative Demo Price
                    </span>
                  </p>
                  <p className="text-sm text-[#584338] leading-relaxed mt-4">
                    {previewProduct.description}
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#30241F]/15 space-y-2.5 text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6C5244]">Materials</dt>
                      <dd className="font-medium text-right">{previewProduct.material}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#6C5244]">Dimensions</dt>
                      <dd className="font-medium text-right">{previewProduct.dimensions}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#30241F]/15 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      addItem(previewProduct);
                      setPreviewProduct(null);
                    }}
                    className="flex-1 min-h-[44px] px-5 py-3 rounded-md bg-[#30241F] text-[#F4E9DA] text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 hover:bg-[#A66E48] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Demo Shortlist</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
