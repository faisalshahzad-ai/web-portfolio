import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AVENOR_IMAGES,
  COLLECTION_PRODUCTS,
  HOME_HIGHLIGHT_SLIDES,
  HOME_STATS_DEMO,
  SERVICES_LIST,
  STUDIO_FAQS,
} from '../data/avenorData';
import { AnimatedSection, ParallaxFrame, RevealMask } from '../components/AnimatedSection';
import { CinemaBackdrop } from '../components/CinemaBackdrop';
import { FaqAccordion } from '../components/FaqAccordion';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { ImageCard } from '../components/ImageCard';
import { MagneticButton } from '../components/MagneticButton';
import { PageShell } from '../components/PageShell';

export default function Home() {
  const navigate = useNavigate();

  return (
    <PageShell theme="home">
      {/* 1. Cinematic Full-Width Hero */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden">
        <CinemaBackdrop
          posterSrc={AVENOR_IMAGES.homeHero}
          posterAlt="Warm limestone architectural salon bathed in slanted golden sunlight with bronze sculptural vessel"
          scrimClassName="bg-gradient-to-t from-[#171513] via-[#171513]/45 to-[#171513]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-8">
          <div className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs uppercase tracking-[0.2em] text-[#D8C8B7] mb-5"
            >
              Digital Experiences · Beyond Ordinary
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-tight text-[#F4F0E8]"
            >
              Your Vision. An Extraordinary Digital Experience.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#D8C8B7]"
            >
              Discover a new standard of digital creativity, thoughtful design, and beautifully connected experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => navigate('/explore')}
                className="min-h-[48px] px-7 py-3.5 rounded-md bg-[#F4F0E8] text-[#171513] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2.5 hover:bg-[#D8C8B7]"
              >
                <span>Explore Our World</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <Link
                to="/services"
                className="min-h-[48px] px-7 py-3.5 rounded-md border border-[#D8C8B7]/45 text-[#F4F0E8] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2.5 hover:bg-white/10 transition-colors"
              >
                <span>Discover Our Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Warm Ivory Editorial Monograph Section */}
      <AnimatedSection
        className="py-20 sm:py-28"
        style={{ backgroundColor: '#F4F0E8', color: '#171513' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8F5734] font-semibold">
              Architectural Philosophy
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08]">
              Digital space shaped with the restraint of physical form.
            </h2>
            <p className="text-base leading-relaxed text-[#433B34]">
              Every flagship crafted by AVENOR begins with spatial proportion: measured whitespace, disciplined typographic hierarchy, and photography framed to hold attention rather than rush past it.
            </p>

            <div className="pt-4 border-t border-[#171513]/15 grid grid-cols-2 gap-6">
              <div>
                <p className="font-display text-2xl font-semibold">Six Pillars</p>
                <p className="text-xs text-[#5B5047] mt-1">
                  Strategy, identity, interfaces, web, commerce, and film.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold">Tactile Detail</p>
                <p className="text-xs text-[#5B5047] mt-1">
                  Composited motion tuned for calm desktop and touch pacing.
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#171513] av-underline-link pt-2"
            >
              <span>Read the Brand Story</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 relative">
            <RevealMask className="rounded-xl overflow-hidden">
              <ParallaxFrame
                src={AVENOR_IMAGES.aboutMonograph}
                alt="Sunlit stone courtyard with olive linen drapery"
                className="aspect-[4/3] sm:aspect-[16/11] w-full rounded-xl"
              />
            </RevealMask>

            {/* Floating Layered Detail Inset */}
            <div className="hidden sm:block absolute -bottom-8 -left-6 w-56 rounded-xl overflow-hidden shadow-2xl border border-[#F4F0E8]">
              <img
                src={AVENOR_IMAGES.collectionsObjects}
                alt="Alabaster lamp and dark walnut vessel"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 3. Horizontal Visual Showcase (Substantial Sliding Element) */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#171513] text-[#F4F0E8]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D8C8B7]/75 mb-3">
                Curated Showcase
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
                Selected Digital & Spatial Works
              </h2>
            </div>
            <p className="text-sm text-[#D8C8B7]/80 max-w-md">
              Drag horizontally, swipe, or use keyboard arrow keys to browse flagship directions across our six disciplines.
            </p>
          </div>

          <HorizontalSlider
            items={HOME_HIGHLIGHT_SLIDES}
            ariaLabel="Selected AVENOR visual works"
            renderItem={(slide) => (
              <Link to={slide.route} className="block group">
                <ImageCard
                  src={slide.image}
                  alt={slide.title}
                  aspectClass="aspect-[4/3]"
                  objectPosition={slide.objectPosition}
                  kicker={slide.kicker}
                  caption={slide.title}
                  cursorLabel="View"
                />
                <p className="mt-3.5 text-sm text-[#D8C8B7]/85 leading-relaxed">
                  {slide.subtitle}
                </p>
              </Link>
            )}
          />
        </div>
      </AnimatedSection>

      {/* 4. Featured Services & Featured Collections */}
      <AnimatedSection
        className="py-20 sm:py-28 border-t border-white/10"
        style={{ backgroundColor: '#211E1B', color: '#F4F0E8' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Featured Services List */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[#D8C8B7]/20">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#D8C8B7]/75">
                  Practice Areas
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                  Featured Services
                </h2>
              </div>
              <Link
                to="/services"
                className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7] av-underline-link"
              >
                All Services
              </Link>
            </div>

            <div className="divide-y divide-[#D8C8B7]/15">
              {SERVICES_LIST.slice(0, 4).map((service) => (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="group py-5 flex items-start justify-between gap-4 hover:pl-2 transition-all duration-200"
                >
                  <div>
                    <p className="text-xs font-mono-tabular text-[#D8C8B7]/70">
                      {service.number} <span aria-hidden="true">·</span> {service.duration}
                    </p>
                    <h3 className="font-display text-2xl font-medium mt-1 group-hover:text-[#D8C8B7] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#D8C8B7]/75 mt-1 max-w-md">
                      {service.headline}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#D8C8B7]/60 group-hover:text-[#F4F0E8] shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </div>

          {/* Featured Collections Preview */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-[#D8C8B7]/20">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#D8C8B7]/75">
                  Curated Archive
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                  Featured Collections
                </h2>
              </div>
              <Link
                to="/collections"
                className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7] av-underline-link"
              >
                View Catalog
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {COLLECTION_PRODUCTS.slice(0, 2).map((item) => (
                <Link
                  key={item.id}
                  to="/collections"
                  className="group block rounded-xl overflow-hidden border border-[#D8C8B7]/18 bg-[#171513]"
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
                    <p className="text-xs text-[#D8C8B7]/70">
                      {item.collection} <span aria-hidden="true">·</span> Demo
                    </p>
                    <h3 className="font-display text-xl font-medium mt-1">
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold tabular-nums text-[#D8C8B7] mt-2">
                      ${item.demoPrice.toFixed(2)}{' '}
                      <span className="text-xs font-normal opacity-75">Illustrative Price</span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* 5. Illustrative Studio Statistics */}
      <AnimatedSection
        className="py-16 sm:py-24"
        style={{ backgroundColor: '#F4F0E8', color: '#171513' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#171513]/15">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#8F5734] font-semibold">
                Studio Overview · Illustrative Demo Data
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2">
                Measured Standards Across Every Medium
              </h2>
            </div>
            <p className="text-xs text-[#5B5047]">
              Figures below represent illustrative studio parameters for demonstration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
            {HOME_STATS_DEMO.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="font-display text-5xl sm:text-6xl font-medium tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold">{stat.label}</p>
                <p className="text-xs text-[#5B5047]">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* 6. FAQ + Final CTA */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#171513] text-[#F4F0E8]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs uppercase tracking-[0.16em] text-[#D8C8B7]/75 mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
              Clarity Before Commission
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D8C8B7]/80 leading-relaxed">
              Everything you need to know about our design methodology, demo pricing disclosures, and collaboration timeline.
            </p>

            <div className="mt-8 p-6 rounded-xl border border-[#D8C8B7]/20 bg-[#211E1B]">
              <p className="font-display text-2xl font-medium mb-2">
                Ready to shape what comes next?
              </p>
              <p className="text-sm text-[#D8C8B7]/80 mb-5">
                Share your goals and timeline with our studio team.
              </p>
              <Link
                to="/contact"
                className="min-h-[44px] px-6 py-3 rounded-md bg-[#A66B45] text-[#F4F0E8] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#8E5836] transition-colors"
              >
                <span>Begin an Enquiry</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={STUDIO_FAQS} />
          </div>
        </div>
      </AnimatedSection>
    </PageShell>
  );
}
