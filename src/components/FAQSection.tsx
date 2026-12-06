import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const FAQSection: React.FC = () => {
  const { t } = useTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[#F7F9F7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E7EFE6] px-3 py-1 text-xs font-semibold text-[#40563E]">
            <span>{t('faq.eyebrow')}</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1E1E1E] sm:text-4xl">
            {t('faq.heading')}
          </h2>
          <p className="mt-2 text-base text-[#5B5B5B]">
            {t('faq.description')}
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-[#8FA98B]/30 border-y border-[#8FA98B]/30">
          {Array.from({ length: 5 }, (_, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index + 1}`;
            const answerId = `faq-answer-${index + 1}`;
            const question = t(`faq.questions.${index}.question`);
            const answer = t(`faq.questions.${index}.answer`);

            return (
              <div key={questionId}>
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#1E1E1E] transition-colors hover:text-[#40563E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40563E] sm:text-lg"
                  >
                    <span className="min-w-0 flex-1">{question}</span>
                    {isOpen ? (
                      <Minus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#8FA98B]" />
                    ) : (
                      <Plus aria-hidden="true" className="h-5 w-5 shrink-0 text-[#8FA98B]" />
                    )}
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 pr-8 text-sm leading-7 text-[#5B5B5B] sm:text-base">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#1E1E1E]">{t('faq.stillQuestions')}</h3>
            <p className="mt-1 text-sm leading-6 text-[#5B5B5B]">
              {t('faq.specificHelp')}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[#8FA98B]/60 bg-white px-5 py-2.5 text-sm font-semibold text-[#40563E] transition-colors hover:border-[#8FA98B] hover:bg-[#E7EFE6]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40563E]"
          >
            {t('faq.talk')}
          </a>
        </div>
      </div>
    </section>
  );
};
