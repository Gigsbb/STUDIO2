import React, { useState, useMemo } from 'react';
import { ArrowLeft, CalendarBlank } from '@phosphor-icons/react';
import { useLanguage } from '../i18n/LanguageContext';
import { useCms } from '../cms/CmsContext';
import { resolveImgSrc, type CmsPost } from '../cms/types';
import { PageShell } from '../components/PageShell';
import { SiteHeader } from '../components/SiteHeader';
import { ContactFooter } from '../components/ContactFooter';
import { Lightbox, type LightboxItem } from '../components/Lightbox';

interface PostsPageProps {
  onOpenMenu: () => void;
}

const UI = {
  pl: {
    pageTitle: 'AKTUALNOŚCI',
    intro: 'Najnowsze realizacje, wystawy, zapowiedzi sesji oraz kulisy pracy w StudioPat.',
    readMore: 'Czytaj więcej',
    back: 'Wszystkie posty',
    empty: 'Wkrótce pojawią się tutaj nowe posty.',
  },
  ka: {
    pageTitle: 'პოსტები',
    intro: 'უახლესი პროექტები, გამოფენები, სიახლეები და StudioPat-ის სამუშაო პროცესის კულისები.',
    readMore: 'სრულად ნახვა',
    back: 'ყველა პოსტი',
    empty: 'მალე აქ ახალი პოსტები გამოჩნდება.',
  },
  en: {
    pageTitle: 'POSTS',
    intro: 'Latest projects, exhibitions, studio announcements, and behind-the-scenes stories from StudioPat.',
    readMore: 'Read more',
    back: 'All posts',
    empty: 'New posts coming soon.',
  },
};

export const PostsPage: React.FC<PostsPageProps> = ({ onOpenMenu }) => {
  const { lang } = useLanguage();
  const { cms } = useCms();
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy = UI[lang];
  const posts = useMemo(
    () =>
      cms.posts
        .filter((p) => p.published)
        .sort((a, b) => (b.date || '').localeCompare(a.date || '')),
    [cms.posts]
  );

  const activePost: CmsPost | undefined = posts.find((p) => p.id === activePostId);

  const lightboxItems: LightboxItem[] = useMemo(() => {
    if (!activePost) return [];
    const imgs = [activePost.coverImage, ...(activePost.gallery || [])].filter(Boolean);
    return imgs.map((src, i) => ({
      src: resolveImgSrc(src),
      caption: `${activePost.title[lang] || activePost.title.pl} — ${i + 1}`,
    }));
  }, [activePost, lang]);

  return (
    <PageShell>
      <SiteHeader onOpenMenu={onOpenMenu} pageTitle={copy.pageTitle} />

      {!activePost ? (
        <>
          <section className="px-5 sm:px-10 lg:px-[43px] pt-2 pb-10">
            <p className="max-w-3xl text-base sm:text-lg font-normal leading-relaxed text-white/90">
              {copy.intro}
            </p>
          </section>

          <section className="w-full bg-[#242424] py-12 sm:py-16 px-5 sm:px-10 lg:px-[52px]">
            {posts.length === 0 ? (
              <p className="text-center text-white/70 py-16">{copy.empty}</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col justify-between bg-black/50 overflow-hidden"
                  >
                    <div>
                      {post.coverImage && (
                        <button
                          type="button"
                          onClick={() => setActivePostId(post.id)}
                          className="cursor-pointer block w-full overflow-hidden bg-zinc-900"
                        >
                          <img
                            src={resolveImgSrc(post.coverImage)}
                            alt={post.title[lang] || post.title.pl}
                            loading="lazy"
                            className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </button>
                      )}
                      <div className="p-6 space-y-3">
                        <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-white/60">
                          {post.category[lang] && (
                            <span className="border border-white/25 px-2 py-0.5 text-white/85">
                              {post.category[lang]}
                            </span>
                          )}
                          {post.date && (
                            <span className="inline-flex items-center gap-1">
                              <CalendarBlank size={14} />
                              {post.date}
                            </span>
                          )}
                        </div>
                        <h2 className="text-xl font-normal leading-snug text-white">
                          {post.title[lang] || post.title.pl}
                        </h2>
                        <p className="text-sm leading-relaxed text-white/75">
                          {post.excerpt[lang] || post.excerpt.pl}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6">
                      <button
                        type="button"
                        onClick={() => setActivePostId(post.id)}
                        className="cursor-pointer inline-flex h-[40px] px-6 items-center justify-center bg-white text-xs font-semibold uppercase tracking-wider text-black hover:bg-zinc-200 transition-colors"
                      >
                        {copy.readMore}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      ) : (
        <section className="w-full bg-[#242424] py-10 sm:py-14 px-5 sm:px-10 lg:px-[100px]">
          <button
            type="button"
            onClick={() => setActivePostId(null)}
            className="cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-wider text-white/75 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>{copy.back}</span>
          </button>

          <article className="mt-8 max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-white/65">
              {activePost.category[lang] && (
                <span className="border border-white/25 px-2.5 py-1 text-white">
                  {activePost.category[lang]}
                </span>
              )}
              {activePost.date && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarBlank size={14} />
                  {activePost.date}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-4xl font-normal leading-tight text-white">
              {activePost.title[lang] || activePost.title.pl}
            </h2>

            {activePost.coverImage && (
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="cursor-pointer block w-full overflow-hidden bg-zinc-900"
              >
                <img
                  src={resolveImgSrc(activePost.coverImage)}
                  alt={activePost.title[lang] || activePost.title.pl}
                  className="w-full max-h-[560px] object-cover"
                />
              </button>
            )}

            <div className="space-y-4 text-base leading-relaxed text-white/90 whitespace-pre-line">
              {activePost.body[lang] || activePost.body.pl}
            </div>

            {activePost.gallery && activePost.gallery.length > 0 && (
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {activePost.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    onClick={() => setLightboxIndex(i + 1)}
                    className="cursor-pointer group overflow-hidden bg-zinc-900"
                  >
                    <img
                      src={resolveImgSrc(img)}
                      alt={`Gallery ${i + 1}`}
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </article>
        </section>
      )}

      <ContactFooter />

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </PageShell>
  );
};
