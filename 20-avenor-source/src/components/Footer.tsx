import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/avenorData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    setStatus('subscribed');
    setFeedback(`Demo subscription recorded for ${trimmed}. Connect a newsletter provider to send dispatches.`);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t pt-16 pb-12"
      style={{
        backgroundColor: '#141312',
        color: '#F4F0E8',
        borderColor: 'rgba(244, 240, 232, 0.12)',
      }}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <Link to="/" className="inline-block text-[#F4F0E8]">
                <BrandMark />
              </Link>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D8C8B7]/85">
                Digital Experiences. Beyond Ordinary. An independent design and architecture practice crafting visual identities, editorial flagships, and tactile collections.
              </p>
            </div>

            {/* Newsletter Demo Form */}
            <div className="max-w-md">
              <p className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7]/70 mb-3">
                Editorial Dispatch (Demo Subscription)
              </p>
              <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="name@studio.com"
                  className="flex-1 min-h-[44px] px-4 py-2.5 rounded-md bg-white/5 border border-white/15 text-sm text-[#F4F0E8] placeholder:text-[#D8C8B7]/50 focus:outline-none focus:border-[#C5A982]"
                />
                <button
                  type="submit"
                  className="min-h-[44px] px-5 py-2.5 rounded-md bg-[#F4F0E8] text-[#171513] text-xs font-semibold uppercase tracking-wider hover:bg-[#D8C8B7] transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
              {status !== 'idle' && (
                <p
                  role="status"
                  className={`mt-2.5 text-xs flex items-center gap-1.5 ${
                    status === 'error' ? 'text-amber-300' : 'text-[#D8C8B7]'
                  }`}
                >
                  {status === 'subscribed' && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span>{feedback}</span>
                </p>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7]/70 font-sans font-semibold mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-[#F4F0E8]/85 hover:text-white av-underline-link transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7]/70 font-sans font-semibold mb-4">
              Disciplines
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F4F0E8]/80">
              <li>
                <Link to="/services#creative-strategy" className="hover:text-white transition-colors">
                  Creative Strategy
                </Link>
              </li>
              <li>
                <Link to="/services#brand-identity" className="hover:text-white transition-colors">
                  Brand Identity
                </Link>
              </li>
              <li>
                <Link to="/services#website-experiences" className="hover:text-white transition-colors">
                  Website Experiences
                </Link>
              </li>
              <li>
                <Link to="/services#ecommerce-design" className="hover:text-white transition-colors">
                  E-commerce Design
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-xs uppercase tracking-[0.14em] text-[#D8C8B7]/70 font-sans font-semibold mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-sm">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.note}
                      className="inline-flex items-center gap-1.5 text-[#F4F0E8]/85 hover:text-white transition-colors"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#D8C8B7] hover:text-white transition-colors w-fit min-h-[40px]"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D8C8B7]/65">
          <p>© {new Date().getFullYear()} AVENOR. Original digital experience showcase.</p>
          <p>Illustrative collections, pricing & benchmarks presented for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
