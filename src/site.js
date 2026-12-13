export const EASE = [0.65, 0, 0.35, 1];
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const NAV_ITEMS = [
  { key: 'ABOUT', width: 139, num: '01' },
  { key: 'PROFILE', width: 140, num: '02' },
  { key: 'HOME', width: 192, num: '08' },
  { key: 'LIVE', width: 120, num: '03' },
  { key: 'WEBSITE', width: 160, num: '04' },
];

export const PAGE_KEYS = NAV_ITEMS.map((item) => item.key);

const tag = (x, y, w, text) => ({ x, y, w, text });

export const PAGES = {
  HOME: {
    num: '08',
    corner: 'OCTAGRAM',
    character: { x: 711, y: 88, w: 497, h: 920, opacity: 1 },
    cloudOffset: 0,
    words: [
      { src: '/assets/giant-RIMURU.png', x: 0, y: 365, w: 820, h: 390, fit: 'fill' },
      { src: '/assets/giant-TEMPEST.png', x: 1100, y: 365, w: 820, h: 390, fit: 'fill' },
    ],
    tags: [
      tag(575, 305, 165, 'RIMURU'),
      tag(1185, 236, 165, 'TEMPEST'),
      tag(595, 694, 180, 'DEMON LORD'),
      tag(1190, 702, 150, 'TENSURA'),
    ],
  },
  ABOUT: {
    num: '08',
    corner: 'FEDERATION',
    character: { x: 1030, y: 88, w: 497, h: 920, opacity: 1 },
    cloudOffset: 320,
    words: [
      { src: '/assets/giant-FEDERATION.png', x: 520, y: 365, w: 1200, h: 390, fit: 'fill' },
    ],
    tags: [tag(900, 250, 190, 'JURA FOREST'), tag(760, 760, 160, 'FOUNDER')],
  },
  PROFILE: {
    num: '08',
    corner: 'ULTIMATE',
    character: { x: 40, y: 30, w: 560, h: 1036, opacity: 1 },
    cloudOffset: -600,
    words: [
      {
        src: '/assets/giant-ULTIMATE-vertical.png',
        x: 665,
        y: 160,
        w: 210,
        h: 800,
        fit: 'fill',
      },
    ],
    tags: [tag(56, 300, 185, 'OCTAGRAM'), tag(56, 780, 130, 'SLIME')],
  },
  LIVE: {
    num: '08',
    corner: 'THEATER',
    character: { x: 1470, y: 88, w: 497, h: 920, opacity: 0.28 },
    cloudOffset: 0,
    words: [
      { src: '/assets/giant-STREAMING.png', x: 250, y: 350, w: 1400, h: 390, fit: 'contain' },
    ],
    tags: [tag(56, 1020, 170, '99 EPISODES'), tag(1700, 1020, 150, 'YOUTUBE')],
  },
  WEBSITE: {
    num: '08',
    corner: 'PORTAL',
    character: { x: 1600, y: 600, w: 300, h: 555, opacity: 0.12 },
    cloudOffset: 0,
    words: [
      { src: '/assets/giant-PORTAL.png', x: 420, y: 648, w: 1060, h: 390, fit: 'contain' },
    ],
    tags: [tag(56, 700, 160, 'OFFICIAL'), tag(1500, 640, 190, 'WORLD GUIDE')],
  },
};

export const CORNER_NUMBERS = Object.fromEntries(
  Object.entries(PAGES).map(([key, page]) => [key, page.num]),
);
