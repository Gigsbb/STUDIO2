export const CONTACT_INFO = {
  phoneGE: '+995 590 900 765',
  phoneGETel: '+995590900765',
  phoneGEWa: '995590900765',
  phonePL: '+48 508 859 561',
  phonePLTel: '+48508859561',
  phonePLWa: '48508859561',
  email: 'patka@studiopat.pl',
  socials: {
    instagram: 'https://www.instagram.com/patka.studiopat/',
    facebook: 'https://www.facebook.com/patka.studiopat',
    linkedin: 'https://www.linkedin.com/in/patkaguz/',
    behance: 'https://www.behance.net/patrycjaguz',
  },
  cvPdfUrl: 'https://drive.google.com/file/d/1XCqb7DWAYFbopU8_m7cqGiWjyC_UR_n_/view',
};

export const imgSrc = (id: string) => {
  if (!id) return '';
  if (
    id.startsWith('/') ||
    id.startsWith('http://') ||
    id.startsWith('https://') ||
    id.startsWith('data:')
  ) {
    return id;
  }
  return `/images/${id}.webp`;
};

export const HOME_ASSETS = {
  logoLarge: 'bjj',
  logoSmall: 'bit',
  heroStrip: ['bko', 'bjm', 'bjo', 'bjp', 'bjq', 'bkp'],
  portraitBio: 'bjn',
  studioPair: ['bkq', 'bkr'],
};

export interface GalleryPhoto {
  id: string;
  wide?: boolean;
}

export const PHOTOGRAPHY_GALLERIES: Record<string, GalleryPhoto[]> = {
  portret: [
    'bhf', 'bhg', 'bhh', 'bhi', 'bhj', 'bhk', 'bhl', 'bhm', 'bhn', 'bho',
    'bhp', 'bhq', 'bhr', 'bhs', 'bht', 'bhu', 'bhv', 'bhw', 'bhx', 'bhy',
  ].map((id) => ({ id })),
  reportaz: [
    { id: 'bdm' },
    { id: 'bdn', wide: true },
    { id: 'bdo', wide: true },
    { id: 'bdp' },
    { id: 'bdq' },
    { id: 'bdr' },
    { id: 'bds' },
    { id: 'bdt', wide: true },
    { id: 'bdu' },
    { id: 'bdv' },
    { id: 'bdw' },
    { id: 'bdx' },
    { id: 'bdy' },
    { id: 'bdz', wide: true },
    { id: 'bea' },
    { id: 'beb' },
    { id: 'bec' },
    { id: 'bed' },
    { id: 'bem' },
    { id: 'ben' },
  ],
  lifestyle: [
    'bfh', 'bfi', 'bfj', 'bfk', 'bfl', 'bfm', 'bfn', 'bfo', 'bfp', 'bfq',
    'bfr', 'bfs', 'bft', 'bfu', 'bfv', 'bfw', 'bgc', 'bgd', 'bge', 'bgf',
  ].map((id) => ({ id })),
  wnetrza: [
    { id: 'adt' },
    { id: 'adu', wide: true },
    { id: 'adv' },
    { id: 'adw' },
    { id: 'adx', wide: true },
    { id: 'ady' },
    { id: 'adz' },
    { id: 'aea' },
    { id: 'aeb' },
    { id: 'aec' },
  ],
  podroze: [
    { id: 'aae', wide: true },
    { id: 'aaf', wide: true },
    { id: 'aag' },
    { id: 'aah', wide: true },
    { id: 'aai' },
    { id: 'aaj' },
    { id: 'aak' },
    { id: 'aal' },
  ],
};

export interface ProductCampaign {
  slug: string;
  cover: string;
  website?: string;
  photos: GalleryPhoto[];
}

