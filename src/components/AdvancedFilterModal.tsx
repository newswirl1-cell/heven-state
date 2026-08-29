import React from 'react';
import { SearchFilters, PropertyType } from '../types';
import { AMENITY_OPTIONS, PROPERTY_TYPES } from '../data/mockProperties';
import { X, SlidersHorizontal, Check, RefreshCw } from 'lucide-react';

interface AdvancedFilterModalProps {
  isOpen: boolean;
  filters: SearchFilters;
  totalMatches: number;
  onClose: () => void;
  onFilterChange: (filters: SearchFilters) => void;
  onReset: () => void;
}

export const AdvancedFilterModal: React.FC<AdvancedFilterModalProps> = ({
  isOpen,
  filters,
  totalMatches,
  onClose,
  onFilterChange,
  onReset,
}) => {
  if (!isOpen) return null;

  const toggleAmenity = (amenity: string) => {
    const next = filters.selectedAmenities.includes(amenity)
      ? filters.selectedAmenities.filter((a) => a !== amenity)
      : [...filters.selectedAmenities, amenity];
    onFilterChange({ ...filters, selectedAmenities: next });
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-[#0e0e0e] border border-[#262626] rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-[#222222] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#c5a059]/15 rounded-xl text-[#c5a059] border border-[#c5a059]/30">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-white tracking-tight">Detailed Property Filters</h2>
              <p className="text-xs text-neutral-400">Refine search across luxury portfolios and estates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#1a1a1a] transition border border-[#2c2c2c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 custom-scroll bg-[#0e0e0e]">
          {/* Property Type */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2.5">
              Property Architecture & Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PROPERTY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onFilterChange({ ...filters, propertyType: type as PropertyType })}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border text-left transition flex items-center justify-between ${
                    filters.propertyType === type
                      ? 'bg-[#c5a059]/15 border-[#c5a059] text-[#c5a059]'
                      : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#3a3a3a]'
                  }`}
                >
                  <span className="truncate">{type}</span>
                  {filters.propertyType === type && <Check className="w-3.5 h-3.5 text-[#c5a059]" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                Price Range (USD)
              </label>
              <span className="text-xs text-[#c5a059] font-semibold">
                ${(filters.minPrice / 1_000_000).toFixed(1)}M -{' '}
                {filters.maxPrice >= 50_000_000 ? '$50M+' : `$${(filters.maxPrice / 1_000_000).toFixed(1)}M`}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-neutral-400 block mb-1">Minimum Price</span>
                <select
                  value={filters.minPrice}
                  onChange={(e) => onFilterChange({ ...filters, minPrice: Number(e.target.value) })}
                  className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                >
                  <option value={0}>No Min</option>
                  <option value={10000000}>$10,000,000</option>
                  <option value={15000000}>$15,000,000</option>
                  <option value={20000000}>$20,000,000</option>
                  <option value={25000000}>$25,000,000</option>
                  <option value={30000000}>$30,000,000</option>
                </select>
              </div>
              <div>
                <span className="text-[11px] text-neutral-400 block mb-1">Maximum Price</span>
                <select
                  value={filters.maxPrice}
                  onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
                  className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
                >
                  <option value={15000000}>$15,000,000</option>
                  <option value={20000000}>$20,000,000</option>
                  <option value={30000000}>$30,000,000</option>
                  <option value={40000000}>$40,000,000</option>
                  <option value={100000000}>Any Max ($100M+)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bedrooms & Bathrooms */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Bedrooms (Minimum)
              </label>
              <div className="flex rounded-xl overflow-hidden border border-[#262626] bg-[#121212]">
                {[0, 4, 5, 6, 7].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onFilterChange({ ...filters, beds: num })}
                    className={`flex-1 py-2 text-xs font-semibold transition ${
                      filters.beds === num
                        ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                        : 'text-neutral-300 hover:bg-[#1c1c1c]'
                    }`}
                  >
                    {num === 0 ? 'Any' : `${num}+`}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Bathrooms (Minimum)
              </label>
              <div className="flex rounded-xl overflow-hidden border border-[#262626] bg-[#121212]">
                {[0, 4, 6, 8, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onFilterChange({ ...filters, baths: num })}
                    className={`flex-1 py-2 text-xs font-semibold transition ${
                      filters.baths === num
                        ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                        : 'text-neutral-300 hover:bg-[#1c1c1c]'
                    }`}
                  >
                    {num === 0 ? 'Any' : `${num}+`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Square Footage & Year Built */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Living Area (Min Sq Ft)
              </label>
              <select
                value={filters.minSqft}
                onChange={(e) => onFilterChange({ ...filters, minSqft: Number(e.target.value) })}
                className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
              >
                <option value={0}>Any Size</option>
                <option value={5000}>5,000+ sq ft</option>
                <option value={7000}>7,000+ sq ft</option>
                <option value={10000}>10,000+ sq ft (Mega Estate)</option>
                <option value={12000}>12,000+ sq ft</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Listing Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
                className="w-full bg-[#121212] border border-[#2a2a2a] rounded-xl px-3 py-2.5 text-xs text-neutral-100 focus:border-[#c5a059] focus:outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="For Sale">For Sale</option>
                <option value="New Listing">New Listing</option>
                <option value="Price Improved">Price Improved</option>
                <option value="Exclusive Off-Market">Exclusive Off-Market</option>
              </select>
            </div>
          </div>

          {/* Luxury Amenities Multi-Select */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2.5">
              Luxury Amenities & Features ({filters.selectedAmenities.length} selected)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AMENITY_OPTIONS.map((amenity) => {
                const isSelected = filters.selectedAmenities.includes(amenity);
                return (
                  <button
                    key={amenity}
                    type="button"
                    onClick={() => toggleAmenity(amenity)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-[#c5a059]/20 border-[#c5a059] text-[#c5a059] font-semibold'
                        : 'bg-[#121212] border-[#262626] text-neutral-300 hover:border-[#3a3a3a]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-md border flex items-center justify-center transition ${
                        isSelected
                          ? 'bg-[#c5a059] border-[#c5a059] text-[#0a0a0a]'
                          : 'border-neutral-700 bg-[#1a1a1a]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                    <span className="truncate">{amenity}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#222222] bg-[#0a0a0a] flex items-center justify-between gap-3">
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-neutral-400 hover:text-white rounded-xl hover:bg-[#181818] transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="text-xs text-neutral-400">
              <strong className="text-white font-bold">{totalMatches}</strong> listings match
            </span>
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl shadow-lg shadow-[#c5a059]/15 transition"
            >
              Show Results
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
