import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AVENOR_IMAGES,
  EditorialWork,
  EXPLORE_CATEGORIES,
  EXPLORE_WORKS,
} from '../data/avenorData';
import { AnimatedSection, ParallaxFrame } from '../components/AnimatedSection';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { ImageCard } from '../components/ImageCard';
import { PageShell } from '../components/PageShell';

export default function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && EXPLORE_CATEGORIES.includes(paramCat as (typeof EXPLORE_CATEGORIES)[number])) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const filteredWorks = useMemo(() => {
    if (selectedCategory === 'All') return EXPLORE_WORKS;
    return EXPLORE_WORKS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredWorks.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + filteredWorks.length) % filteredWorks.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredWorks.length]);

  const activeWork: EditorialWork | null =
    lightboxIndex !== null ? filteredWorks[lightboxIndex] ?? null : null;

  return (
    <PageShell theme="explore">
      {/* 1. Large Editorial Introductory Heading */}
      <section className="pt-28 sm:pt-36 pb-14 border-b border-[#30363A]/12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.18em] text-[#596B5D] font-semibold mb-4"
          >
            Visual Discovery Archive
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="lg:col-span-8 font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.05] text-[#30363A]"
            >
              Explore Ideas Without Limits.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="lg:col-span-4 text-base leading-relaxed text-[#4B555B]"
            >
              Discover a curated world of creative experiences, visual stories, and inspiring possibilities.
            </motion.p>
          </div>

          {/* Interactive Category Navigation */}
          <div
            role="tablist"
            aria-label="Explore categories"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {EXPLORE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectCategory(category)}
                  className="min-h-[40px] px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: active ? '#596B5D' : '#ECEBE4',
                    color: active ? '#F8F7F3' : '#30363A',
                  }}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Editorial Grid with Image Reveals & Tilt */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {filteredWorks.map((work, idx) => {
              const spanClass =
                idx % 3 === 0 ? 'md:col-span-7' : idx % 3 === 1 ? 'md:col-span-5' : 'md:col-span-6';
              return (
                <motion.article
                  key={work.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className={`${spanClass} group`}
                >
                  <ImageCard
                    src={work.image}
                    alt={work.title}
                    aspectClass={idx % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                    objectPosition={work.objectPosition}
                    kicker={`${work.category} · ${work.location}`}
                    caption={work.title}
                    tiltOnHover
                    cursorLabel="Inspect"
                    onClick={() => setLightboxIndex(idx)}
                  />
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm text-[#4B555B] max-w-md leading-relaxed">
                      {work.summary}
                    </p>
                    <span className="text-xs font-mono-tabular text-[#596B5D] shrink-0">
                      {work.deliverable}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Full-Width Sage & Slate Visual Feature */}
      <AnimatedSection
        className="py-20 sm:py-28"
        style={{ backgroundColor: '#30363A', color: '#F8F7F3' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <ParallaxFrame
              src={AVENOR_IMAGES.exploreAtelier}
              alt="Creative direction workbench with ceramic prototypes and monographs"
              className="aspect-[4/3] rounded-xl w-full"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#A7B0A0]">
              Atelier Study 02
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
              Materiality translated into responsive light.
            </h2>
            <p className="text-base leading-relaxed text-[#F8F7F3]/80">
              Our visual research examines how raw stone, sage plaster, linen paper, and natural northern daylight inform contrast ratios and gentle screen rhythm.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/collections"
                className="min-h-[44px] px-6 py-3 rounded-md bg-[#A7B0A0] text-[#1D2225] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#F8F7F3] transition-colors"
              >
                <span>Browse Collections</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 4. Horizontal Sliding Visual Gallery */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#ECEBE4] text-[#30363A]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#596B5D] font-semibold">
                Horizontal Folio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Category Vignettes
              </h2>
            </div>
            <p className="text-sm text-[#4B555B]">
              Click any card to open the full-resolution lightbox view.
            </p>
          </div>

          <HorizontalSlider
            items={EXPLORE_WORKS}
            ariaLabel="Explore visual stories carousel"
            renderItem={(work, idx) => (
              <ImageCard
                src={work.image}
                alt={work.title}
                aspectClass="aspect-[3/4]"
                objectPosition={work.objectPosition}
                kicker={work.category}
                caption={work.title}
                cursorLabel="Open"
                onClick={() => {
                  setSelectedCategory('All');
                  setLightboxIndex(idx);
                }}
              />
            )}
          />
        </div>
      </AnimatedSection>

      {/* Lightbox Viewer Modal */}
      <AnimatePresence>
        {activeWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
            className="fixed inset-0 z-50 bg-[#1B1F22]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <div className="relative w-full max-w-5xl bg-[#F8F7F3] text-[#30363A] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#30363A] text-[#F8F7F3] inline-flex items-center justify-center hover:bg-[#596B5D] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="lg:col-span-7 bg-[#ECEBE4]">
                <img
                  src={activeWork.image}
                  alt={activeWork.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-64 sm:h-96 lg:h-full object-cover"
                  style={{ objectPosition: activeWork.objectPosition }}
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-[#596B5D] font-semibold">
                    {activeWork.category} <span aria-hidden="true">·</span> {activeWork.year}
                  </p>
                  <h3 className="font-display text-3xl font-semibold mt-2">
                    {activeWork.title}
                  </h3>
                  <p className="text-sm text-[#4B555B] leading-relaxed mt-4">
                    {activeWork.summary}
                  </p>
                  <dl className="mt-6 pt-5 border-t border-[#30363A]/12 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <dt className="opacity-70">Location</dt>
                      <dd className="font-medium">{activeWork.location}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="opacity-70">Deliverables</dt>
                      <dd className="font-medium">{activeWork.deliverable}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#30363A]/12">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((i) =>
                          i === null ? null : (i - 1 + filteredWorks.length) % filteredWorks.length
                        )
                      }
                      aria-label="Previous work"
                      className="w-10 h-10 rounded-full border border-[#30363A]/20 inline-flex items-center justify-center hover:bg-[#30363A]/10"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((i) =>
                          i === null ? null : (i + 1) % filteredWorks.length
                        )
                      }
                      aria-label="Next work"
                      className="w-10 h-10 rounded-full border border-[#30363A]/20 inline-flex items-center justify-center hover:bg-[#30363A]/10"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <Link
                    to="/contact"
                    onClick={() => setLightboxIndex(null)}
                    className="text-xs font-semibold uppercase tracking-wider text-[#596B5D] hover:underline"
                  >
                    Commission Similar →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
