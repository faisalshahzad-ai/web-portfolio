import { motion } from 'motion/react';
import { ArrowUpRight, Clock, Globe, Mail, MapPin } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { AVENOR_IMAGES, HOME_HIGHLIGHT_SLIDES, SOCIAL_LINKS } from '../data/avenorData';
import { AnimatedSection } from '../components/AnimatedSection';
import { CinemaBackdrop } from '../components/CinemaBackdrop';
import { ContactForm } from '../components/ContactForm';
import { HorizontalSlider } from '../components/HorizontalSlider';
import { ImageCard } from '../components/ImageCard';
import { PageShell } from '../components/PageShell';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';

  return (
    <PageShell theme="contact">
      {/* 1. Full-Width Obsidian & Champagne Visual Introduction */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden bg-[#171717] text-[#F7F5F0]">
        <CinemaBackdrop
          posterSrc={AVENOR_IMAGES.contactGallery}
          posterAlt="Minimalist obsidian reception desk under a warm champagne linear light fixture"
          scrimClassName="bg-gradient-to-t from-[#171717] via-[#171717]/65 to-[#171717]/40"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.18em] text-[#C5A982] mb-4"
          >
            Private Commission & Studio Desk
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.06] max-w-4xl"
          >
            Let&apos;s Create Something Remarkable.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.16 }}
            className="mt-5 max-w-xl text-base sm:text-lg text-[#F7F5F0]/80 leading-relaxed"
          >
            Have an idea, a project, or an opportunity? We&apos;d love to hear about it.
          </motion.p>
        </div>
      </section>

      {/* 2. Contact Information & Validated Enquiry Form (Warm White #F7F5F0) */}
      <section className="py-16 sm:py-24 bg-[#F7F5F0] text-[#171717]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Studio Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#7A613E] font-semibold mb-3">
                Direct Channels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium">
                Start a Dialogue
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#454545] leading-relaxed">
                Complete the enquiry brief to validate your project scope, or reach out using the studio details below.
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#171717]/12 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 mt-1 text-[#7A613E] shrink-0" />
                <div>
                  <p className="font-semibold">Studio Desk</p>
                  <p className="text-[#454545]">studio@avenor.example (Configurable)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 mt-1 text-[#7A613E] shrink-0" />
                <div>
                  <p className="font-semibold">Atelier Presence</p>
                  <p className="text-[#454545]">Zurich · Milan · Global Remote Collaboration</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 mt-1 text-[#7A613E] shrink-0" />
                <div>
                  <p className="font-semibold">Studio Hours</p>
                  <p className="text-[#454545]">Monday – Friday · 09:00 – 18:00 CET</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Globe className="w-4 h-4 mt-1 text-[#7A613E] shrink-0" />
                <div>
                  <p className="font-semibold">Social Channels (Configurable)</p>
                  <div className="mt-1.5 flex flex-wrap gap-4">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#171717] hover:text-[#7A613E] transition-colors"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm defaultService={requestedService} />
          </div>
        </div>
      </section>

      {/* 3. Horizontal Atelier Environments Slider (Black #171717) */}
      <AnimatedSection className="py-16 sm:py-24 bg-[#171717] text-[#F7F5F0] border-t border-white/10">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#C5A982]">
                Inspiration Index
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Explore Recent Visual Territories
              </h2>
            </div>
            <p className="text-sm text-[#F7F5F0]/70">
              Reference any visual mood in your enquiry brief above.
            </p>
          </div>

          <HorizontalSlider
            items={HOME_HIGHLIGHT_SLIDES}
            ariaLabel="AVENOR visual territories"
            renderItem={(item) => (
              <ImageCard
                src={item.image}
                alt={item.title}
                aspectClass="aspect-[16/10]"
                kicker={item.kicker}
                caption={item.title}
              />
            )}
          />
        </div>
      </AnimatedSection>
    </PageShell>
  );
}
