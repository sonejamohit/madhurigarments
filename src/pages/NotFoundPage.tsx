import { Button } from '@/components/Button';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-28 text-center space-y-6">
      <p className="text-[11px] uppercase tracking-[0.24em] text-olive">404 · Page Not Found</p>
      <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
        This page could not be found.
      </h1>
      <p className="text-sm sm:text-base text-charcoal/70">
        Return to the Madhuri Garments storefront to explore our latest men&apos;s athleisure
        silhouettes or wholesale partnerships.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
        <Button to="/" variant="primary" size="md">
          Return Home
        </Button>
        <Button to="/shop" variant="outline" size="md">
          Browse Shop
        </Button>
      </div>
    </div>
  );
}
