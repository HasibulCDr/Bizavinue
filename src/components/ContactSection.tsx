import React from 'react';
import { Mail, PhoneCall, MapPin, Calendar, Clock, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';

interface ContactSectionProps {
  profile: ProfileData;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const email = 'businessavenuofficial@gmail.com'
  const subject = 'Enquiry about Bizavinue services';
  const body = `Hi Bizavinue,

I'm interested in your e-commerce management services.

And I want to Grow my e-Commerce Business.

I'd like to discuss my business requirements and understand how we can get started.

Thank you.`;
  const gmailUrl = `https://mail.google.com/mail/u/0/?${new URLSearchParams({
    to: email,
    su: subject,
    body,
    tf: 'cm',
  }).toString()}`;

  return (
    <section id="contact" className="py-16 md:py-24 bg-[#F7F9F7] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7EFE6] text-xs font-semibold text-[#40563E] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#8FA98B]" />
            <span>Start Conversation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight">
            Let's Grow Your Business
          </h2>
          <p className="text-base text-[#5B5B5B] mt-2 leading-relaxed">
            Whether you're setting up your first seller account or need help managing an existing one, tell us what you have in mind. We'll discuss the right next step for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Direct Info & Quick Action CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-white p-8 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div>
              <div className="text-xs font-bold text-[#8FA98B] uppercase tracking-wider mb-2">
                Get In Touch
              </div>
              <h3 className="text-2xl font-bold text-[#1E1E1E] mb-6">
                Start a Conversation
              </h3>

              {/* Info Cards Grid */}
              <div className="space-y-4 mb-8">
                {/* Email Item */}
                <div className="p-4 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#E7EFE6] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#8FA98B]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#5B5B5B]">Official Email</div>
                      <div className="text-sm sm:text-base font-bold text-[#1E1E1E] truncate">
                        businessavenuofficial@gmail.com
                      </div>
                    </div>
                  </div>

                  <a
                    id="copy-email-btn"
                    href={gmailUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-white border border-neutral-200 hover:border-[#8FA98B] text-[#5B5B5B] hover:text-[#1E1E1E] transition-colors shrink-0 shadow-2xs"
                    title="Email us"
                    aria-label="Email us"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>

                {/* Location */}
                <div className="p-4 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7EFE6] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#8FA98B]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#5B5B5B]">Location</div>
                    <div className="text-sm font-bold text-[#1E1E1E]">Bankra Kabar Para • West Bengal</div>
                  </div>
                </div>

                {/* Availability Status */}
                <div className="p-4 rounded-2xl bg-[#E7EFE6]/60 border border-[#8FA98B]/30 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-[#8FA98B]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#40563E] font-medium">Priority Support</div>
                    <div className="text-sm font-bold text-[#1E1E1E] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      24/7 Available
                    </div>
                  </div>
                </div>

                {/* Turnaround Time */}
                <div className="p-4 rounded-2xl bg-[#F7F9F7] border border-neutral-200/70 flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#E7EFE6] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-[#8FA98B]" />
                  </div>
                  <div>
                    <div className="text-xs text-[#5B5B5B]">First Listing</div>
                    <div className="text-sm font-bold text-[#1E1E1E]">Under 1 hour after Account Opening</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="pt-6 border-t border-neutral-200/70 flex flex-col sm:flex-row gap-3">
              <a
                id="contact-email-cta"
                href="tel:+918100419134"
                className="flex-1 py-3.5 px-6 rounded-full bg-[#8FA98B] hover:bg-[#789474] text-white text-sm font-semibold transition-all duration-200 shadow-xs flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Call Bizavinue</span>
              </a>

              <a
                id="contact-social-cta"
                href="https://wa.me/8100419134?text=Hey%20Bizavinue,%20I%20want%20to%20grow%20business%20online!"
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3.5 px-6 rounded-full bg-white hover:bg-[#03990d] border border-neutral-200 text-black hover:text-white text-sm font-semibold transition-all duration-200 shadow-2xs flex items-center justify-center gap-2"
              >
                <img src="/assets/whatsapp-icon.png" alt="" aria-hidden="true" className="w-6 h-6" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Location Map */}
          <div className="lg:col-span-6 flex flex-col">
            <div
              id="location-map"
              className="relative h-full min-h-[380px] rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200/80 shadow-xs"
            >
              <iframe
                title="Bizavinue location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d801.1600366536128!2d88.27428379423783!3d22.609519813451925!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02798e894259fb%3A0x7dd8dcbf76aa47b!2sBizavinue!5e1!3m2!1sen!2sin!4v1796565821424!5m2!1sen!2sin"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
