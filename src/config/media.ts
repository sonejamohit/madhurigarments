const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

/**
 * Centralised media asset registry.
 * All image references live here rather than inside presentation components.
 * Replace any path below with local files in /public/assets or CDN URLs in Phase 2.
 */
export const MEDIA_ASSETS = {
  brand: {
    logoMark: assetUrl('assets/logo-mark.svg'),
  },
  editorial: {
    hero: assetUrl('assets/hero-editorial.jpg'),
    campaign: assetUrl('assets/campaign-editorial.jpg'),
    aboutAtelier: assetUrl('assets/wholesale-editorial.jpg'),
    wholesaleShowroom: assetUrl('assets/wholesale-editorial.jpg'),
  },
  products: {
    hoodieCharcoal: assetUrl('assets/prod-hoodie-charcoal.jpg'),
    joggersStone: assetUrl('assets/hero-editorial.jpg'),
    teeIvory: assetUrl('assets/prod-tee-ivory.jpg'),
    trackOlive: assetUrl('assets/prod-track-olive.jpg'),
    trouserCharcoal: assetUrl('assets/campaign-editorial.jpg'),
    coordSand: assetUrl('assets/wholesale-editorial.jpg'),
  },
} as const;
