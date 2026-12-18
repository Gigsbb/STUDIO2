import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { CONTACT_INFO, GRAPHIC_DESIGNER_ASSETS, imgSrc } from '../data/portfolio';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';

interface GraphicDesignerPageProps {
  onOpenMenu: () => void;
}

export const GraphicDesignerPage: React.FC<GraphicDesignerPageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.graphicDesigner.pageTitle} />

      {/* Exact studiopat.pl/projektant-graficzny.html pure-black 2-column layout */}
      <section className="px-5 sm:px-10 lg:px-[52px] pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: PDF CTA + 4 Skill Columns */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-5">
              <p className="text-lg sm:text-[22px] font-normal text-white">
                {t.graphicDesigner.downloadLabel}
              </p>
              <a
                href={CONTACT_INFO.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] w-[165px] items-center justify-center bg-white text-sm font-semibold text-black hover:bg-zinc-200 active:scale-[0.98] transition-all"
              >
                {t.graphicDesigner.downloadBtn}
              </a>
            </div>

            <div className="space-y-6">
              <h2 className="text-lg sm:text-[22px] font-bold text-white">
                {t.graphicDesigner.sectionTitle}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {t.graphicDesigner.skills.map((skill) => (
                  <div key={skill.title} className="space-y-2.5">
                    <h3 className="text-xs sm:text-sm font-bold uppercase text-white">
                      {skill.title}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-white/90">
                      {skill.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Resume / Portfolio Card */}
          <div className="lg:col-span-6 overflow-hidden">
            <img
              src={imgSrc(GRAPHIC_DESIGNER_ASSETS.showcase)}
              alt={t.graphicDesigner.sectionTitle}
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      <ContactFooter defaultBookingService="design" />
    </PageShell>
  );
};
