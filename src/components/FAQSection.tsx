import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

const faqs = [
  {
    question: 'Can I work with Bizavinue?',
    answer:
      "If you're planning to start selling online or already have a seller account, we can help you set up, manage and improve your marketplace operations.",
  },
  {
    question: 'Which marketplaces do you support?',
    answer:
      'We currently provide seller account and management support for Meesho, Flipkart and Amazon.',
  },
  {
    question: "Can you help me if I don't have a seller account yet?",
    answer:
      'Yes. We can guide you through the initial requirements, account opening and setup process before your products go live.',
  },
  {
    question: 'Do I need GST registration to start selling?',
    answer:
      "GST requirements depend on your products, business situation and marketplace rules. I'll first understand your requirements and help you identify the applicable registration process.",
  },
  {
    question: 'What services are included in your packages?',
    answer:
      'Packages can include account opening and management, product listing, catalog optimisation, ads campaign optimisation, product suggestions, performance reviews and reconciliation. Check each plan for its exact inclusions.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[#F7F9F7] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E7EFE6] px-3 py-1 text-xs font-semibold text-[#40563E]">
            <span>Good to Know</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1E1E1E] sm:text-4xl">
            Questions Before Getting Started
          </h2>
          <p className="mt-2 text-base text-[#5B5B5B]">
            A few things you should know about working with Us.
          </p>
        </div>

        <div className="mx-auto max-w-3xl divide-y divide-[#8FA98B]/30 border-y border-[#8FA98B]/30">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index + 1}`;
            const answerId = `faq-answer-${index + 1}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[#1E1E1E] transition-colors hover:text-[#40563E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40563E] sm:text-lg"
                  >
                    <span className="min-w-0 flex-1">{faq.question}</span>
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
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#1E1E1E]">Still Have Questions?</h3>
            <p className="mt-1 text-sm leading-6 text-[#5B5B5B]">
              Have a specific requirement or need help choosing a plan? Get in touch and let's discuss your business.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-[#8FA98B]/60 bg-white px-5 py-2.5 text-sm font-semibold text-[#40563E] transition-colors hover:border-[#8FA98B] hover:bg-[#E7EFE6]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40563E]"
          >
            Talk to Us
          </a>
        </div>
      </div>
    </section>
  );
};
