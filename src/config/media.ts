/**
 * Centralised media asset registry.
 * All image references live here rather than inside presentation components.
 * Replace any path below with local files in /public/assets or CDN URLs in Phase 2.
 */
export const MEDIA_ASSETS = {
  brand: {
    logoMark: '/assets/logo-mark.svg',
  },
  editorial: {
    hero: '/assets/hero-editorial.jpg',
    campaign: '/assets/campaign-editorial.jpg',
    aboutAtelier: '/assets/wholesale-editorial.jpg',
    wholesaleShowroom: '/assets/wholesale-editorial.jpg',
  },
  products: {
    hoodieCharcoal: '/assets/prod-hoodie-charcoal.jpg',
    joggersStone: '/assets/hero-editorial.jpg',
    teeIvory: '/assets/prod-tee-ivory.jpg',
    trackOlive: '/assets/prod-track-olive.jpg',
    trouserCharcoal: '/assets/campaign-editorial.jpg',
    coordSand: '/assets/wholesale-editorial.jpg',
  },
} as const;
