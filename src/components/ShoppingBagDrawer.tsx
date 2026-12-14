import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { BRAND_CONFIG } from '@/config/brand';
import { useCart } from '@/hooks/useCart';
import { formatPriceInr } from '@/utils/format';

export function ShoppingBagDrawer() {
  const {
    items,
    isBagOpen,
    totalItems,
    subtotalInr,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
  } = useCart();

  const remainingForFreeShipping = Math.max(
    0,
    BRAND_CONFIG.freeShippingThresholdInr - subtotalInr
  );

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBag}
            className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
          />

          {/* Slide-over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl border-l border-stone"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-charcoal" aria-hidden="true" />
                <h2 className="font-serif text-2xl font-normal">
                  Your Bag <span className="text-base text-olive">({totalItems})</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBag}
                className="p-2 -mr-2 text-charcoal/70 hover:text-charcoal transition-colors cursor-pointer"
                aria-label="Close shopping bag"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping / Demo Indicator */}
            <div className="border-b border-stone bg-white/60 px-6 py-3 text-xs text-charcoal/80">
              {subtotalInr === 0 ? (
                <span>
                  Complimentary pan-India demo shipping on orders above{' '}
                  {formatPriceInr(BRAND_CONFIG.freeShippingThresholdInr)}.
                </span>
              ) : remainingForFreeShipping > 0 ? (
                <span>
                  Add <strong>{formatPriceInr(remainingForFreeShipping)}</strong> more for
                  complimentary shipping.
                </span>
              ) : (
                <span className="text-charcoal font-medium">
                  Your selection qualifies for complimentary pan-India shipping.
                </span>
              )}
            </div>

            {/* Line Items */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center space-y-5 py-12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-stone bg-white/70">
                    <ShoppingBag className="h-6 w-6 text-olive" aria-hidden="true" />
                  </div>
                  <div className="space-y-2 max-w-xs">
                    <p className="font-serif text-2xl text-charcoal">
                      Your bag is currently empty
                    </p>
                    <p className="text-sm text-charcoal/70">
                      Explore heavyweight hoodies, tapered joggers, and everyday tees crafted
                      for movement.
                    </p>
                  </div>
                  <Button to="/shop" onClick={closeBag} variant="primary" size="md">
                    Browse Collection
                  </Button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 pb-6 border-b border-stone/80 last:border-b-0"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeBag}
                        className="h-28 w-22 shrink-0 overflow-hidden bg-stone/40"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={closeBag}
                              className="font-serif text-lg text-charcoal hover:text-olive transition-colors leading-snug"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-olive uppercase tracking-[0.12em]">
                              {item.colorName} · Size {item.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="p-1 text-olive hover:text-charcoal transition-colors cursor-pointer"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <div className="inline-flex items-center border border-stone bg-white">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="p-2 text-charcoal/80 hover:text-charcoal cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="p-2 text-charcoal/80 hover:text-charcoal cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-charcoal">
                            {formatPriceInr(item.priceInr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-stone bg-white/80 px-6 py-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-olive">
                    Demo Subtotal
                  </span>
                  <span className="font-serif text-2xl text-charcoal">
                    {formatPriceInr(subtotalInr)}
                  </span>
                </div>

                <p className="text-[11px] leading-relaxed text-olive bg-ivory border border-stone px-3 py-2">
                  Foundation preview: Bag state is stored locally in your browser. Checkout
                  and payment integration will be enabled in Phase 2.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  <Button to="/shop" onClick={closeBag} variant="outline" size="md">
                    Continue
                  </Button>
                  <Button to="/wholesale" onClick={closeBag} variant="primary" size="md">
                    Bulk Enquiry
                  </Button>
                </div>

                <button
                  type="button"
                  onClick={clearBag}
                  className="w-full text-center text-[11px] uppercase tracking-[0.16em] text-olive hover:text-charcoal transition-colors pt-1 cursor-pointer"
                >
                  Clear Demo Bag
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