export const PRODUCT_CAMPAIGNS: ProductCampaign[] = [
  {
    slug: 'md',
    cover: 'atw',
    website: 'https://www.muadesign.pl',
    photos: [
      { id: 'app' }, { id: 'apq' }, { id: 'apr' }, { id: 'aps' }, { id: 'apt' }, { id: 'apu' },
      { id: 'apv', wide: true }, { id: 'apw', wide: true }, { id: 'apx' }, { id: 'apy' },
      { id: 'apz' }, { id: 'aqa' }, { id: 'aqb' }, { id: 'aqc', wide: true }, { id: 'aqd', wide: true },
    ],
  },
  {
    slug: 'sm',
    cover: 'aub',
    website: 'https://www.santamedicina.clinic',
    photos: [
      { id: 'aro' }, { id: 'arp' }, { id: 'arq' }, { id: 'arr' }, { id: 'ars' },
      { id: 'art', wide: true }, { id: 'aru' }, { id: 'arv', wide: true }, { id: 'arw' },
      { id: 'arx' }, { id: 'ary' }, { id: 'arz' }, { id: 'asa' }, { id: 'asb', wide: true },
      { id: 'asc', wide: true },
    ],
  },
  {
    slug: 'ad',
    cover: 'aug',
    website: 'https://www.adalbertus.com.pl',
    photos: [
      { id: 'anr' }, { id: 'ans' }, { id: 'ant' }, { id: 'anu' }, { id: 'anv' },
      { id: 'anw', wide: true }, { id: 'anx', wide: true }, { id: 'any' }, { id: 'anz' },
      { id: 'aoa' }, { id: 'aob' }, { id: 'aoc' }, { id: 'aod', wide: true }, { id: 'aoe', wide: true },
      { id: 'aoj' },
    ],
  },
  {
    slug: 'af',
    cover: 'aul',
    photos: [
      { id: 'afo' }, { id: 'afp' }, { id: 'afq' }, { id: 'afr' }, { id: 'afs' }, { id: 'aft' }, { id: 'afy' },
    ],
  },
  {
    slug: 'msn',
    cover: 'auq',
    website: 'https://www.meccije.pl',
    photos: [
      { id: 'als' }, { id: 'alt' }, { id: 'alu' }, { id: 'alv' }, { id: 'alw' },
      { id: 'alx', wide: true }, { id: 'aly', wide: true }, { id: 'alz' }, { id: 'ama' },
      { id: 'amb' }, { id: 'amc' }, { id: 'amd' }, { id: 'ame', wide: true }, { id: 'amf', wide: true },
      { id: 'amk' },
    ],
  },
  {
    slug: 'an',
    cover: 'auv',
    website: 'https://www.anhandmade.com',
    photos: [
      { id: 'acn' }, { id: 'aco' }, { id: 'acp' }, { id: 'acq' }, { id: 'acr' }, { id: 'acs' }, { id: 'acx' },
    ],
  },
  {
    slug: 'bb',
    cover: 'auz',
    website: 'https://www.balaboom.pl',
    photos: [
      { id: 'ajs' }, { id: 'ajt' }, { id: 'aju' }, { id: 'ajv' }, { id: 'ajw' },
      { id: 'ajx', wide: true }, { id: 'ajy', wide: true }, { id: 'ajz' }, { id: 'aka' },
      { id: 'akb' }, { id: 'akc' }, { id: 'akd' }, { id: 'ake', wide: true }, { id: 'akf' },
      { id: 'akg' }, { id: 'akl' },
    ],
  },
  {
    slug: 'dnl',
    cover: 'ave',
    website: 'https://www.denley.pl',
    photos: [
      { id: 'ahf' }, { id: 'ahg' }, { id: 'ahh' }, { id: 'ahi' }, { id: 'ahj' },
      { id: 'ahk' }, { id: 'ahl' }, { id: 'ahm' }, { id: 'ahr' },
    ],
  },
];

export const VIDEO_REELS = [
  { id: 'axu', url: 'https://www.instagram.com/reel/C4p98lDIEsB/' },
  { id: 'axv', url: 'https://www.instagram.com/reel/CotzBF_qdqX/' },
  { id: 'axw', url: 'https://www.instagram.com/reel/C2w_Tg1Ktu3/' },
  { id: 'axx', url: 'https://www.instagram.com/reel/Cm1MnHdqcyO/' },
  { id: 'axy', url: 'https://www.instagram.com/p/C4aU6B2odrS/' },
  { id: 'ayb', url: 'https://www.instagram.com/p/DDr-pG_uSAX/' },
];

export const IRIS_ASSETS = {
  decorBanner: 'azs',
  dateBanner: 'azt',
  trioTop: ['ayt', 'ayv', 'ayu'],
  trioMid: ['bav', 'baw', 'bax'],
  matteImg: 'bag',
  glossImg: 'bah',
  voucherVisual: 'bcg',
  artworkGallery: [
    'azb', 'azc', 'azd', 'aze', 'azf', 'azg', 'azh', 'azi',
    'azj', 'azk', 'azl', 'azm', 'azn', 'azo', 'azp', 'azq', 'azr',
  ],
  exhibitionGallery: [
    { id: 'bcm' },
    { id: 'bcn', wide: true },
    { id: 'bco' },
    { id: 'bcp' },
    { id: 'bcq', wide: true },
    { id: 'bcr' },
    { id: 'bcs' },
    { id: 'bct' },
    { id: 'bcu' },
    { id: 'bcv' },
  ],
};

export const ILLUSTRATOR_GALLERY: GalleryPhoto[] = [
  { id: 'awa' },
  { id: 'awb' },
  { id: 'awc' },
  { id: 'awd', wide: true },
  { id: 'awe' },
  { id: 'awf' },
  { id: 'awg' },
  { id: 'awh', wide: true },
  { id: 'awi' },
  { id: 'awj' },
];

export const GRAPHIC_DESIGNER_ASSETS = {
  showcase: 'aio',
};
