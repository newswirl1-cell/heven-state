import React from 'react';
import { Property, Currency, AreaUnit } from '../types';
import { formatPrice, formatArea } from '../utils/formatters';
import { X, Layers, Trash2, CheckCircle2, Bed, Bath, Maximize2, Sparkles, Building2 } from 'lucide-react';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProperties: Property[];
  currency: Currency;
  areaUnit: AreaUnit;
  onRemoveFromCompare: (propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
  onClearAll: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  onClose,
  comparedProperties,
  currency,
  areaUnit,
  onRemoveFromCompare,
  onSelectProperty,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="bg-[#0e0e0e] border border-[#262626] rounded-3xl w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-[#222222] flex items-center justify-between bg-[#0a0a0a]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#c5a059]/15 text-[#c5a059] border border-[#c5a059]/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-serif text-white tracking-tight">
                Side-by-Side Property Comparison
              </h2>
              <p className="text-xs text-neutral-400">
                Comparing {comparedProperties.length} selected luxury properties
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {comparedProperties.length > 0 && (
              <button
                onClick={onClearAll}
                className="text-xs text-neutral-400 hover:text-white px-3 py-1.5 rounded-xl hover:bg-[#181818] transition border border-transparent hover:border-[#282828]"
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#181818] transition border border-[#282828]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Table Area */}
        <div className="p-6 overflow-x-auto overflow-y-auto flex-1 custom-scroll bg-[#0e0e0e]">
          {comparedProperties.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <Building2 className="w-12 h-12 text-neutral-600 mx-auto" />
              <h3 className="text-base font-bold font-serif text-neutral-300">No properties selected</h3>
              <p className="text-xs text-neutral-500">
                Check the "Compare" box on property cards to view their metrics side by side.
              </p>
            </div>
          ) : (
            <div className="min-w-[650px] space-y-6">
              {/* Properties Header Cards */}
              <div className="grid grid-cols-5 gap-4">
                <div className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-end pb-2">
                  Properties
                </div>
                {comparedProperties.map((prop) => (
                  <div key={prop.id} className="space-y-2 bg-[#121212] p-3 rounded-2xl border border-[#222222]">
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#262626]">
                      <img
                        src={prop.images[0]?.url}
                        alt={prop.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => onRemoveFromCompare(prop.id)}
                        className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-black/70 text-neutral-400 hover:text-rose-400 transition backdrop-blur-sm"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-sm font-bold font-serif text-[#c5a059]">
                      {formatPrice(prop.price, currency)}
                    </div>
                    <h4 className="text-xs font-semibold text-neutral-100 line-clamp-1">
                      {prop.title}
                    </h4>
                    <button
                      onClick={() => {
                        onSelectProperty(prop);
                        onClose();
                      }}
                      className="w-full py-1.5 bg-[#181818] hover:bg-[#222222] text-neutral-200 text-xs font-bold rounded-lg transition border border-[#282828] hover:border-[#383838]"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>

              {/* Comparison Rows */}
              <div className="space-y-2 text-xs">
                {/* Price / Sqft */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Price / Sq Ft</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      ${p.pricePerSqft.toLocaleString()}
                    </div>
                  ))}
                </div>

                {/* Living Area */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Living Area</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      {formatArea(p.sqft, areaUnit)}
                    </div>
                  ))}
                </div>

                {/* Bedrooms & Bathrooms */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Beds / Baths</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      {p.beds} Beds / {p.baths} Baths
                    </div>
                  ))}
                </div>

                {/* Lot Size */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Lot Size</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      {p.lotSizeAcres} Acres
                    </div>
                  ))}
                </div>

                {/* Year Built */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Year Built</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      {p.yearBuilt}
                    </div>
                  ))}
                </div>

                {/* Architectural Style */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Architectural Style</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium truncate">
                      {p.architecturalStyle}
                    </div>
                  ))}
                </div>

                {/* Annual Taxes */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Annual Taxes</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      ${p.annualTaxes.toLocaleString()}/yr
                    </div>
                  ))}
                </div>

                {/* Walk / Transit Score */}
                <div className="grid grid-cols-5 gap-4 p-3 bg-[#121212] border border-[#1e1e1e] rounded-xl items-center">
                  <div className="font-semibold text-neutral-400">Walk & Transit Score</div>
                  {comparedProperties.map((p) => (
                    <div key={p.id} className="text-neutral-200 font-medium">
                      Walk: {p.walkScore} | Transit: {p.transitScore}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
