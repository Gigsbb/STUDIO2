import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCms } from '../cms/CmsContext';
import { resolveImgSrc } from '../cms/types';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';

interface GraphicDesignerPageProps {
  onOpenMenu: () => void;
}

export const GraphicDesignerPage: React.FC<GraphicDesignerPageProps> = ({ onOpenMenu }) => {
  const { t } = useLanguage();
  const { cms } = useCms();

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={t.graphicDesigner.pageTitle} />

      <section className="px-5 sm:px-10 lg:px-[52px] pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-5">
              <p className="text-lg sm:text-[22px] font-normal text-white">
                {t.graphicDesigner.downloadLabel}
              </p>
              <a
                href={cms.contact.cvPdfUrl}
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
                {t.graphicDesigner.skills.map((skill, idx) => (
                  <div key={`${skill.title}-${idx}`} className="space-y-2.5">
                    <h3 className="text-xs sm:text-sm font-bold uppercase text-white">
                      {skill.title}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-white/90">
                      {skill.items.map((item, i) => (
                        <li key={`${item}-${i}`}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 overflow-hidden">
            <img
              src={resolveImgSrc(cms.graphicDesignerShowcase)}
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
