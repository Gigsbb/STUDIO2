import { translations, type Language, type TranslationContent } from '../i18n/translations';
import {
  CONTACT_INFO,
  HOME_ASSETS,
  PHOTOGRAPHY_GALLERIES,
  PRODUCT_CAMPAIGNS,
  VIDEO_REELS,
  IRIS_ASSETS,
  ILLUSTRATOR_GALLERY,
  GRAPHIC_DESIGNER_ASSETS,
} from '../data/portfolio';

export interface LocalizedText {
  pl: string;
  ka: string;
  en: string;
}

export interface CmsGalleryPhoto {
  id: string;
  wide?: boolean;
  caption?: LocalizedText;
}

export interface CmsCampaign {
  slug: string;
  cover: string;
  website?: string;
  title: LocalizedText;
  typeLabel: LocalizedText;
  description: LocalizedText;
  photos: CmsGalleryPhoto[];
}

export interface CmsVideoReel {
  id: string;
  thumb: string;
  url: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface CmsPost {
  id: string;
  slug: string;
  date: string;
  published: boolean;
  showInMenu?: boolean;
  coverImage: string;
  gallery: string[];
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText;
}

export interface CmsContactInfo {
  phoneGE: string;
  phonePL: string;
  email: string;
  cvPdfUrl: string;
  socials: {
    instagram: string;
    facebook: string;
    linkedin: string;
    behance: string;
  };
}

export interface CmsData {
  version: number;
  translations: Record<Language, TranslationContent>;
  contact: CmsContactInfo;
  homeAssets: {
    logoLarge: string;
    logoSmall: string;
    heroStrip: string[];
    portraitBio: string;
    studioPair: [string, string];
  };
  photographyGalleries: Record<string, CmsGalleryPhoto[]>;
  productCampaigns: CmsCampaign[];
  videoReels: CmsVideoReel[];
  irisAssets: {
    decorBanner: string;
    dateBanner: string;
    trioTop: string[];
    trioMid: string[];
    matteImg: string;
    glossImg: string;
    voucherVisual: string;
    artworkGallery: string[];
    exhibitionGallery: CmsGalleryPhoto[];
  };
  illustratorGallery: CmsGalleryPhoto[];
  graphicDesignerShowcase: string;
  showPostsPageInMenu?: boolean;
  posts: CmsPost[];
}

export function resolveImgSrc(idOrUrl: string): string {
  if (!idOrUrl) return '';
  if (
    idOrUrl.startsWith('/') ||
    idOrUrl.startsWith('http://') ||
    idOrUrl.startsWith('https://') ||
    idOrUrl.startsWith('data:')
  ) {
    return idOrUrl;
  }
  return `/images/${idOrUrl}.webp`;
}

export function cleanTel(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function cleanWhatsApp(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function createDefaultCmsData(): CmsData {
  const defaultGalleries: Record<string, CmsGalleryPhoto[]> = {};
  for (const [cat, list] of Object.entries(PHOTOGRAPHY_GALLERIES)) {
    defaultGalleries[cat] = list.map((p, idx) => ({
      id: p.id,
      wide: p.wide,
      caption:
        cat === 'podroze'
          ? {
              pl: translations.pl.photography.travelCaptions[idx] || '',
              ka: translations.ka.photography.travelCaptions[idx] || '',
              en: translations.en.photography.travelCaptions[idx] || '',
            }
          : undefined,
    }));
  }

  const defaultCampaigns: CmsCampaign[] = PRODUCT_CAMPAIGNS.map((c) => ({
    slug: c.slug,
    cover: c.cover,
    website: c.website,
    title: {
      pl: translations.pl.photography.campaigns[c.slug]?.title || c.slug,
      ka: translations.ka.photography.campaigns[c.slug]?.title || c.slug,
      en: translations.en.photography.campaigns[c.slug]?.title || c.slug,
    },
    typeLabel: {
      pl: translations.pl.photography.campaigns[c.slug]?.typeLabel || '',
      ka: translations.ka.photography.campaigns[c.slug]?.typeLabel || '',
      en: translations.en.photography.campaigns[c.slug]?.typeLabel || '',
    },
    description: {
      pl: translations.pl.photography.campaigns[c.slug]?.description || '',
      ka: translations.ka.photography.campaigns[c.slug]?.description || '',
      en: translations.en.photography.campaigns[c.slug]?.description || '',
    },
    photos: c.photos.map((p) => ({ id: p.id, wide: p.wide })),
  }));

  const defaultReels: CmsVideoReel[] = VIDEO_REELS.map((r, idx) => ({
    id: `reel-${idx + 1}`,
    thumb: r.id,
    url: r.url,
    title: {
      pl: translations.pl.video.items[idx]?.title || '',
      ka: translations.ka.video.items[idx]?.title || '',
      en: translations.en.video.items[idx]?.title || '',
    },
    description: {
      pl: translations.pl.video.items[idx]?.description || '',
      ka: translations.ka.video.items[idx]?.description || '',
      en: translations.en.video.items[idx]?.description || '',
    },
  }));

  const defaultPosts: CmsPost[] = [];

  return {
    version: 1,
    translations: JSON.parse(JSON.stringify(translations)),
    contact: {
      phoneGE: CONTACT_INFO.phoneGE,
      phonePL: CONTACT_INFO.phonePL,
      email: CONTACT_INFO.email,
      cvPdfUrl: CONTACT_INFO.cvPdfUrl,
      socials: { ...CONTACT_INFO.socials },
    },
    homeAssets: {
      logoLarge: HOME_ASSETS.logoLarge,
      logoSmall: HOME_ASSETS.logoSmall,
      heroStrip: [...HOME_ASSETS.heroStrip],
      portraitBio: HOME_ASSETS.portraitBio,
      studioPair: [HOME_ASSETS.studioPair[0], HOME_ASSETS.studioPair[1]],
    },
    photographyGalleries: defaultGalleries,
    productCampaigns: defaultCampaigns,
    videoReels: defaultReels,
    irisAssets: {
      decorBanner: IRIS_ASSETS.decorBanner,
      dateBanner: IRIS_ASSETS.dateBanner,
      trioTop: [...IRIS_ASSETS.trioTop],
      trioMid: [...IRIS_ASSETS.trioMid],
      matteImg: IRIS_ASSETS.matteImg,
      glossImg: IRIS_ASSETS.glossImg,
      voucherVisual: IRIS_ASSETS.voucherVisual,
      artworkGallery: [...IRIS_ASSETS.artworkGallery],
      exhibitionGallery: IRIS_ASSETS.exhibitionGallery.map((p) => ({ ...p })),
    },
    illustratorGallery: ILLUSTRATOR_GALLERY.map((p) => ({ ...p })),
    graphicDesignerShowcase: GRAPHIC_DESIGNER_ASSETS.showcase,
    showPostsPageInMenu: false,
    posts: defaultPosts,
  };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return (override !== undefined ? override : base) as T;
  }
  const result: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override)) {
    const ov = override[key];
    const bv = result[key];
    if (ov === undefined) continue;
    if (isPlainObject(bv) && isPlainObject(ov)) {
      result[key] = deepMerge(bv, ov);
    } else {
      result[key] = ov;
    }
  }
  return result as T;
}

export function mergeWithDefaults(partial: unknown): CmsData {
  const defaults = createDefaultCmsData();
  if (!partial || !isPlainObject(partial)) return defaults;
  return deepMerge(defaults, partial);
}
