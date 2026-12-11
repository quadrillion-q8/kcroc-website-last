const source = '/images/laptop-motherboard-diagnostic-bench-repair.webp';
const small = '/images/laptop-motherboard-diagnostic-bench-repair.w480.webp';

export const homeHeroImage = {
  src: source,
  small,
  srcSet: `${small} 480w, ${source} 1000w`,
  sizes: '(max-width: 575px) calc(100vw - 2rem), (max-width: 639px) 544px, (max-width: 1023px) 528px, (max-width: 1359px) 50vw, 690px',
  width: 1000,
  height: 750,
};
