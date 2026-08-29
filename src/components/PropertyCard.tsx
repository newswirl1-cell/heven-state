import React, { useState } from 'react';
import { Property, Currency, AreaUnit } from '../types';
import { formatPrice, formatArea } from '../utils/formatters';
import { 
  Bed, 
  Bath, 
  Maximize2, 
  Heart, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Eye, 
  Layers, 
  Share2 
} from 'lucide-react';

interface PropertyCardProps {
  property: Property;
  isSelected?: boolean;
  isHovered?: boolean;
  isSaved?: boolean;
  isCompared?: boolean;
  currency: Currency;
  areaUnit: AreaUnit;
  onSelect: (property: Property) => void;
  onHover: (id: string | null) => void;
  onToggleSave: (propertyId: string) => void;
  onToggleCompare: (property: Property) => void;
  onScheduleTour: (property: Property) => void;
  isPresentationMode?: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isSelected = false,
  isHovered = false,
  isSaved = false,
  isCompared = false,
  currency,
  areaUnit,
  onSelect,
  onHover,
  onToggleSave,
  onToggleCompare,
  onScheduleTour,
  isPresentationMode = false,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const currentImage = property.images[currentImageIndex] || property.images[0];

  return (
    <div
      id={`property-card-${property.id}`}
      onMouseEnter={() => onHover(property.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onSelect(property)}
      className={`group relative bg-[#121212] rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden flex flex-col ${
        isSelected
          ? 'border-[#c5a059] ring-2 ring-[#c5a059]/40 shadow-2xl shadow-[#c5a059]/10'
          : isHovered
          ? 'border-[#c5a059]/70 -translate-y-1 shadow-2xl shadow-black/80'
          : 'border-[#222222] hover:border-[#383838] shadow-xl'
      }`}
    >
      {/* Image Gallery Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0a0a]">
        <img
          src={currentImage.url}
          alt={currentImage.caption || property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-black/40 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Status Badge */}
            <span className={`px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide uppercase shadow-lg backdrop-blur-md ${
              property.status === 'Price Improved'
                ? 'bg-emerald-600/90 text-white'
                : property.status === 'New Listing'
                ? 'bg-[#c5a059] text-[#0a0a0a]'
                : property.status === 'Exclusive Off-Market'
                ? 'bg-purple-600/90 text-white'
                : 'bg-[#121212]/90 text-neutral-200 border border-[#2c2c2c]'
            }`}>
              {property.status}
            </span>

            {property.isFeatured && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#c5a059]/20 border border-[#c5a059]/40 text-[#c5a059] backdrop-blur-md">
                <Sparkles className="w-3 h-3 text-[#c5a059]" />
                Featured
              </span>
            )}
          </div>

          {/* Action buttons (Favorite & Compare) */}
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              title={isSaved ? 'Remove from saved' : 'Save listing'}
              className={`p-2 rounded-xl backdrop-blur-md transition shadow-lg ${
                isSaved
                  ? 'bg-rose-500 text-white'
                  : 'bg-[#0a0a0a]/80 text-neutral-300 hover:text-rose-400 hover:bg-[#181818]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Image Slider Controls (Show on Hover) */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 hover:bg-black/95 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm shadow-md"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/70 hover:bg-black/95 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm shadow-md"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        {/* Bottom Image Info: Photo Counter & 360 Tour Tag */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-sm text-[11px] font-medium text-neutral-300">
              {currentImageIndex + 1} / {property.images.length}
            </span>
            {property.virtualRooms && property.virtualRooms.length > 0 && (
              <span className="px-2 py-0.5 rounded-md bg-[#c5a059] text-[#0a0a0a] text-[10px] font-bold tracking-wider uppercase">
                360° Tour
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-neutral-300 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-sm truncate max-w-[150px]">
            {property.propertyType}
          </span>
        </div>
      </div>

      {/* Property Information Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Price Drop */}
          <div className="flex items-baseline justify-between mb-1.5">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-neutral-100 tracking-tight">
                {formatPrice(property.price, currency)}
              </span>
              {property.originalPrice && property.originalPrice > property.price && (
                <span className="text-xs text-neutral-500 line-through">
                  {formatPrice(property.originalPrice, currency)}
                </span>
              )}
            </div>
            <span className="text-xs text-neutral-400 font-medium">
              ${property.pricePerSqft.toLocaleString()}/sqft
            </span>
          </div>

          {/* Title and Tagline */}
          <h3 className="text-base font-semibold text-neutral-100 group-hover:text-[#c5a059] transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs text-neutral-400 flex items-center gap-1 mt-1 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#c5a059] shrink-0" />
            <span>{property.address}, {property.city}, {property.state} {property.zipCode}</span>
          </p>

          {/* Specs Row (Beds, Baths, Sqft, Lot) */}
          <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-[#222222] text-xs">
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Bed className="w-4 h-4 text-neutral-500" />
              <span>
                <strong className="text-neutral-100 font-semibold">{property.beds}</strong> Beds
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Bath className="w-4 h-4 text-neutral-500" />
              <span>
                <strong className="text-neutral-100 font-semibold">{property.baths}</strong> Baths
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-neutral-300">
              <Maximize2 className="w-4 h-4 text-neutral-500" />
              <span>
                <strong className="text-neutral-100 font-semibold">{formatArea(property.sqft, areaUnit)}</strong>
              </span>
            </div>
          </div>

          {/* Top Amenities Preview Chips */}
          <div className="flex items-center gap-1.5 flex-wrap mb-3">
            {property.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded-md bg-[#181818] text-neutral-300 text-[11px] font-medium border border-[#262626]"
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-[11px] text-neutral-400 font-medium">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions: Compare & Agent / Schedule Tour */}
        <div className="pt-2.5 border-t border-[#222222] flex items-center justify-between gap-2 mt-auto">
          {/* Compare Checkbox */}
          <label
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-neutral-200 cursor-pointer select-none"
          >
            <input
              type="checkbox"
              checked={isCompared}
              onChange={() => onToggleCompare(property)}
              className="w-3.5 h-3.5 rounded bg-[#181818] border-[#333333] text-[#c5a059] focus:ring-[#c5a059] focus:ring-offset-[#0a0a0a] cursor-pointer"
            />
            <span>Compare</span>
          </label>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onScheduleTour(property);
              }}
              className="px-3 py-1.5 bg-[#181818] hover:bg-[#222222] text-neutral-200 text-xs font-semibold rounded-xl transition border border-[#2a2a2a]"
            >
              Tour
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(property);
              }}
              className="px-3 py-1.5 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] text-xs font-bold rounded-xl transition shadow-md shadow-[#c5a059]/15"
            >
              Explore
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
