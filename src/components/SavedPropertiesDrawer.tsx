import React from 'react';
import { Property, SavedItem, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { 
  X, 
  Heart, 
  Trash2, 
  Printer, 
  Star, 
  ExternalLink, 
  Sparkles, 
  FileText,
  DollarSign
} from 'lucide-react';

interface SavedPropertiesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedItems: SavedItem[];
  allProperties: Property[];
  currency: Currency;
  onSelectProperty: (property: Property) => void;
  onRemoveSaved: (propertyId: string) => void;
  onUpdateNotes: (propertyId: string, notes: string) => void;
  onUpdateRating: (propertyId: string, rating: 1 | 2 | 3 | 4 | 5) => void;
  onUpdateCategory: (propertyId: string, category: SavedItem['category']) => void;
}

export const SavedPropertiesDrawer: React.FC<SavedPropertiesDrawerProps> = ({
  isOpen,
  onClose,
  savedItems,
  allProperties,
  currency,
  onSelectProperty,
  onRemoveSaved,
  onUpdateNotes,
  onUpdateRating,
  onUpdateCategory,
}) => {
  if (!isOpen) return null;

  // Resolve full property data
  const savedPropertiesWithData = savedItems
    .map((item) => {
      const property = allProperties.find((p) => p.id === item.propertyId);
      return property ? { item, property } : null;
    })
    .filter(Boolean) as { item: SavedItem; property: Property }[];

  const totalPortfolioValue = savedPropertiesWithData.reduce(
    (sum, { property }) => sum + property.price,
    0
  );

  return (
    <div className="fixed inset-0 z-[1100] flex justify-end bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-[#0e0e0e] border-l border-[#262626] h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-[#222222] flex items-center justify-between bg-[#0a0a0a]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif text-white tracking-tight">Client Shortlist Portfolio</h2>
              <p className="text-xs text-neutral-400">
                {savedPropertiesWithData.length} curated properties saved
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#181818] transition border border-[#282828]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Portfolio Summary Bar */}
        {savedPropertiesWithData.length > 0 && (
          <div className="p-4 bg-[#0a0a0a] border-b border-[#222222] flex items-center justify-between text-xs">
            <div>
              <span className="text-neutral-400 block text-[11px]">Total Shortlist Value</span>
              <span className="text-base font-bold font-serif text-[#c5a059]">
                {formatPrice(totalPortfolioValue, currency)}
              </span>
            </div>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#181818] hover:bg-[#222222] text-neutral-200 font-semibold transition text-xs border border-[#2c2c2c]"
            >
              <Printer className="w-3.5 h-3.5 text-[#c5a059]" />
              <span>Export Deck</span>
            </button>
          </div>
        )}

        {/* Content List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 custom-scroll bg-[#0e0e0e]">
          {savedPropertiesWithData.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#141414] border border-[#262626] flex items-center justify-center mx-auto text-neutral-500">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold font-serif text-neutral-200">Your shortlist is empty</h3>
              <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                Click the heart icon on any listing to bookmark it and add private notes or client ratings.
              </p>
            </div>
          ) : (
            savedPropertiesWithData.map(({ item, property }) => (
              <div
                key={property.id}
                className="bg-[#121212] border border-[#222222] rounded-2xl p-3.5 space-y-3 transition hover:border-[#3a3a3a]"
              >
                <div className="flex gap-3">
                  <img
                    src={property.images[0]?.url}
                    alt={property.title}
                    className="w-24 h-24 rounded-xl object-cover shrink-0 cursor-pointer border border-[#262626]"
                    onClick={() => {
                      onSelectProperty(property);
                      onClose();
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div className="text-sm font-bold font-serif text-[#c5a059]">
                        {formatPrice(property.price, currency)}
                      </div>
                      <button
                        onClick={() => onRemoveSaved(property.id)}
                        className="text-neutral-500 hover:text-rose-400 p-1 transition"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h4
                      onClick={() => {
                        onSelectProperty(property);
                        onClose();
                      }}
                      className="text-xs font-semibold text-neutral-100 truncate cursor-pointer hover:text-[#c5a059] transition"
                    >
                      {property.title}
                    </h4>
                    <p className="text-[11px] text-neutral-400 truncate">
                      {property.city}, {property.state} • {property.beds}b/{property.baths}ba
                    </p>

                    {/* Star Rating */}
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => onUpdateRating(property.id, star as 1 | 2 | 3 | 4 | 5)}
                          className="text-[#c5a059] hover:scale-110 transition"
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              star <= item.clientRating ? 'fill-[#c5a059]' : 'text-neutral-700'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-[10px] text-neutral-400 ml-1">Client Priority</span>
                    </div>
                  </div>
                </div>

                {/* Status Category and Notes */}
                <div className="pt-2 border-t border-[#222222] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[11px] text-neutral-400">Category Tag:</span>
                    <select
                      value={item.category}
                      onChange={(e) =>
                        onUpdateCategory(property.id, e.target.value as SavedItem['category'])
                      }
                      className="bg-[#181818] border border-[#282828] text-neutral-200 text-[11px] rounded-lg px-2 py-1 focus:outline-none focus:border-[#c5a059]"
                    >
                      <option value="Must See">Must See</option>
                      <option value="Second Choice">Second Choice</option>
                      <option value="Price Contingent">Price Contingent</option>
                    </select>
                  </div>

                  {/* Private Note Input */}
                  <div>
                    <input
                      type="text"
                      placeholder="Add private client note (e.g. loves primary suite)..."
                      value={item.notes}
                      onChange={(e) => onUpdateNotes(property.id, e.target.value)}
                      className="w-full bg-[#181818] border border-[#282828] focus:border-[#c5a059] rounded-xl px-3 py-1.5 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
