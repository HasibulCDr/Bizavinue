import React from 'react';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services }) => {
  const { t } = useTranslation();

  return (
    <section id="services" className="py-16 md:py-24 bg-white border-t border-[#E7EFE6]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E7EFE6] text-xs font-semibold text-[#40563E] mb-3">
            <span>{t('services.eyebrow')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E1E1E] tracking-tight">
            {t('services.heading')}
          </h2>
          <p className="text-base text-[#5B5B5B] mt-2">
            {t('services.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => {
            const serviceKey = `services.plans.${service.id}`;
            const planTitle = t(`${serviceKey}.title`);
            const features = service.features.map((_, featureIndex) =>
              t(`${serviceKey}.features.${featureIndex}`),
            );
            const isRecommended = service.title === 'Starter';
            const isMostPopular = service.price === '₹4,500';
            const hasBadge = isRecommended || isMostPopular;

            return (
              <div
                key={service.id}
                id={`service-card-${index}`}
                className={`flex h-full min-h-[40rem] flex-col rounded-2xl border bg-[#F7F9F7] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 max-[767px]:box-border max-[767px]:min-w-0 max-[767px]:w-[86vw] max-[767px]:max-w-[360px] max-[767px]:justify-self-center ${
                  hasBadge ? 'relative' : ''
                } ${
                  isMostPopular
                    ? 'border-[#8FA98B]/70 shadow-md hover:border-[#8FA98B] hover:shadow-md'
                    : 'border-neutral-200/80 shadow-sm hover:border-[#8FA98B]/50 hover:shadow-md'
                }`}
              >
                {hasBadge && (
                  <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#8FA98B]/40 bg-[#E7EFE6] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#40563E] shadow-sm">
                    {isRecommended ? t('services.recommended') : t('services.mostPopular')}
                  </span>
                )}
                <div className={hasBadge ? 'mt-4' : undefined}>
                  <h3 className="text-xl font-bold tracking-tight text-[#1E1E1E]">
                    {planTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#5B5B5B]"></p>
                  <p className="mt-3 flex flex-wrap items-baseline gap-2 text-3xl font-extrabold tracking-tight text-[#1E1E1E]">
                    <span>{service.price}</span>
                    {service.originalPrice && (
                      <>
                        <del className="text-base font-normal tracking-normal text-[#737373]">
                          {service.originalPrice}
                        </del>
                        <span className="price-period-shine whitespace-nowrap text-xs font-normal tracking-normal text-[#737373]">
                          {t('services.firstMonth')}
                        </span>
                      </>
                    )}
                  </p>
                  <p className="mt-2 text-sm text-[#5B5B5B]">{t(`${serviceKey}.detail`)}</p>
                </div>

                <div className="mt-7 flex flex-1 flex-col border-t border-neutral-200/70 pt-5">
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-[#1E1E1E]">
                    {t('services.included')}
                  </h4>
                  {service.featureNote && (
                    <p className="mb-1 text-xs leading-5 text-[#5B5B5B]">
                    </p>
                  )}
                  {service.features.length > 0 ? (
                    <ul className="space-y-4">
                      {features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3 text-sm leading-6 text-[#5B5B5B]">
                          <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#8FA98B]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm leading-6 text-[#5B5B5B]">{t('services.inclusionsToBeAdded')}</p>
                  )}
                </div>

                <a
                  href="#contact"
                  aria-label={t('services.getStarted', { plan: planTitle })}
                  className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full bg-[#8FA98B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#789474] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40563E]"
                >
                  {t('services.grow')}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
