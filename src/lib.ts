export const COLS = [
  { name: 'Coral Stone', sub: 'New homes', bg: '#E3D5C3', fg: '#A0563B', text: 'Homes designed from the ground up for climate, site and the way you live. Named for the stone our island is built on.' },
  { name: 'Jalousie', sub: 'Renovations, extensions and interiors', bg: '#4F5C49', fg: '#D99A7E', text: 'Opening up, adding on and reworking what you have. Named for the louvred window that lets a house breathe.' },
  { name: 'Gable', sub: 'Commercial and hospitality', bg: '#3B2A20', fg: '#D99A7E', text: 'Shops, villas, guest houses and work spaces with a clear sense of place. Named for the roof shape that makes a chattel house.' },
  { name: 'Fretwork', sub: 'Landscape and outdoor spaces', bg: '#A0563B', fg: '#F3EEE6', text: 'Gardens, courtyards, verandahs and the spaces between. Named for the carved trim that dresses the eaves.' },
];
export const GLYPHS: Record<string, string> = {
  'Coral Stone': '<rect x="14" y="70" width="40" height="22"/><rect x="58" y="70" width="48" height="22"/><rect x="30" y="44" width="56" height="22"/>',
  Jalousie: '<rect x="22" y="14" width="76" height="92"/><path d="M30 28 L90 36 M30 44 L90 52 M30 60 L90 68 M30 76 L90 84 M30 92 L90 100"/>',
  Gable: '<path d="M10 56 L60 18 L110 56"/><path d="M24 46 V104 H96 V46"/><path d="M52 104 V80 H68 V104"/>',
  Fretwork: '<path d="M10 40 H110"/><path d="M10 40 a8.3 8.3 0 0 0 16.6 0 a8.3 8.3 0 0 0 16.6 0 a8.3 8.3 0 0 0 16.6 0 a8.3 8.3 0 0 0 16.6 0 a8.3 8.3 0 0 0 16.6 0 a8.3 8.3 0 0 0 16.6 0"/><path d="M26 60 V104 M60 60 V104 M94 60 V104"/>',
};
export const col = (n: string) => COLS.find((c) => c.name === n)!;
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const SITE = { name: 'The Chattel Studio', tagline: 'Architecture and spatial design, rooted in the Caribbean.', email: 'thechattelstudiobb@gmail.com', phone: '', instagram: 'https://www.instagram.com/the.chattel/',
  // Formspree form endpoints (https://formspree.io). Paste each form's URL here, e.g. 'https://formspree.io/f/abcdwxyz'.
  forms: { enquiry: '', submission: '' },
};
// Prefix site paths with the base path (GitHub Pages project sites live under /repo-name/).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (p: string) => (p.startsWith('/') && !(BASE && p.startsWith(BASE + '/')) ? BASE + p : p);
