import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AVENOR_IMAGES, SERVICES_LIST, STUDIO_FAQS } from '../data/avenorData';
import { AnimatedSection, RevealMask } from '../components/AnimatedSection';
import { CinemaBackdrop } from '../components/CinemaBackdrop';
import { FaqAccordion } from '../components/FaqAccordion';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { ImageCard } from '../components/ImageCard';
import { PageShell } from '../components/PageShell';

export default function Services() {
  const [activeDiscipline, setActiveDiscipline] = useState(SERVICES_LIST[0].id);

  const selectedService =
    SERVICES_LIST.find((s) => s.id === activeDiscipline) ?? SERVICES_LIST[0];

  return (
    <PageShell theme="services">
      {/* 1. Midnight Blue Architectural Hero */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-[#172A35] text-[#F3F5F4]">
        <CinemaBackdrop
          posterSrc={AVENOR_IMAGES.servicesStudio}
          posterAlt="Architectural digital design studio overlooking twilight harbor waters"
          scrimClassName="bg-gradient-to-t from-[#172A35] via-[#172A35]/70 to-[#172A35]/45"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.18em] text-[#C5D0D3] mb-4"
          >
            Capabilities & Craft
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] max-w-4xl"
          >
            Designed With Purpose. Created To Inspire.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.16 }}
            className="mt-6 max-w-xl text-base sm:text-lg text-[#C5D0D3] leading-relaxed"
          >
            From the first idea to the final experience, every detail is thoughtfully designed to make an impression.
          </motion.p>

          {/* Service Quick-Jump Index */}
          <div className="mt-10 flex flex-wrap gap-2">
            {SERVICES_LIST.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                onClick={() => setActiveDiscipline(service.id)}
                className="min-h-[40px] px-4 py-2 rounded-md border border-[#C5D0D3]/25 bg-[#1F3542]/70 text-xs font-medium text-[#F3F5F4] hover:bg-[#8299A5] hover:text-[#172A35] transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2"
              >
                <span className="font-mono-tabular opacity-75">{service.number}</span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Sliding Service Showcase */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#1F3542] text-[#F3F5F4] border-t border-[#C5D0D3]/15">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#C5D0D3]">
                Interactive Disciplines
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Six Ways We Build Digital Distinction
              </h2>
            </div>
            <p className="text-xs text-[#C5D0D3]/80">
              Slide to compare deliverables and illustrative project scopes.
            </p>
          </div>

          <HorizontalSlider
            items={SERVICES_LIST}
            ariaLabel="AVENOR six core services"
            renderItem={(service) => (
              <div className="rounded-xl overflow-hidden border border-[#C5D0D3]/18 bg-[#172A35] h-full flex flex-col">
                <ImageCard
                  src={service.image}
                  alt={service.title}
                  aspectClass="aspect-[16/10]"
                  objectPosition={service.objectPosition}
                  kicker={`${service.number} ${service.duration}`}
                  caption={service.title}
                  cursorLabel="Explore"
                  onClick={() => {
                    setActiveDiscipline(service.id);
                    document.getElementById(service.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <p className="text-sm text-[#C5D0D3] leading-relaxed">
                    {service.headline}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-[#C5D0D3]/12 text-xs">
                    <span className="text-[#8299A5] font-medium">{service.indicativeRange}</span>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="font-semibold text-[#F3F5F4] hover:underline"
                    >
                      Enquire →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </AnimatedSection>

      {/* 3. Alternating Image & Text Service Detail Sections (Cloud White #F3F5F4) */}
      <section className="py-20 sm:py-28 bg-[#F3F5F4] text-[#172A35]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 space-y-20 sm:space-y-28">
          {SERVICES_LIST.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <RevealMask className="rounded-xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover"
                      style={{ objectPosition: service.objectPosition }}
                    />
                  </RevealMask>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-mono-tabular uppercase tracking-[0.14em] text-[#4C6673] font-semibold">
                    {service.number} {service.duration} <span aria-hidden="true">·</span> {service.indicativeRange}
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-medium leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-base sm:text-lg font-medium text-[#2A3F4B]">
                    {service.headline}
                  </p>
                  <p className="text-sm sm:text-base leading-relaxed text-[#3E5562]">
                    {service.description}
                  </p>

                  <ul className="pt-2 space-y-2.5 border-t border-[#172A35]/12">
                    {service.deliverables.map((del) => (
                      <li key={del} className="flex items-center gap-2.5 text-sm text-[#172A35]">
                        <Check className="w-4 h-4 text-[#5A7583] shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="min-h-[44px] px-6 py-3 rounded-md bg-[#172A35] text-[#F3F5F4] text-xs font-semibold uppercase tracking-[0.14em] inline-flex items-center gap-2 hover:bg-[#325163] transition-colors"
                    >
                      <span>Enquire About {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Scope Selector & FAQ (Midnight Blue #172A35) */}
      <AnimatedSection className="py-20 sm:py-28 bg-[#172A35] text-[#F3F5F4]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.16em] text-[#8299A5]">
              Interactive Scope Explorer (Illustrative Demo)
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium">
              Preview a Discipline Blueprint
            </h2>

            <div className="flex flex-wrap gap-2">
              {SERVICES_LIST.map((s) => {
                const isSelected = s.id === selectedService.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveDiscipline(s.id)}
                    className="min-h-[40px] px-3.5 py-2 rounded-md text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: isSelected ? '#C5D0D3' : '#1F3542',
                      color: isSelected ? '#172A35' : '#F3F5F4',
                    }}
                  >
                    {s.title}
                  </button>
                );
              })}
            </div>

            <div className="p-6 rounded-xl border border-[#C5D0D3]/20 bg-[#1F3542] space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-medium">
                  {selectedService.number} {selectedService.title}
                </h3>
                <span className="text-xs font-mono-tabular text-[#C5D0D3]">
                  {selectedService.duration}
                </span>
              </div>
              <p className="text-sm text-[#C5D0D3] leading-relaxed">
                {selectedService.description}
              </p>
              <p className="text-xs font-semibold text-[#F3F5F4]">
                {selectedService.indicativeRange} (Illustrative Demo Estimate)
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent(selectedService.title)}`}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F5F4] av-underline-link"
              >
                <span>Request Custom Proposal</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <FaqAccordion items={STUDIO_FAQS} />
          </div>
        </div>
      </AnimatedSection>
    </PageShell>
  );
}
