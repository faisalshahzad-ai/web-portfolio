import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShortlist } from '../context/ShortlistContext';

export function CollectionDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearItems,
    subtotal,
  } = useShortlist();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Curated Demo Selection"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md flex flex-col shadow-2xl border-l"
            style={{
              backgroundColor: '#F4E9DA',
              color: '#30241F',
              borderColor: 'rgba(48, 36, 31, 0.14)',
            }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#30241F]/15">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6C5244]">
                  Illustrative Demo Selection
                </p>
                <h2 className="font-display text-2xl font-semibold">Curated Shortlist</h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close shortlist drawer"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md hover:bg-[#30241F]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingBag className="w-8 h-8 mx-auto mb-3 opacity-40" />
                  <p className="font-display text-2xl mb-2">Your shortlist is empty</p>
                  <p className="text-sm text-[#6C5244] max-w-xs mx-auto">
                    Select any piece from Collections to preview interactive quantity controls and subtotal calculations.
                  </p>
                </div>
              ) : (
                items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#30241F]/12"
                  >
                    <div className="w-20 h-24 rounded-md overflow-hidden shrink-0 bg-[#E9DAC6]">
                      <img
                        src={product.image}
                        alt={product.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        style={{ objectPosition: product.objectPosition || 'center center' }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-[#6C5244] truncate">{product.collection}</p>
                      <h3 className="font-display text-lg font-semibold leading-snug">
                        {product.title}
                      </h3>
                      <p className="text-sm font-medium tabular-nums mt-1">
                        ${product.demoPrice.toFixed(2)}{' '}
                        <span className="text-xs font-normal text-[#6C5244]">(Demo)</span>
                      </p>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#30241F]/20 rounded-md">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, -1)}
                            aria-label={`Decrease quantity for ${product.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#30241F]/10"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, 1)}
                            aria-label={`Increase quantity for ${product.title}`}
                            className="w-8 h-8 inline-flex items-center justify-center hover:bg-[#30241F]/10"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(product.id)}
                          aria-label={`Remove ${product.title}`}
                          className="p-2 text-[#6C5244] hover:text-[#30241F] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[#30241F]/15 bg-[#E9DAC6]/70 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#6C5244]">Demo Subtotal</span>
                  <span className="font-display text-2xl font-semibold tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#6C5244]">
                  Demonstration interface only. No live checkout, inventory reservation, or payment processing is enabled.
                </p>
                <div className="flex gap-3">
                  <Link
                    to="/contact?service=E-commerce+Design"
                    onClick={closeDrawer}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 rounded-md bg-[#30241F] text-[#F4E9DA] text-xs font-semibold uppercase tracking-wider hover:bg-[#A66E48] transition-colors text-center"
                  >
                    Enquire About Edition
                  </Link>
                  <button
                    type="button"
                    onClick={clearItems}
                    className="min-h-[44px] px-4 py-2.5 rounded-md border border-[#30241F]/25 text-xs font-medium hover:bg-[#30241F]/10 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
