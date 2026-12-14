const assetUrl = (relativePath: string): string =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

/**
 * Centralised media asset registry (WebP-optimized for fast storefront loading).
 * All image references live here rather than inside presentation components.
 * Replace any path below with local files in /public/assets or CDN URLs in Phase 2.
 */
export const MEDIA_ASSETS = {
  brand: {
    logoMark: assetUrl('assets/brand-logo.webp'),
  },
  editorial: {
    hero: assetUrl('assets/hero-editorial.webp'),
    campaign: assetUrl('assets/campaign-editorial.webp'),
    aboutAtelier: assetUrl('assets/wholesale-editorial.webp'),
    wholesaleShowroom: assetUrl('assets/wholesale-editorial.webp'),
  },
  products: {
    hoodieCharcoal: assetUrl('assets/prod-hoodie-charcoal.webp'),
    joggersStone: assetUrl('assets/hero-editorial.webp'),
    teeIvory: assetUrl('assets/prod-tee-ivory.webp'),
    trackOlive: assetUrl('assets/prod-track-olive.webp'),
    trouserCharcoal: assetUrl('assets/campaign-editorial.webp'),
    coordSand: assetUrl('assets/wholesale-editorial.webp'),
  },
} as const;
