import { Eye, Plus } from 'lucide-react';
import { ProductItem } from '../data/avenorData';
import { useShortlist } from '../context/ShortlistContext';

interface ProductCardProps {
  product: ProductItem;
  onPreview: (product: ProductItem) => void;
}

export function ProductCard({ product, onPreview }: ProductCardProps) {
  const { addItem } = useShortlist();

  return (
    <article className="group flex flex-col border rounded-xl overflow-hidden transition-transform duration-300 hover:-translate-y-0.5"
      style={{
        borderColor: 'var(--av-border)',
        backgroundColor: product.toneSurface,
        color: '#30241F',
      }}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#E5D6C3]">
        <button
          type="button"
          onClick={() => onPreview(product)}
          aria-label={`Preview ${product.title}`}
          data-cursor="Inspect"
          className="w-full h-full block focus-visible:outline-offset-[-4px]"
        >
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover av-image-zoom"
            style={{ objectPosition: product.objectPosition || 'center center' }}
          />
        </button>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#6C5244] tracking-wide">
            {product.collection} <span aria-hidden="true">·</span> {product.editionNote}
          </p>
          <h3 className="font-display text-2xl font-semibold leading-snug mt-1.5">
            {product.title}
          </h3>
          <p className="text-sm text-[#584338] leading-relaxed mt-2 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#30241F]/12 flex items-center justify-between gap-3">
          <div>
            <span className="text-base font-semibold tabular-nums">
              ${product.demoPrice.toFixed(2)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPreview(product)}
              className="min-h-[40px] px-3 py-2 rounded-md border border-[#30241F]/25 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-[#30241F]/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Details</span>
            </button>
            <button
              type="button"
              onClick={() => addItem(product)}
              className="min-h-[40px] px-3.5 py-2 rounded-md bg-[#30241F] text-[#F4E9DA] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#A66E48] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Shortlist</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
