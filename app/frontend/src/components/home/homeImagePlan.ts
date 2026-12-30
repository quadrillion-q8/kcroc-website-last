import { HOME_GRAPH as KCROC_GRAPH } from '../../data/home.generated';
import { IMAGES } from '../../constants/images';
import { homeHeroImage } from './homeHeroImage';

// Reserve homepage photographs before allocating the service grid, including expanded cards.
const used = new Set<string>([
  homeHeroImage.src,
  IMAGES.brand.shopExteriorDay.src,
  IMAGES.brand.laptopRepairShopWorkbenchLaptops.src,
  IMAGES.laptopHardware.laptopOpenRepairBench.src,
  IMAGES.laptopHardware.hpLaptopMotherboardRepairOpen.src,
  IMAGES.services.motherboardRepair.src,
  IMAGES.services.thermalService.src,
]);
type ServiceImage = NonNullable<(typeof KCROC_GRAPH.services)[number]['contentImages']>[number];
const grid = new Map<string, ServiceImage>();
for (const service of KCROC_GRAPH.services) {
  const images = service.contentImages ?? [];
  const preferred = images.find(image => image.placement === 'hero') ??
    images.find(image => image.placement === 'coreFeatures') ??
    images.find(image => image.placement === 'commonIssues') ?? images[0];
  const image = (preferred ? [preferred, ...images] : []).find((item) => !used.has(item.src));
  if (image) {
    used.add(image.src);
    grid.set(service.id, image);
  }
}
export const homepageServiceImage = (id: string) => grid.get(id);
