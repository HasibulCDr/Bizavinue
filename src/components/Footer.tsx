import React from 'react';
import { ArrowUp, Facebook, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProfileData } from '../types';

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  const { t } = useTranslation();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: t('header.home'), href: '#home' },
    { name: t('header.work'), href: '#work' },
    { name: t('header.services'), href: '#services' },
    { name: t('header.process'), href: '#process' },
    { name: t('header.contact'), href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white border-t border-[#E7EFE6] py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Top Row: Logo, Tagline & Socials */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-neutral-100">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-1.5 text-xl font-bold tracking-tight text-[#1E1E1E] mb-2"
            >
              <span>Bizavinue</span>
              <span className="w-2 h-2 rounded-full bg-[#8FA98B]"></span>
            </a>
            <p className="text-sm text-[#5B5B5B] max-w-sm">
              {t('footer.description')}
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-[#5B5B5B] hover:text-[#1E1E1E] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href='https://www.instagram.com/bizavinue?cnvx=dXJ6Z3FpZnZiMGUw'
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-[#F7F9F7] border border-neutral-200/80 flex items-center justify-center text-[#5B5B5B] hover:text-[#1E1E1E] hover:border-[#8FA98B] hover:bg-[#E7EFE6]/50 transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://www.facebook.com/share/1G694Emmw3/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-10 h-10 rounded-full bg-[#F7F9F7] border border-neutral-200/80 flex items-center justify-center text-[#5B5B5B] hover:text-[#1E1E1E] hover:border-[#8FA98B] hover:bg-[#E7EFE6]/50 transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Row: Copyright & Scroll to top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5B5B5B]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Bizavinue. {t('footer.copyright')}</span>
            <span>•</span>
            <span className="text-[#8FA98B] font-medium">{t('footer.businessDescription')}</span>
          </div>

          <button
            onClick={scrollToTop}
            aria-label={t('footer.backToTop')}
            className="flex items-center gap-1.5 font-medium text-[#1E1E1E] hover:text-[#8FA98B] transition-colors"
          >
            <span>{t('footer.backToTop')}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
