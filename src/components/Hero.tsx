import React from 'react';
import { ArrowUpRight, ArrowDown, Clock, Eye, CheckCircle2 } from 'lucide-react';
import { ProfileData } from '../types';

interface HeroProps {
  profile: ProfileData;
  onWatchReel: () => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, onWatchReel }) => {
  const handleScrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.querySelector('#work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.querySelector('#contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden relative">
      {/* Soft background ambient glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-72 bg-[#E7EFE6]/60 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Pill */}
            <div
              id="hero-eyebrow"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E7EFE6] border border-[#8FA98B]/30 text-sm font-semibold text-[#40563E] mb-5 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#8FA98B] animate-pulse"></span>
              <span>👋 Trusted by 10+ Online Sellers</span>
            </div>

            {/* Main Headline */}
            <h1
              id="hero-headline"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1E1E1E] tracking-tight leading-[1.15] mb-6"
            >
              Your Online Business{' '}
              <span className="text-[#8FA98B] relative inline-block">
                Deserve the Right Support.
                <svg
                  className="absolute -bottom-1.5 left-0 w-full text-[#8FA98B]/30"
                  viewBox="0 0 250 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3 9C60 3 180 3 247 9"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtext */}
            <p
              id="hero-subtext"
              className="text-lg sm:text-xl text-[#5B5B5B] leading-relaxed max-w-2xl mb-6 font-normal"
            >
              We help new and existing sellers across West Bengal, handle the work behind selling on Meesho, Flipkart, and Amazon.
            </p>

            <div
              id="hero-trust-strip"
              className="hero-marketplace-strip"
              role="list"
              aria-label="Marketplace platforms"
            >
              {[
                { id: 'meesho', name: 'Meesho', logo: '/assets/meeshoLogo.svg' },
                { id: 'flipkart', name: 'Flipkart', logo: '/assets/flipkart-logo.svg' },
                { id: 'amazon', name: 'Amazon', logo: '/assets/amazon-logo.svg' },
              ].map((marketplace) => (
                <div
                  key={marketplace.id}
                  className={`marketplace-card marketplace-card--${marketplace.id}`}
                  role="listitem"
                >
                  <img
                    src={marketplace.logo}
                    alt={`${marketplace.name} logo`}
                    className="marketplace-card__logo"
                  />
                  {marketplace.id === 'flipkart' && (
                    <span className="marketplace-card__name">{marketplace.name}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <a
                id="hero-view-work-btn"
                href="#work"
                onClick={handleScrollToWork}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#8FA98B] hover:bg-[#789474] text-white text-base font-semibold transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 group"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>

              <a
                id="hero-watch-reel-btn"
                href="#contact"
                onClick={handleScrollToContact}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-[#E7EFE6]/50 border border-neutral-200 text-[#1E1E1E] text-base font-medium transition-all duration-200 shadow-2xs hover:shadow-xs flex items-center justify-center gap-2.5 group"
              >
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Let's talk</span>
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual & Floating Cards */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-sm sm:max-w-md">
              {/* Decorative subtle backdrop frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#E7EFE6] to-white rounded-3xl -rotate-1 shadow-xs -z-10" />

              {/* Main Photo Card */}
              <div
                id="hero-photo-card"
                className="relative rounded-2xl overflow-hidden bg-white border border-neutral-200/80 shadow-md aspect-[4/5]"
              >
                <img
                  src={'/assets/Modern Green Seller Dashboard.png'}
                  alt="Modern green seller dashboard"
                  className="w-full h-full object-contain object-center bg-white transition-transform duration-700 hover:scale-[1.02]"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />

                {/* Subtle bottom gradient overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {/* In-photo status pill */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/40 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs font-semibold text-[#1E1E1E]">First listing under 1 hour of Account Opening</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleScrollToContact}
                    className="text-[11px] font-medium text-[#5B5B5B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FA98B]"
                  >
                    Let's Start
                  </button>
                </div>
              </div>

              {/* Top-Right Floating Badge: Years Editing */}
              <div
                id="hero-floating-badge-1"
                className="absolute -top-7 right-0 sm:-right-6 bg-white rounded-2xl p-3.5 shadow-md border border-[#E7EFE6] flex items-center gap-3 animate-in fade-in zoom-in duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E7EFE6] flex items-center justify-center">
                  <img
                    src="/assets/hero-badge-icon.png"
                    alt=""
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1E1E1E]">4.8+</div>
                  <div className="text-xs text-[#5B5B5B]">3193 Reviews</div>
                </div>
              </div>

              {/* Bottom-Left Floating Badge: Retention Metric */}
              <div
                id="hero-floating-badge-2"
                className="absolute -bottom-12 left-0 sm:-left-6 bg-white rounded-2xl p-3.5 shadow-md border border-[#E7EFE6] flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E7EFE6] flex items-center justify-center">
                  <img
                    src="/assets/order-icon.png"
                    alt=""
                    className="w-6 h-6 object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1E1E1E]">New Orders</div>
                  <div className="text-xs text-[#5B5B5B]">Girls Regular Frok - ₹349</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
