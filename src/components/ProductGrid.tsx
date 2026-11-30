import { useEffect, useRef } from 'react';
import { Search, Star, X } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/products';
import { SampleCardImage } from './SampleCardImage';

interface ProductGridProps {
  offerUrl: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  showSearch: boolean;
  onCloseSearch: () => void;
}

export function ProductGrid({
  offerUrl,
  searchQuery,
  onSearchChange,
  showSearch,
  onCloseSearch,
}: ProductGridProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (showSearch) {
      inputRef.current?.focus();
    }
  }, [showSearch]);

  const trimmed = searchQuery.trim().toLowerCase();
  const filteredProducts = trimmed
    ? SAMPLE_PRODUCTS.filter((p) => p.title.toLowerCase().includes(trimmed))
    : SAMPLE_PRODUCTS;

  return (
    <section
      id="samples-grid"
      aria-label="Available sample products"
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-16 pt-2 scroll-mt-16"
    >
      <div className="text-center mb-8">
        <p className="text-xs font-semibold tracking-wide text-[#DF1B72] uppercase">
          Featured US Samples
        </p>
        <h2
          className="mt-1.5 font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900"
          style={{ textWrap: 'balance' }}
        >
          Pick a limited-edition sample to claim free today
        </h2>

        {showSearch && (
          <div className="mt-5 max-w-md mx-auto relative flex items-center">
            <Search
              className="w-4 h-4 text-zinc-400 absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search samples (e.g. Sephora, Stanley, Dior, e.l.f.)"
              aria-label="Search free sample products"
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-[#DF1B72] focus:ring-2 focus:ring-[#DF1B72]/20"
            />
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCloseSearch();
              }}
              aria-label="Close search"
              className="absolute right-2 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-zinc-200 p-10 text-center max-w-lg mx-auto">
          <p className="font-display text-base font-bold text-zinc-900">
            No sample products matched "{searchQuery}"
          </p>
          <p className="mt-1 text-sm text-zinc-500">
            Clear your search to browse all 30 featured samples.
          </p>
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#DF1B72] hover:bg-[#BE185D] text-white font-display text-xs font-bold uppercase tracking-wide cursor-pointer"
          >
            Show All Samples
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-2xl border border-zinc-200/90 hover:border-[#DF1B72]/60 transition-colors duration-150 p-4 flex flex-col justify-between text-left"
            >
              <div>
                <div className="aspect-[4/3] w-full rounded-xl bg-white border border-zinc-100 overflow-hidden flex items-center justify-center p-2">
                  <SampleCardImage
                    src={product.image}
                    alt={product.title}
                    fallbackTitle={product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-3.5">
                  <div className="text-[11px] font-bold tracking-wide uppercase text-[#0052B4]">
                    Limited Edition
                  </div>

                  <h3 className="mt-1 font-display text-[15px] font-bold tracking-tight text-zinc-900 leading-snug min-h-[2.4rem]">
                    {product.title}
                  </h3>

                  <div className="mt-2 flex items-center justify-between gap-2 text-xs">
                    <div className="inline-flex items-center gap-1 text-zinc-800 font-semibold tabular-nums">
                      <span>{product.rating}</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-400" aria-hidden="true">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      </span>
                    </div>
                    <span className="font-semibold text-emerald-600 tabular-nums whitespace-nowrap">
                      {product.claimedCount} claimed
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline gap-2 text-xs font-bold tabular-nums">
                    <span className="text-zinc-400 line-through font-medium">
                      {product.originalPrice}
                    </span>
                    <span className="text-[#DF1B72] tracking-wide uppercase">
                      Free Today
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={offerUrl}
                  rel="noopener noreferrer"
                  className="w-full h-11 px-4 inline-flex items-center justify-center rounded-xl bg-[#DF1B72] hover:bg-[#BE185D] active:scale-[0.99] text-white font-display font-bold text-xs tracking-wide uppercase transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B72] focus-visible:ring-offset-2"
                >
                  Claim Sample
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
