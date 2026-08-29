import React from 'react';
import { Sparkles, Compass, ShieldCheck, MapPin, Building, Award } from 'lucide-react';
import { PropertyType } from '../types';

interface HeroSearchProps {
  totalListingsCount: number;
  totalPortfolioValueFormatted: string;
  onSelectQuickLocation: (location: string) => void;
  onSelectQuickType: (type: PropertyType) => void;
  isPresentationMode?: boolean;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  totalListingsCount,
  totalPortfolioValueFormatted,
  onSelectQuickLocation,
  onSelectQuickType,
  isPresentationMode = false,
}) => {
  if (isPresentationMode) {
    return (
      <div className="bg-gradient-to-r from-[#0a0a0a] via-[#141414] to-[#0a0a0a] border-b border-[#222222] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#c5a059] text-xs font-bold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>Private Client Portfolio Presentation</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-white mt-1">
              Curated Architectural Residences & Estates
            </h1>
          </div>
          <div className="flex items-center gap-6 text-xs text-neutral-300">
            <div>
              <span className="text-neutral-400 block text-[11px]">Curated Listings</span>
              <strong className="text-white text-sm">{totalListingsCount} Exclusive Homes</strong>
            </div>
            <div>
              <span className="text-neutral-400 block text-[11px]">Total Portfolio</span>
              <strong className="text-[#c5a059] text-sm">{totalPortfolioValueFormatted}</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-[#0a0a0a] border-b border-[#222222] py-10 sm:py-14 px-4 sm:px-6">
      {/* Background visual subtle dark glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#c5a059]/10 via-[#0a0a0a] to-[#0a0a0a] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto space-y-6 text-center sm:text-left">
        {/* Top Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c5a059]/10 border border-[#c5a059]/30 text-[#c5a059] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Curated Global Luxury Real Estate Portfolio</span>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-3xl space-y-3">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-100 tracking-tight leading-[1.15]">
            Discover Architectural Excellence & Waterfront Sanctuaries
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
            Explore verified private residences, iconic penthouses, and off-market estates featuring interactive maps, high-definition photography, and 360° virtual tours.
          </p>
        </div>

        {/* Fast Discovery Pills */}
        <div className="flex items-center gap-2 flex-wrap pt-2">
          <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider hidden sm:inline mr-1">
            Curated Collections:
          </span>
          <button
            onClick={() => onSelectQuickLocation('Malibu, CA')}
            className="px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-xs font-semibold text-neutral-200 hover:text-[#c5a059] hover:border-[#c5a059]/40 transition"
          >
            🌊 Malibu Oceanfront
          </button>
          <button
            onClick={() => onSelectQuickLocation('Tribeca, NY')}
            className="px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-xs font-semibold text-neutral-200 hover:text-[#c5a059] hover:border-[#c5a059]/40 transition"
          >
            🏙️ Manhattan Penthouses
          </button>
          <button
            onClick={() => onSelectQuickLocation('Miami Beach, FL')}
            className="px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-xs font-semibold text-neutral-200 hover:text-[#c5a059] hover:border-[#c5a059]/40 transition"
          >
            🌴 Star Island Compounds
          </button>
          <button
            onClick={() => onSelectQuickLocation('Bel Air, CA')}
            className="px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-xs font-semibold text-neutral-200 hover:text-[#c5a059] hover:border-[#c5a059]/40 transition"
          >
            🏰 Bel Air Estates
          </button>
          <button
            onClick={() => onSelectQuickLocation('Aspen, CO')}
            className="px-3 py-1.5 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-xs font-semibold text-neutral-200 hover:text-[#c5a059] hover:border-[#c5a059]/40 transition"
          >
            🏔️ Aspen Alpine Chalets
          </button>
        </div>

        {/* Proof metrics row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#222222]">
          <div>
            <div className="text-xl sm:text-2xl font-bold text-[#c5a059] font-serif">
              {totalPortfolioValueFormatted}
            </div>
            <div className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
              Active Portfolio
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-serif">
              {totalListingsCount} Prime Listings
            </div>
            <div className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
              Verified Properties
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-serif">100% Verified</div>
            <div className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
              Authentic Architectural Specs
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-bold text-white font-serif">VIP Concierge</div>
            <div className="text-[11px] text-neutral-400 uppercase tracking-wider font-semibold">
              Private Showings on Demand
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
