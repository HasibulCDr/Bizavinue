import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages, SupportedLanguage } from '../i18n';

const languages: Array<{ code: SupportedLanguage; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'hi', label: 'हिन्दी' },
];

interface LanguageSelectorProps {
  compact?: boolean;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ compact = false }) => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const currentLanguage = supportedLanguages.includes(i18n.resolvedLanguage as SupportedLanguage)
    ? (i18n.resolvedLanguage as SupportedLanguage)
    : 'en';
  const selectedLanguage = languages.find(({ code }) => code === currentLanguage) ?? languages[0];

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleOptionKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | undefined;
    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % languages.length;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + languages.length) % languages.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = languages.length - 1;
    }

    if (nextIndex !== undefined) {
      event.preventDefault();
      optionRefs.current[nextIndex]?.focus();
    }
  };

  const chooseLanguage = (language: SupportedLanguage) => {
    const scrollPosition = { top: window.scrollY, left: window.scrollX };
    void i18n.changeLanguage(language).then(() => {
      window.requestAnimationFrame(() => {
        window.scrollTo({ ...scrollPosition, behavior: 'auto' });
        window.requestAnimationFrame(() => {
          window.scrollTo({ ...scrollPosition, behavior: 'auto' });
        });
      });
    });
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={t('header.chooseLanguage')}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' && !isOpen) {
            event.preventDefault();
            setIsOpen(true);
            window.requestAnimationFrame(() => {
              const selectedIndex = languages.findIndex(({ code }) => code === currentLanguage);
              optionRefs.current[selectedIndex]?.focus();
            });
          }
        }}
        className={`inline-flex items-center gap-1.5 rounded-full border border-neutral-200/80 bg-white ${compact ? 'px-2.5' : 'px-3'} py-1.5 text-xs font-medium text-[#5B5B5B] shadow-xs transition-colors hover:text-[#1E1E1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8FA98B]`}
      >
        <Languages aria-hidden="true" className="h-3.5 w-3.5 text-[#8FA98B]" />
        <span>{selectedLanguage.label}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-[#8FA98B] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          aria-label={t('header.languageOptions')}
          className="absolute right-0 top-full z-[60] mt-2 min-w-36 origin-top-right animate-in fade-in zoom-in-95 duration-150 rounded-xl border border-neutral-200/80 bg-white p-1.5 shadow-lg"
        >
          {languages.map(({ code, label }, index) => {
            const isSelected = code === currentLanguage;
            return (
              <button
                key={code}
                ref={(option) => {
                  optionRefs.current[index] = option;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={isSelected}
                onClick={() => chooseLanguage(code)}
                onKeyDown={(event) => handleOptionKeyDown(event, index)}
                className={`flex w-full items-center justify-between gap-5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#8FA98B] ${
                  isSelected
                    ? 'bg-[#E7EFE6] font-semibold text-[#40563E]'
                    : 'text-[#1E1E1E] hover:bg-[#F7F9F7]'
                }`}
              >
                <span>{label}</span>
                {isSelected && <Check aria-hidden="true" className="h-4 w-4 text-[#789474]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
