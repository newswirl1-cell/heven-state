import React, { useState } from 'react';
import { SearchFilters, PropertyType } from '../types';
import { POPULAR_LOCATIONS, PROPERTY_TYPES } from '../data/mockProperties';
import { 
  Search, 
  SlidersHorizontal, 
  X, 
  ChevronDown, 
  Map, 
  LayoutGrid, 
  Columns2, 
  ArrowUpDown,
  Sparkles
} from 'lucide-react';

interface FilterBarProps {
  filters: SearchFilters;
  totalResults: number;
  viewMode: 'split' | 'grid' | 'map';
  onFilterChange: (filters: SearchFilters) => void;
  onOpenAdvancedModal: () => void;
  onViewModeChange: (mode: 'split' | 'grid' | 'map') => void;
  onResetFilters: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  totalResults,
  viewMode,
  onFilterChange,
  onOpenAdvancedModal,
  onViewModeChange,
  onResetFilters,
}) => {
  const [showPriceMenu, setShowPriceMenu] = useState(false);
  const [showBedsMenu, setShowBedsMenu] = useState(false);
  const [showTypeMenu, setShowTypeMenu] = useState(false);

  // Calculate active filter count for badge
  const activeFiltersCount = 
    (filters.propertyType !== 'All' ? 1 : 0) +
    (filters.minPrice > 0 || filters.maxPrice < 100000000 ? 1 : 0) +
    (filters.beds > 0 ? 1 : 0) +
    (filters.baths > 0 ? 1 : 0) +
    (filters.minSqft > 0 ? 1 : 0) +
    (filters.status !== 'All' ? 1 : 0) +
    filters.selectedAmenities.length;

  return (
    <div className="bg-[#0c0c0c]/95 backdrop-blur-md border-y border-[#222222] sticky top-16 z-30 py-3 px-4 sm:px-6 shadow-2xl">
      <div className="max-w-7xl mx-auto space-y-3">
        {/* Main Controls Row */}
        <div className="flex items-center justify-between gap-3 flex-wrap lg:flex-nowrap">
          {/* Search Input Bar */}
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search by city, neighborhood, architectural style, or address..."
              value={filters.query}
              onChange={(e) => onFilterChange({ ...filters, query: e.target.value })}
              className="w-full bg-[#121212] border border-[#262626] hover:border-[#383838] focus:border-[#c5a059] rounded-xl pl-10 pr-9 py-2.5 text-xs sm:text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none transition"
            />
            {filters.query && (
              <button
                onClick={() => onFilterChange({ ...filters, query: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Filter Buttons (Property Type, Price, Beds) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {/* Property Type Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowTypeMenu(!showTypeMenu);
                  setShowPriceMenu(false);
                  setShowBedsMenu(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition whitespace-nowrap ${
                  filters.propertyType !== 'All'
                    ? 'bg-[#c5a059]/15 border-[#c5a059]/70 text-[#c5a059]'
                    : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#383838]'
                }`}
              >
                <span>{filters.propertyType === 'All' ? 'Property Type' : filters.propertyType}</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              {showTypeMenu && (
                <div className="absolute left-0 mt-2 w-56 bg-[#141414] border border-[#2c2c2c] rounded-xl shadow-2xl py-1 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {PROPERTY_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        onFilterChange({ ...filters, propertyType: type as PropertyType });
                        setShowTypeMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-xs font-medium transition ${
                        filters.propertyType === type
                          ? 'bg-[#c5a059]/15 text-[#c5a059] font-bold'
                          : 'text-neutral-300 hover:bg-[#1f1f1f]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Filter Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowPriceMenu(!showPriceMenu);
                  setShowTypeMenu(false);
                  setShowBedsMenu(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition whitespace-nowrap ${
                  filters.minPrice > 0 || filters.maxPrice < 100000000
                    ? 'bg-[#c5a059]/15 border-[#c5a059]/70 text-[#c5a059]'
                    : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#383838]'
                }`}
              >
                <span>
                  {filters.minPrice > 0 || filters.maxPrice < 100000000
                    ? `$${(filters.minPrice / 1_000_000).toFixed(0)}M - $${(filters.maxPrice / 1_000_000).toFixed(0)}M`
                    : 'Price Range'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              {showPriceMenu && (
                <div className="absolute left-0 mt-2 w-64 bg-[#141414] border border-[#2c2c2c] rounded-xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95 duration-150 space-y-3">
                  <div className="text-xs font-bold text-neutral-300">Select Price Range</div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] text-neutral-400 block mb-1">Min Price</span>
                      <select
                        value={filters.minPrice}
                        onChange={(e) => onFilterChange({ ...filters, minPrice: Number(e.target.value) })}
                        className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg p-1.5 text-xs text-neutral-200"
                      >
                        <option value={0}>Any Min</option>
                        <option value={10000000}>$10M</option>
                        <option value={15000000}>$15M</option>
                        <option value={20000000}>$20M</option>
                        <option value={25000000}>$25M</option>
                      </select>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 block mb-1">Max Price</span>
                      <select
                        value={filters.maxPrice}
                        onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                        className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg p-1.5 text-xs text-neutral-200"
                      >
                        <option value={20000000}>$20M</option>
                        <option value={25000000}>$25M</option>
                        <option value={35000000}>$35M</option>
                        <option value={50000000}>$50M</option>
                        <option value={100000000}>$100M+</option>
                      </select>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowPriceMenu(false)}
                    className="w-full py-1.5 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] text-xs font-bold rounded-lg transition"
                  >
                    Apply Price
                  </button>
                </div>
              )}
            </div>

            {/* Beds Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowBedsMenu(!showBedsMenu);
                  setShowPriceMenu(false);
                  setShowTypeMenu(false);
                }}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border transition whitespace-nowrap ${
                  filters.beds > 0
                    ? 'bg-[#c5a059]/15 border-[#c5a059]/70 text-[#c5a059]'
                    : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#383838]'
                }`}
              >
                <span>{filters.beds > 0 ? `${filters.beds}+ Bedrooms` : 'Bedrooms'}</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </button>

              {showBedsMenu && (
                <div className="absolute left-0 mt-2 w-48 bg-[#141414] border border-[#2c2c2c] rounded-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="grid grid-cols-4 gap-1">
                    {[0, 4, 5, 6].map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          onFilterChange({ ...filters, beds: num });
                          setShowBedsMenu(false);
                        }}
                        className={`py-1.5 text-xs font-semibold rounded-lg transition ${
                          filters.beds === num
                            ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                            : 'text-neutral-300 hover:bg-[#1f1f1f]'
                        }`}
                      >
                        {num === 0 ? 'Any' : `${num}+`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* More Filters Trigger */}
            <button
              onClick={onOpenAdvancedModal}
              className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border transition whitespace-nowrap ${
                activeFiltersCount > 0
                  ? 'bg-[#181818] border-[#c5a059]/70 text-[#c5a059]'
                  : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#383838]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>More Filters</span>
              {activeFiltersCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-[#c5a059] text-[#0a0a0a] font-bold text-[10px] flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Right Action Tools: Sort & View Mode Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Sort Dropdown */}
            <div className="relative flex items-center bg-[#121212] border border-[#262626] rounded-xl px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-neutral-400 mr-1.5" />
              <select
                value={filters.sortBy}
                onChange={(e) =>
                  onFilterChange({
                    ...filters,
                    sortBy: e.target.value as SearchFilters['sortBy'],
                  })
                }
                className="bg-transparent text-xs text-neutral-200 font-medium focus:outline-none cursor-pointer pr-2"
              >
                <option value="recommended" className="bg-[#141414] text-neutral-200">
                  Recommended
                </option>
                <option value="price-desc" className="bg-[#141414] text-neutral-200">
                  Price: High to Low
                </option>
                <option value="price-asc" className="bg-[#141414] text-neutral-200">
                  Price: Low to High
                </option>
                <option value="sqft-desc" className="bg-[#141414] text-neutral-200">
                  Square Footage (Largest)
                </option>
                <option value="newest" className="bg-[#141414] text-neutral-200">
                  Newest Listings
                </option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-[#0a0a0a] border border-[#262626] rounded-xl p-0.5">
              <button
                onClick={() => onViewModeChange('split')}
                title="Split Screen (Grid + Map)"
                className={`p-1.5 rounded-lg transition ${
                  viewMode === 'split'
                    ? 'bg-[#c5a059] text-[#0a0a0a]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Columns2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange('grid')}
                title="Grid Only"
                className={`p-1.5 rounded-lg transition ${
                  viewMode === 'grid'
                    ? 'bg-[#c5a059] text-[#0a0a0a]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewModeChange('map')}
                title="Map Only"
                className={`p-1.5 rounded-lg transition ${
                  viewMode === 'map'
                    ? 'bg-[#c5a059] text-[#0a0a0a]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <Map className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Badges Row (if any active filters exist) */}
        {activeFiltersCount > 0 && (
          <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-[#222222]">
            <span className="text-[11px] text-neutral-400 font-semibold uppercase tracking-wider">
              Active Filters:
            </span>

            {filters.propertyType !== 'All' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-xs font-medium">
                {filters.propertyType}
                <button
                  onClick={() => onFilterChange({ ...filters, propertyType: 'All' })}
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {(filters.minPrice > 0 || filters.maxPrice < 100000000) && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-xs font-medium">
                ${(filters.minPrice / 1_000_000).toFixed(0)}M - ${(filters.maxPrice / 1_000_000).toFixed(0)}M
                <button
                  onClick={() => onFilterChange({ ...filters, minPrice: 0, maxPrice: 100000000 })}
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {filters.beds > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-xs font-medium">
                {filters.beds}+ Beds
                <button
                  onClick={() => onFilterChange({ ...filters, beds: 0 })}
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}

            {filters.selectedAmenities.map((amenity) => (
              <span
                key={amenity}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-xs font-medium"
              >
                {amenity}
                <button
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      selectedAmenities: filters.selectedAmenities.filter((a) => a !== amenity),
                    })
                  }
                  className="hover:text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}

            <button
              onClick={onResetFilters}
              className="text-[11px] text-neutral-400 hover:text-[#c5a059] font-semibold underline underline-offset-2 transition ml-1"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
