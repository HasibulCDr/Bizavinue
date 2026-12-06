import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LanguageSelector } from './LanguageSelector';

export const Header: React.FC = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('header.home'), id: 'home', href: '#home' },
    { name: t('header.work'), id: 'work', href: '#work' },
    { name: t('header.process'), id: 'process', href: '#process' },
    { name: t('header.services'), id: 'services', href: '#services' },
    { name: t('header.contact'), id: 'contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-xs border-b border-[#E7EFE6]/80 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          id="brand-logo"
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-1.5 text-xl font-bold tracking-tight text-[#1E1E1E]"
        >
          <span>Bizavinue</span>
          <span className="inline-block w-2 h-2 rounded-full bg-[#8FA98B] transition-transform group-hover:scale-125"></span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              id={`nav-${link.id}`}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-[#5B5B5B] hover:text-[#1E1E1E] transition-colors relative py-1"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-3">
          <LanguageSelector />
          {/* Primary CTA */}
          <a
            id="header-contact-btn"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#8FA98B] hover:bg-[#789474] transition-all duration-200 shadow-xs hover:shadow-md"
          >
            <span>{t('header.talk')}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#1E1E1E] hover:bg-[#E7EFE6] transition-colors"
            aria-label={t('header.toggleMenu')}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="sm:hidden bg-white/98 border-b border-[#E7EFE6] px-6 py-5 shadow-lg flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200"
        >
          <div className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-4">
            <span className="text-sm font-medium text-[#5B5B5B]">{t('header.languageLabel')}</span>
            <LanguageSelector compact />
          </div>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-base font-medium text-[#1E1E1E] py-2 border-b border-neutral-100 last:border-0"
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-2 pt-2">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="w-full text-center py-2.5 px-4 rounded-full text-sm font-semibold text-white bg-[#8FA98B]"
            >
              {t('header.talk')}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
