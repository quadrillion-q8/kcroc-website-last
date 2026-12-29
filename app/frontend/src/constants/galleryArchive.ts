import { GALLERY_ITEMS, type GalleryItem } from './galleryData';
import { captions, checks, nextSteps } from './galleryNotes';
import { localizedSitePath } from '../utils/locale';

export const updated = '2026-12-30';
export const galleryTopics = {
  All: 'الكل', Laptops: 'لابتوبات', Motherboards: 'مذربورد',
  'Gaming PCs': 'كمبيوتر ألعاب', 'Hardware Maintenance': 'صيانة القطع', Workshop: 'المختبر',
};

export function galleryArchive(ar: boolean) {
  const byPath = new Map<string, GalleryItem>();
  // Use the reviewed inventory, preferring the version with a dedicated thumbnail.
  for (const item of GALLERY_ITEMS) {
    const key = item.image.src.replace(/^\/images\//, '').replace(/\.webp$/, '');
    if (captions[key] && !byPath.has(key)) byPath.set(key, item);
  }
  const photos = Array.from(byPath, ([key, { image, category }]) => {
    const [code, arabic] = captions[key];
    const [step, en, kw] = checks[code];
    const [path, link, linkAr] = nextSteps[step];
    const name = ar ? arabic : image.alt.replace(/ (in )?Kuwait$/i, '').replace(/\b(?:custom |build\b)/gi, '').replace(/ +/g, ' ').trim();
    const caption = ar ? kw : en;
    const topic = ar ? galleryTopics[category as keyof typeof galleryTopics] : category;
    return { key, image, name, caption, category, topic, src:image.src,
      href: localizedSitePath(path, ar ? 'ar' : 'en'), link:ar ? linkAr : link,
      search: normalize([image.alt, arabic, topic, caption, key.replace(/-/g, ' ')].join(' ')) };
  });
  const featured = [
    'gallery/technician-opening-macbook-pro-logic-board-workbench-kuwait',
    'gallery/lenovo-legion-laptop-left-fan-dust-buildup',
    'gallery/lenovo-legion-laptop-clean-cooling-fan-after-cleaning',
    'gallery/laptop-heatsink-exhaust-fins-blocked-by-lint-and-hair-kuwait',
    'clean-laptop-heatsink-fins-repair-kuwait-1000',
  ].map(key => {
    const photo = photos.find(p => p.key === key);
    if (!photo) throw new Error('Missing gallery feature ' + key);
    return photo;
  });
  return { photos, featured, archive:photos.filter(p => !featured.includes(p)) };
}

export function normalize(text: string) {
  return text.toLowerCase().replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه').replace(/[^a-z0-9\u0621-\u064A]+/g, ' ').trim();
}
export type Photo = ReturnType<typeof galleryArchive>['photos'][number];
