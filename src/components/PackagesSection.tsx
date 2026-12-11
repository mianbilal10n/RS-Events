import React from 'react';
import { Check } from 'lucide-react';
import { DecorationPackage, businessConfig } from '../config/BusinessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

interface PackagesSectionProps {
  onSelectPackage: (pkg: DecorationPackage) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackage,
}) => {
  const { t, language, isRTL } = useLanguage();

  // Strictly hidden until owner confirms actual package details and inclusions
  if (!businessConfig.packagesConfirmed || businessConfig.packages.length === 0) {
    return null;
  }

  return (
    <section
      id="packages"
      className="w-full bg-[#F6F4EF] py-20 sm:py-28 lg:py-32 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p
            className={`text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'text-xs uppercase tracking-[0.24em] font-medium'
            }`}
          >
            {t.packages.kicker}
          </p>
          <h2
            className={`text-[#0A0A0A] mb-4 ${
              isRTL
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'font-display text-4xl sm:text-5xl leading-[1.1] font-normal'
            }`}
          >
            {t.packages.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] ${
              isRTL ? 'font-urdu text-base leading-loose' : 'text-base leading-relaxed'
            }`}
          >
            {t.packages.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {businessConfig.packages.map((pkg) => (
            <article
              key={pkg.id}
              className="bg-white border border-[#E5E2DA] flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#FAF8F3]">
                  <ResilientImage
                    src={pkg.image}
                    alt={pkg.name[language]}
                    fallbackTitle={pkg.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3
                    className={`text-[#0A0A0A] mb-3 ${
                      isRTL
                        ? 'font-urdu text-2xl'
                        : 'font-display text-3xl font-normal'
                    }`}
                  >
                    {pkg.name[language]}
                  </h3>
                  <p
                    className={`text-[#6B6B6B] mb-6 ${
                      isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm leading-relaxed'
                    }`}
                  >
                    {pkg.description[language]}
                  </p>

                  {pkg.inclusions.length > 0 && (
                    <ul className="space-y-2.5 border-t border-[#E5E2DA] pt-5">
                      {pkg.inclusions.map((item, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start gap-2.5 text-[#0A0A0A] ${
                            isRTL ? 'font-urdu text-sm leading-loose' : 'text-sm'
                          }`}
                        >
                          <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-1" />
                          <span>{item[language]}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-7 pb-7">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full py-3.5 px-6 bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer ${
                    isRTL ? 'font-urdu text-sm py-2' : 'text-xs uppercase tracking-[0.18em] font-medium'
                  }`}
                >
                  {t.packages.cta}
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
