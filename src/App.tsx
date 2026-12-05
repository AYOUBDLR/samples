import { useState } from 'react';
import { ArrowRight, Search, ShoppingBag } from 'lucide-react';
import { SampleCardImage } from './components/SampleCardImage';
import { CountdownTimer } from './components/CountdownTimer';
import { ProductGrid } from './components/ProductGrid';
import { ModalDialog, type LegalDocType } from './components/ModalDialog';
import { GIRL_HERO_IMAGE } from './data/samples';

const OFFER_REDIRECT_URL = 'https://prizedirect.site/cl/i/1xjvlp';

export default function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocType>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleOpenSearch = () => {
    setShowSearch(true);
    const el = document.getElementById('samples-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FAFAFA] text-zinc-900">
      {/* Slim 3-Zone Editorial Top Bar matching reference */}
      <header className="sticky top-0 z-40 h-14 bg-white/95 backdrop-blur-sm border-b border-zinc-200/80 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-8">
          <nav
            aria-label="Primary sections"
            className="flex items-center gap-5 text-xs sm:text-sm font-medium text-zinc-600"
          >
            <a
              href="#samples-grid"
              className="hover:text-zinc-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Samples
            </a>
            <a
              href="#samples-grid"
              onClick={() => setSearchQuery('Perfume')}
              className="hidden sm:inline hover:text-zinc-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Fragrances
            </a>
            <a
              href="#samples-grid"
              onClick={() => setSearchQuery('Sephora')}
              className="hidden md:inline hover:text-zinc-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              Beauty Sets
            </a>
            <a
              href="#samples-grid"
              onClick={() => setSearchQuery('')}
              className="hidden md:inline hover:text-zinc-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              All 30 Items
            </a>
          </nav>

          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-black tracking-tight uppercase whitespace-nowrap shrink-0"
            aria-label="Free Samples Home"
          >
            <span className="text-zinc-950">Free</span>
            <span className="text-[#DF1B72]">Samples</span>
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenSearch}
              aria-label="Search free samples"
              className="p-2 rounded-lg text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B72]"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <a
              href={OFFER_REDIRECT_URL}
              rel="noopener noreferrer"
              aria-label="Claim selected sample"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#DF1B72] hover:bg-[#BE185D] text-white font-display text-xs font-bold uppercase tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B72] focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Claim</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 flex flex-col items-center px-3 sm:px-6 pt-4 sm:pt-6">
        {/* Full-Width Panoramic Hero Banner: User's Previous Girl + Reference Right Showcase */}
        <section
          aria-label="Featured sample promotion"
          className="w-full max-w-6xl mx-auto bg-white rounded-3xl border border-zinc-200/80 shadow-[0_18px_48px_-14px_rgba(24,24,27,0.08)] overflow-hidden"
        >
          <a
            href={OFFER_REDIRECT_URL}
            rel="noopener noreferrer"
            aria-label="Choose a free product with zero obligations"
            className="grid grid-cols-1 md:grid-cols-12 items-stretch bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B72] focus-visible:ring-inset"
          >
            {/* Left: The girl portrait added before */}
            <div className="md:col-span-5 relative bg-white h-[260px] sm:h-[310px] md:h-auto overflow-hidden">
              <SampleCardImage
                src={GIRL_HERO_IMAGE}
                alt="Smiling woman holding a pink glass fragrance sample bottle"
                fallbackTitle="Free Fragrance Sample"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent via-white/50 to-white pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Right: Pink powder burst + beauty products + Choose a Free Product callout */}
            <div className="md:col-span-7 bg-white flex items-end justify-center pt-3 sm:pt-4 px-2 sm:px-4">
              <SampleCardImage
                src="/assets/hero_right_showcase.png"
                alt="Pink powder splash behind Aura Parfum, serum, lipstick, and pink tumbler with Choose a Free Product With Zero Obligations callout"
                fallbackTitle="Choose a Free Product With Zero Obligations"
                className="w-full h-auto max-h-[380px] object-contain object-bottom block"
              />
            </div>
          </a>
        </section>

        {/* Eligibility Copy + Obsidian & Pink Countdown Timer + Primary Claim Button */}
        <section className="w-full max-w-4xl mx-auto text-center mt-8 sm:mt-10 px-2">
          <h1
            className="font-display font-extrabold tracking-tight text-zinc-900 mx-auto max-w-2xl leading-[1.1]"
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            You May Be Eligible For A Free Sample
          </h1>

          <p className="mt-2.5 text-[15px] sm:text-base leading-relaxed text-zinc-600 max-w-lg mx-auto">
            You have the chance to receive real products from real brands — no credit card, no
            catch.
          </p>

          <div className="mt-6 flex justify-center">
            <CountdownTimer />
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href={OFFER_REDIRECT_URL}
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-w-[280px] h-14 px-10 inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#DF1B72] hover:bg-[#BE185D] active:scale-[0.99] text-white font-display font-bold text-base sm:text-lg transition-all duration-150 shadow-[0_12px_28px_-8px_rgba(223,27,114,0.45)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF1B72] focus-visible:ring-offset-2"
            >
              <span>Claim Free Samples</span>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </a>
          </div>
        </section>

        <div className="w-full mt-10">
          <ProductGrid
            offerUrl={OFFER_REDIRECT_URL}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            showSearch={showSearch}
            onCloseSearch={() => setShowSearch(false)}
          />
        </div>
      </main>

      <footer className="py-5 px-4 sm:px-6 text-center text-xs text-zinc-500 border-t border-zinc-200/70 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            US Residents 18+ only · No purchase necessary · While supplies last
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveLegalDoc('privacy')}
              className="hover:text-zinc-900 underline-offset-2 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveLegalDoc('terms')}
              className="hover:text-zinc-900 underline-offset-2 hover:underline cursor-pointer"
            >
              Official Rules
            </button>
          </div>
        </div>
      </footer>

      <ModalDialog
        activeDoc={activeLegalDoc}
        onClose={() => setActiveLegalDoc(null)}
      />
    </div>
  );
}
