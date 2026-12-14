import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '@/components/Button';
import { DemoBadge } from '@/components/DemoBadge';
import { ProductGrid } from '@/components/ProductGrid';
import { SectionHeading } from '@/components/SectionHeading';
import { useCart } from '@/hooks/useCart';
import { catalogService } from '@/services/catalogService';
import type { ProductSize } from '@/types/store';
import { cn, formatPriceInr } from '@/utils/format';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addToBag } = useCart();

  const product = slug ? catalogService.getProductBySlug(slug) : undefined;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(product?.availableSizes[0] ?? null);
    setQuantity(1);
    setSizeError(false);
    setJustAdded(false);
  }, [slug, product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center space-y-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-olive">
          Piece Not Found
        </p>
        <h1 className="font-serif text-4xl text-charcoal">
          This garment could not be located.
        </h1>
        <p className="text-sm text-charcoal/70">
          It may have moved or belongs to an upcoming seasonal drop. Explore our full
          foundation catalog below.
        </p>
        <Button to="/shop" variant="primary" size="md">
          Return to Shop
        </Button>
      </div>
    );
  }

  const relatedProducts = catalogService.getRelatedProducts(product, 4);

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToBag(product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-olive">
          <Link to="/shop" className="inline-flex items-center gap-1.5 hover:text-charcoal transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Shop</span>
          </Link>
          <span>/</span>
          <Link
            to={`/shop?category=${product.category}`}
            className="hover:text-charcoal transition-colors"
          >
            {product.categoryLabel}
          </Link>
        </div>

        <DemoBadge label={`Demo Sample · SKU ${product.sku}`} />
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pb-20 border-b border-stone">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[3/4] overflow-hidden bg-stone/35">
            <img
              src={product.images[activeImageIndex]}
              alt={`${product.name} — view ${activeImageIndex + 1}`}
              className="h-full w-full object-cover object-center transition-opacity duration-300"
            />
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((imgSrc, idx) => (
                <button
                  key={`${imgSrc}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={cn(
                    'aspect-[3/4] overflow-hidden bg-stone/35 border transition-all cursor-pointer',
                    activeImageIndex === idx
                      ? 'border-charcoal ring-1 ring-charcoal'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  )}
                  aria-label={`View gallery image ${idx + 1}`}
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-3 border-b border-stone pb-6">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-olive">
              <span>{product.categoryLabel}</span>
              {product.badge && (
                <span className="bg-stone/70 px-2.5 py-0.5 text-charcoal">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-normal text-charcoal leading-[1.1]">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-medium text-charcoal">
                {formatPriceInr(product.priceInr)}
              </span>
              {product.compareAtPriceInr && (
                <span className="text-sm text-olive line-through">
                  {formatPriceInr(product.compareAtPriceInr)}
                </span>
              )}
              <span className="text-xs text-olive ml-auto">
                Incl. of all taxes (Demo)
              </span>
            </div>
          </div>

          {/* Color & Fabric Metadata */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="border border-stone bg-white/60 p-3.5 space-y-1">
              <p className="uppercase tracking-[0.16em] text-olive text-[10px]">Colour</p>
              <p className="flex items-center gap-2 font-medium text-charcoal">
                <span
                  className="h-3 w-3 rounded-full border border-charcoal/20"
                  style={{ backgroundColor: product.colorHex }}
                  aria-hidden="true"
                />
                <span>{product.colorName}</span>
              </p>
            </div>
            <div className="border border-stone bg-white/60 p-3.5 space-y-1">
              <p className="uppercase tracking-[0.16em] text-olive text-[10px]">
                Fabric &amp; Fit
              </p>
              <p className="font-medium text-charcoal">{product.fabricWeight}</p>
            </div>
          </div>

          {/* Size Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.18em] text-charcoal font-medium">
                Select Size
              </span>
              <span className="text-olive">{product.fit}</span>
            </div>

            <div className="grid grid-cols-5 gap-2.5">
              {product.availableSizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={cn(
                      'py-3 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer',
                      isSelected
                        ? 'bg-charcoal text-ivory border-charcoal font-medium'
                        : 'bg-white/70 text-charcoal border-stone hover:border-charcoal'
                    )}
                    aria-pressed={isSelected}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {sizeError && (
              <p className="text-xs text-red-800">
                Please choose an available size before adding to your bag.
              </p>
            )}
          </div>

          {/* Quantity + Add to Bag */}
          <div className="space-y-3">
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center border border-stone bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3 text-charcoal/80 hover:text-charcoal cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="px-3.5 py-3 text-charcoal/80 hover:text-charcoal cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <Button
                type="button"
                onClick={handleAddToBag}
                variant="primary"
                size="lg"
                fullWidth
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added to Demo Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </>
                )}
              </Button>
            </div>

            <p className="text-[11px] text-olive leading-relaxed">
              Temporary local demo bag state. Need 30+ units for your retail store?{' '}
              <Link to="/wholesale" className="underline text-charcoal hover:text-olive">
                Submit a wholesale enquiry
              </Link>
              .
            </p>
          </div>

          {/* Description & Care */}
          <div className="space-y-5 border-t border-stone pt-6">
            <div className="space-y-2">
              <h2 className="text-[11px] uppercase tracking-[0.2em] text-olive font-sans font-medium">
                Garment Notes
              </h2>
              <p className="text-sm text-charcoal/80 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-[11px] uppercase tracking-[0.2em] text-olive font-sans font-medium">
                Care Instructions
              </h2>
              <ul className="space-y-1.5 text-xs text-charcoal/75">
                {product.careInstructions.map((instruction) => (
                  <li key={instruction} className="flex items-start gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-olive shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="pt-16 lg:pt-20">
        <SectionHeading
          eyebrow="Complete the Look"
          title="Pairs Effortlessly With"
          className="mb-10"
        />
        <ProductGrid products={relatedProducts} columns={4} />
      </section>
    </div>
  );
}
