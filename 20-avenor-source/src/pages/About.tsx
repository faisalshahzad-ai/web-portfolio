import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ABOUT_MILESTONES, AVENOR_IMAGES, EXPLORE_WORKS } from '../data/avenorData';
import { AnimatedSection, ParallaxFrame, RevealMask } from '../components/AnimatedSection';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { ImageCard } from '../components/ImageCard';
import { PageShell } from '../components/PageShell';

const PROCESS_CARDS = [
  {
    step: '01 · Immersion',
    title: 'Listening & Spatial Audit',
    detail: 'Understanding cultural context, visual heritage, and audience rhythm.',
    image: AVENOR_IMAGES.exploreAtelier,
  },
  {
    step: '02 · Architecture',
    title: 'Typographic & Layout System',
    detail: 'Establishing proportion, grid hierarchy, and distinct colour temperatures.',
    image: AVENOR_IMAGES.homeHero,
  },
  {
    step: '03 · Motion & Craft',
    title: 'Kinetic Choreography',
    detail: 'Refining scroll timing, image transitions, and tactile interactive states.',
    image: AVENOR_IMAGES.servicesStudio,
  },
  {
    step: '04 · Stewardship',
    title: 'Launch & Living Evolution',
    detail: 'Rigorous cross-device QA, accessibility verification, and modular documentation.',
    image: AVENOR_IMAGES.contactGallery,
  },
];

export default function About() {
  return (
    <PageShell theme="about">
      {/* 1. Split Editorial Hero (Warm White #F5F0E8 & Deep Olive #343C30) */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-4">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xs uppercase tracking-[0.18em] text-[#6F5D3A] font-semibold mb-5"
              >
                Brand Story & Philosophy
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.08 }}
                className="font-display text-5xl sm:text-7xl font-medium leading-[1.02] text-[#343C30]"
              >
                Creating What Comes Next.
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.18 }}
              className="max-w-xl space-y-6"
            >
              <p className="text-lg sm:text-xl leading-relaxed text-[#434D3E]">
                We believe meaningful digital experiences begin with curiosity, thoughtful ideas, and a commitment to exceptional execution.
              </p>
              <div className="pt-4 border-t border-[#343C30]/15 flex flex-wrap gap-8 text-xs text-[#5A6254]">
                <span>Independent Practice</span>
                <span>Zurich · Kyoto · New York (Remote)</span>
                <span>Founded Around Craft</span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <RevealMask className="h-full min-h-[380px] rounded-xl overflow-hidden">
              <img
                src={AVENOR_IMAGES.aboutMonograph}
                alt="Sunlit Mediterranean archway framed by deep olive linen drapery"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </RevealMask>
          </div>
        </div>
      </section>

      {/* 2. Subtle Editorial Marquee Divider */}
      <div
        className="border-y border-[#343C30]/15 py-4 overflow-hidden bg-[#EAE3D6] text-[#343C30]"
        aria-hidden="true"
      >
        <div className="av-marquee-track font-display text-2xl sm:text-3xl italic tracking-wide opacity-80">
          <span className="mx-8">Curiosity · Proportion · Restraint · Permanence · Tactility</span>
          <span className="mx-8">Curiosity · Proportion · Restraint · Permanence · Tactility</span>
          <span className="mx-8">Curiosity · Proportion · Restraint · Permanence · Tactility</span>
          <span className="mx-8">Curiosity · Proportion · Restraint · Permanence · Tactility</span>
        </div>
      </div>

      {/* 3. Asymmetric Storytelling & Philosophy (Deep Olive #343C30) */}
      <AnimatedSection
        className="py-20 sm:py-28"
        style={{ backgroundColor: '#343C30', color: '#F5F0E8' }}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B59A68]">
              Our Ethos
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
              Quiet confidence outlasts visual noise.
            </h2>
            <p className="text-base leading-relaxed text-[#F5F0E8]/85">
              Much of the modern web is engineered to shout. AVENOR takes the opposite stance: give ideas room to breathe, pair enduring typography with honest photography, and let motion serve comprehension.
            </p>
            <p className="text-base leading-relaxed text-[#C9C0B2]">
              Every colour palette we compose—whether warm limestone, midnight harbor slate, or deep olive stone—is calibrated to mirror the emotional temperature of the work inside it.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ParallaxFrame
              src={AVENOR_IMAGES.homeHero}
              alt="Architectural stone salon showing warm golden hour depth"
              className="aspect-[16/10] rounded-xl w-full"
            />
          </div>
        </div>
      </AnimatedSection>

      {/* 4. Horizontal Creative Process Slider */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#F5F0E8] text-[#343C30]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6F5D3A] font-semibold">
                Creative Process
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                From Curiosity to Execution
              </h2>
            </div>
            <p className="text-sm text-[#5A6254]">
              Slide through our four-stage studio rhythm.
            </p>
          </div>

          <HorizontalSlider
            items={PROCESS_CARDS}
            ariaLabel="AVENOR creative process stages"
            renderItem={(card) => (
              <div className="rounded-xl overflow-hidden border border-[#343C30]/14 bg-[#EAE3D6]">
                <ImageCard
                  src={card.image}
                  alt={card.title}
                  aspectClass="aspect-[4/3]"
                  kicker={card.step}
                  caption={card.title}
                />
                <p className="p-5 text-sm text-[#434D3E] leading-relaxed">
                  {card.detail}
                </p>
              </div>
            )}
          />
        </div>
      </AnimatedSection>

      {/* 5. Milestones & Final CTA */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#EAE3D6] text-[#343C30] border-t border-[#343C30]/12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs uppercase tracking-[0.16em] text-[#6F5D3A] font-semibold">
              Studio Chapters
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium mt-2">
              Milestones & Evolution
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ABOUT_MILESTONES.map((m) => (
              <div
                key={m.year}
                className="pt-6 border-t border-[#343C30]/25 space-y-3"
              >
                <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#6F5D3A] font-semibold">
                  {m.year} <span aria-hidden="true">·</span> {m.chapter}
                </p>
                <h3 className="font-display text-2xl font-medium leading-snug">
                  {m.title}
                </h3>
                <p className="text-sm text-[#434D3E] leading-relaxed">
                  {m.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl p-8 sm:p-12 bg-[#343C30] text-[#F5F0E8] flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.16em] text-[#B59A68] mb-2">
                Collaborate With AVENOR
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-medium">
                Bring clarity and permanence to your next digital chapter.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="min-h-[46px] px-6 py-3 rounded-md bg-[#B59A68] text-[#1F241D] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#F5F0E8] transition-colors"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/explore"
                className="min-h-[46px] px-6 py-3 rounded-md border border-[#C9C0B2]/40 text-[#F5F0E8] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-white/10 transition-colors"
              >
                <span>View Selected Work ({EXPLORE_WORKS.length})</span>
              </Link>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </PageShell>
  );
}
