import React from 'react';
import { Currency, AreaUnit, Property } from '../types';
import { 
  Building2, 
  Heart, 
  Layers, 
  SlidersHorizontal, 
  Presentation, 
  PhoneCall, 
  Globe, 
  Sparkles,
  CalendarCheck2
} from 'lucide-react';

interface NavbarProps {
  savedCount: number;
  comparedCount: number;
  currency: Currency;
  areaUnit: AreaUnit;
  isPresentationMode: boolean;
  onCurrencyChange: (c: Currency) => void;
  onAreaUnitChange: (u: AreaUnit) => void;
  onTogglePresentationMode: () => void;
  onOpenSavedDrawer: () => void;
  onOpenCompareModal: () => void;
  onOpenScheduleTour: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  comparedCount,
  currency,
  areaUnit,
  isPresentationMode,
  onCurrencyChange,
  onAreaUnitChange,
  onTogglePresentationMode,
  onOpenSavedDrawer,
  onOpenCompareModal,
  onOpenScheduleTour,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e0be75] via-[#c5a059] to-[#8f6d2e] flex items-center justify-center text-[#0a0a0a] shadow-lg shadow-[#c5a059]/15 ring-1 ring-[#c5a059]/50">
            <Building2 className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-neutral-100">
                LuxeHaven
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/30">
                Estates
              </span>
            </div>
            <p className="text-[10px] text-neutral-400 tracking-wider uppercase font-semibold hidden sm:block">
              Exclusive Client Showcase
            </p>
          </div>
        </div>

        {/* Center Presentation Controls / Mode */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={onTogglePresentationMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              isPresentationMode
                ? 'bg-[#c5a059] text-[#0a0a0a] border-[#c5a059] shadow-lg shadow-[#c5a059]/20 font-bold'
                : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#383838] hover:text-white'
            }`}
            title="Toggle Clean Presentation Deck Mode for Client Meetings"
          >
            <Presentation className="w-3.5 h-3.5" />
            <span>{isPresentationMode ? 'Client Deck Mode: ON' : 'Client Deck Mode'}</span>
          </button>
        </div>

        {/* Right Tools (Currency, Unit, Saved, Compare, Tour) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Switcher */}
          <div className="flex items-center bg-[#121212] border border-[#262626] rounded-xl p-0.5">
            {(['USD', 'EUR', 'GBP'] as Currency[]).map((curr) => (
              <button
                key={curr}
                onClick={() => onCurrencyChange(curr)}
                className={`px-2 py-1 text-[11px] font-bold rounded-lg transition ${
                  currency === curr
                    ? 'bg-[#c5a059] text-[#0a0a0a] shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                {curr}
              </button>
            ))}
          </div>

          {/* Area Unit Switcher */}
          <button
            onClick={() => onAreaUnitChange(areaUnit === 'sqft' ? 'sqm' : 'sqft')}
            className="hidden sm:flex px-2.5 py-1.5 bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] rounded-xl text-[11px] font-bold text-neutral-300 transition"
            title="Switch measurement units"
          >
            {areaUnit.toUpperCase()}
          </button>

          {/* Compare Properties Button */}
          {comparedCount > 0 && (
            <button
              onClick={onOpenCompareModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#121212] hover:bg-[#1a1a1a] border border-[#c5a059]/60 text-[#c5a059] rounded-xl text-xs font-semibold transition"
            >
              <Layers className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="hidden sm:inline">Compare</span>
              <span className="w-4 h-4 rounded-full bg-[#c5a059] text-[#0a0a0a] font-bold text-[10px] flex items-center justify-center">
                {comparedCount}
              </span>
            </button>
          )}

          {/* Saved Shortlist Button */}
          <button
            onClick={onOpenSavedDrawer}
            className="relative p-2 sm:px-3 sm:py-1.5 bg-[#121212] hover:bg-[#1a1a1a] border border-[#262626] text-neutral-200 hover:text-white rounded-xl text-xs font-semibold transition flex items-center gap-1.5"
            title="Saved Client Listings"
          >
            <Heart className={`w-4 h-4 ${savedCount > 0 ? 'text-rose-500 fill-rose-500' : 'text-neutral-400'}`} />
            <span className="hidden sm:inline">Saved</span>
            {savedCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-rose-500 text-white font-bold text-[10px] flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Schedule Tour CTA */}
          <button
            onClick={onOpenScheduleTour}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl shadow-lg shadow-[#c5a059]/15 transition"
          >
            <CalendarCheck2 className="w-4 h-4 stroke-[2.2]" />
            <span>Book Showing</span>
          </button>
        </div>
      </div>
    </header>
  );
};
