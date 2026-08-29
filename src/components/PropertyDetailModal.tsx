import React, { useState } from 'react';
import { Property, Currency, AreaUnit } from '../types';
import { formatPrice, formatArea, calculateMonthlyMortgage } from '../utils/formatters';
import { 
  X, 
  Heart, 
  Share2, 
  Printer, 
  Bed, 
  Bath, 
  Maximize2, 
  Calendar, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  Sparkles, 
  Compass, 
  Eye, 
  ChevronRight, 
  ChevronLeft, 
  DollarSign, 
  Calculator, 
  CheckCircle2,
  Building,
  School,
  Utensils,
  Car,
  Check
} from 'lucide-react';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  areaUnit: AreaUnit;
  isSaved?: boolean;
  onToggleSave: (id: string) => void;
  onScheduleTour: (property: Property) => void;
  isPresentationMode?: boolean;
}

export const PropertyDetailModal: React.FC<PropertyDetailModalProps> = ({
  property,
  isOpen,
  onClose,
  currency,
  areaUnit,
  isSaved = false,
  onToggleSave,
  onScheduleTour,
  isPresentationMode = false,
}) => {
  if (!isOpen || !property) return null;

  const [activeTab, setActiveTab] = useState<'gallery' | 'virtual360' | 'floorplans' | 'calculator'>('gallery');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [selectedVirtualRoomIndex, setSelectedVirtualRoomIndex] = useState(0);
  const [selectedFloorPlanIndex, setSelectedFloorPlanIndex] = useState(0);

  // Mortgage Calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.25);
  const [loanTerm, setLoanTerm] = useState(30);

  const mortgage = calculateMonthlyMortgage(
    property.price,
    downPaymentPercent,
    interestRate,
    loanTerm,
    property.annualTaxes,
    property.monthlyHoa
  );

  const handlePrintBrochure = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: property.tagline,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Listing link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0e0e0e] border border-[#262626] rounded-3xl w-full max-w-6xl my-auto shadow-2xl flex flex-col overflow-hidden max-h-[94vh]">
        {/* Sticky Header Bar */}
        <div className="p-4 sm:p-5 border-b border-[#222222] flex items-center justify-between bg-[#0e0e0e]/98 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex p-2 bg-[#c5a059]/15 rounded-xl border border-[#c5a059]/30 text-[#c5a059]">
              <Building className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#c5a059]/15 text-[#c5a059] text-[10px] font-bold uppercase tracking-wider border border-[#c5a059]/30">
                  {property.status}
                </span>
                <span className="text-xs text-neutral-400 font-medium truncate hidden md:inline">
                  MLS #{property.id.toUpperCase()}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-bold font-serif text-white truncate tracking-tight">
                {property.title}
              </h2>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleSave(property.id)}
              title={isSaved ? 'Remove from favorites' : 'Save listing'}
              className={`p-2.5 rounded-xl border transition ${
                isSaved
                  ? 'bg-rose-500 border-rose-400 text-white'
                  : 'bg-[#161616] border-[#2c2c2c] text-neutral-300 hover:text-rose-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>

            <button
              onClick={handleShare}
              title="Share listing"
              className="p-2.5 rounded-xl bg-[#161616] border border-[#2c2c2c] text-neutral-300 hover:text-white transition"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={handlePrintBrochure}
              title="Print client presentation brochure"
              className="p-2.5 rounded-xl bg-[#161616] border border-[#2c2c2c] text-neutral-300 hover:text-white transition hidden sm:flex items-center gap-1.5 text-xs font-semibold"
            >
              <Printer className="w-4 h-4 text-[#c5a059]" />
              <span>Brochure</span>
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-[#161616] hover:bg-[#222222] text-neutral-400 hover:text-white transition border border-[#2c2c2c]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs (Gallery, 360 Walkthrough, Floor Plans, Mortgage) */}
        <div className="flex items-center gap-1 px-6 border-b border-[#222222] bg-[#0a0a0a] overflow-x-auto">
          <button
            onClick={() => setActiveTab('gallery')}
            className={`py-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'gallery'
                ? 'border-[#c5a059] text-[#c5a059]'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>High-Res Gallery ({property.images.length})</span>
          </button>

          {property.virtualRooms && property.virtualRooms.length > 0 && (
            <button
              onClick={() => setActiveTab('virtual360')}
              className={`py-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'virtual360'
                  ? 'border-[#c5a059] text-[#c5a059]'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>360° Virtual Walkthrough</span>
            </button>
          )}

          {property.floorPlans && property.floorPlans.length > 0 && (
            <button
              onClick={() => setActiveTab('floorplans')}
              className={`py-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'floorplans'
                  ? 'border-[#c5a059] text-[#c5a059]'
                  : 'border-transparent text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Building className="w-3.5 h-3.5" />
              <span>Interactive Floor Plans</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('calculator')}
            className={`py-3 px-4 text-xs font-bold transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'calculator'
                ? 'border-[#c5a059] text-[#c5a059]'
                : 'border-transparent text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Payment & Mortgage Calculator</span>
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto space-y-8 flex-1 custom-scroll bg-[#0e0e0e]">
          {/* Tab 1: High Res Gallery Hero */}
          {activeTab === 'gallery' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                {/* Main Large Photo */}
                <div
                  onClick={() => setSelectedPhotoIndex(0)}
                  className="md:col-span-2 md:row-span-2 relative rounded-2xl overflow-hidden aspect-[4/3] md:aspect-auto cursor-pointer group bg-[#0a0a0a] border border-[#222222]"
                >
                  <img
                    src={property.images[0]?.url}
                    alt={property.images[0]?.caption}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-xs text-neutral-200 font-medium">{property.images[0]?.caption}</p>
                  </div>
                </div>

                {/* Thumbnail Grid */}
                {property.images.slice(1, 5).map((img, idx) => (
                  <div
                    key={idx + 1}
                    onClick={() => setSelectedPhotoIndex(idx + 1)}
                    className="relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer group bg-[#0a0a0a] border border-[#222222]"
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                      <p className="text-[11px] text-neutral-200 truncate">{img.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: 360° Virtual Walkthrough Experience */}
          {activeTab === 'virtual360' && property.virtualRooms && (
            <div className="bg-[#121212] border border-[#222222] rounded-3xl p-4 sm:p-6 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#c5a059]" />
                    <span>Interactive 360° Walkthrough Simulator</span>
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Switch rooms and explore spaces in full panoramic resolution
                  </p>
                </div>

                {/* Room selector pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                  {property.virtualRooms.map((room, idx) => (
                    <button
                      key={room.id}
                      onClick={() => setSelectedVirtualRoomIndex(idx)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition ${
                        selectedVirtualRoomIndex === idx
                          ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                          : 'bg-[#181818] text-neutral-300 hover:bg-[#222222]'
                      }`}
                    >
                      {room.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Panorama Simulation Viewer */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#262626] bg-[#0a0a0a] group">
                <img
                  src={property.virtualRooms[selectedVirtualRoomIndex]?.image}
                  alt={property.virtualRooms[selectedVirtualRoomIndex]?.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-black/30 pointer-events-none" />

                {/* Floating Room Info Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#121212]/95 backdrop-blur-md p-4 rounded-2xl border border-[#2c2c2c] flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#c5a059]">
                      {property.virtualRooms[selectedVirtualRoomIndex]?.name}
                    </h4>
                    <p className="text-xs text-neutral-300 mt-0.5">
                      {property.virtualRooms[selectedVirtualRoomIndex]?.description}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-[#c5a059]/15 border border-[#c5a059]/40 text-[#c5a059] text-xs font-semibold shrink-0">
                    Room {selectedVirtualRoomIndex + 1} of {property.virtualRooms.length}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Interactive Floor Plans */}
          {activeTab === 'floorplans' && property.floorPlans && (
            <div className="bg-[#121212] border border-[#222222] rounded-3xl p-4 sm:p-6 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-bold font-serif text-white">Architectural Floor Plans</h3>
                  <p className="text-xs text-neutral-400">Detailed layout measurements and spatial breakdown</p>
                </div>
                <div className="flex items-center gap-2">
                  {property.floorPlans.map((plan, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedFloorPlanIndex(idx)}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl transition ${
                        selectedFloorPlanIndex === idx
                          ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                          : 'bg-[#181818] text-neutral-300 hover:bg-[#222222]'
                      }`}
                    >
                      {plan.level} ({plan.sqft.toLocaleString()} sqft)
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-2xl overflow-hidden border border-[#262626] bg-[#0a0a0a] p-4">
                  <img
                    src={property.floorPlans[selectedFloorPlanIndex]?.image}
                    alt={property.floorPlans[selectedFloorPlanIndex]?.name}
                    className="w-full h-80 object-cover rounded-xl"
                  />
                </div>
                <div className="bg-[#181818] rounded-2xl p-4 border border-[#262626] flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#c5a059] mb-1">
                      {property.floorPlans[selectedFloorPlanIndex]?.name}
                    </h4>
                    <p className="text-xs text-neutral-400 mb-4">
                      Total Area: {formatArea(property.floorPlans[selectedFloorPlanIndex]?.sqft || 0, areaUnit)}
                    </p>

                    <div className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                      Included Rooms & Wings:
                    </div>
                    <ul className="space-y-1.5">
                      {property.floorPlans[selectedFloorPlanIndex]?.rooms.map((room, idx) => (
                        <li key={idx} className="text-xs text-neutral-200 flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#c5a059]" />
                          <span>{room}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Mortgage & Payment Calculator */}
          {activeTab === 'calculator' && (
            <div className="bg-[#121212] border border-[#222222] rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold font-serif text-white flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-[#c5a059]" />
                    <span>Monthly Investment & Payment Estimator</span>
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Estimate your monthly principal, interest, taxes, and HOA obligations
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-400 block">Estimated Monthly</span>
                  <span className="text-2xl font-bold font-serif text-[#c5a059]">
                    ${mortgage.totalMonthly.toLocaleString()}/mo
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sliders */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">Down Payment ({downPaymentPercent}%)</span>
                      <span className="text-[#c5a059]">${mortgage.downPayment.toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      step="5"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full accent-[#c5a059] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">Interest Rate ({interestRate}%)</span>
                      <span className="text-[#c5a059]">{interestRate}% APR</span>
                    </div>
                    <input
                      type="range"
                      min="3.5"
                      max="10.0"
                      step="0.25"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#c5a059] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-neutral-300">Loan Term</span>
                      <span className="text-[#c5a059]">{loanTerm} Years</span>
                    </div>
                    <div className="flex gap-3">
                      {[15, 30].map((term) => (
                        <button
                          key={term}
                          onClick={() => setLoanTerm(term)}
                          className={`flex-1 py-2 text-xs font-semibold rounded-xl border transition ${
                            loanTerm === term
                              ? 'bg-[#c5a059] text-[#0a0a0a] font-bold border-[#c5a059]'
                              : 'bg-[#181818] text-neutral-300 border-[#2c2c2c]'
                          }`}
                        >
                          {term} Years Fixed
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Breakdown Summary */}
                <div className="bg-[#181818] border border-[#262626] rounded-2xl p-4 space-y-3 text-xs">
                  <h4 className="font-bold text-neutral-200 uppercase tracking-wider text-[11px]">
                    Monthly Breakdown
                  </h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-neutral-300">
                      <span>Principal & Interest</span>
                      <span className="font-semibold text-white">
                        ${mortgage.monthlyPrincipalInterest.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Property Taxes (Est.)</span>
                      <span className="font-semibold text-white">
                        ${mortgage.monthlyTaxes.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Homeowners Insurance</span>
                      <span className="font-semibold text-white">
                        ${mortgage.monthlyInsurance.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Monthly HOA Fees</span>
                      <span className="font-semibold text-white">
                        ${mortgage.monthlyHoa.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#2c2c2c] flex justify-between font-bold text-sm text-[#c5a059]">
                    <span>Total Monthly</span>
                    <span>${mortgage.totalMonthly.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Pricing & Key Specs Header */}
          <div className="flex items-baseline justify-between flex-wrap gap-4 pb-6 border-b border-[#222222]">
            <div>
              <div className="text-3xl sm:text-4xl font-bold font-serif text-neutral-100 tracking-tight">
                {formatPrice(property.price, currency)}
              </div>
              <p className="text-sm text-neutral-400 flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-[#c5a059] shrink-0" />
                <span>
                  {property.address}, {property.city}, {property.state} {property.zipCode} ({property.neighborhood})
                </span>
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onScheduleTour(property)}
                className="px-6 py-3 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-sm rounded-2xl shadow-xl shadow-[#c5a059]/15 transition"
              >
                Schedule Private Showing
              </button>
            </div>
          </div>

          {/* Specs Highlights Bar (Bed, Bath, Sqft, Lot, Year Built) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Bedrooms
              </span>
              <span className="text-xl font-bold text-neutral-100">{property.beds}</span>
            </div>
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Bathrooms
              </span>
              <span className="text-xl font-bold text-neutral-100">{property.baths}</span>
            </div>
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Living Area
              </span>
              <span className="text-xl font-bold text-neutral-100">
                {formatArea(property.sqft, areaUnit)}
              </span>
            </div>
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Lot Size
              </span>
              <span className="text-xl font-bold text-neutral-100">{property.lotSizeAcres} Acres</span>
            </div>
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Year Built
              </span>
              <span className="text-xl font-bold text-neutral-100">{property.yearBuilt}</span>
            </div>
            <div className="bg-[#121212] border border-[#222222] p-4 rounded-2xl text-center">
              <span className="text-[11px] text-neutral-400 uppercase tracking-wider block font-semibold">
                Garage Spaces
              </span>
              <span className="text-xl font-bold text-neutral-100">{property.garageSpaces} Cars</span>
            </div>
          </div>

          {/* Description & Key Architectural Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="text-lg font-bold font-serif text-white mb-3">Architectural Narrative</h3>
                <p className="text-neutral-300 leading-relaxed text-sm">{property.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-bold font-serif text-white mb-3">Property Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {property.highlightPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#121212] border border-[#222222] text-xs text-neutral-200"
                    >
                      <Sparkles className="w-4 h-4 text-[#c5a059] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Luxury Amenities Grid */}
              <div>
                <h3 className="text-lg font-bold font-serif text-white mb-3">Luxury Amenities & Inclusions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {property.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-3 rounded-xl bg-[#121212] border border-[#222222] text-xs text-neutral-300"
                    >
                      <Check className="w-4 h-4 text-[#c5a059]" />
                      <span className="truncate">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Neighborhood & Lifestyle Points */}
              <div>
                <h3 className="text-lg font-bold font-serif text-white mb-3">Neighborhood & Location Highlights</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.nearbyPoints.map((point, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-[#121212] border border-[#222222] flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        {point.type === 'school' && <School className="w-4 h-4 text-[#c5a059]" />}
                        {point.type === 'dining' && <Utensils className="w-4 h-4 text-[#c5a059]" />}
                        {point.type === 'lifestyle' && <Compass className="w-4 h-4 text-[#c5a059]" />}
                        {point.type === 'transit' && <Car className="w-4 h-4 text-[#c5a059]" />}
                        <div>
                          <div className="text-xs font-semibold text-neutral-100">{point.name}</div>
                          <div className="text-[11px] text-neutral-400 capitalize">{point.type}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-neutral-200">{point.distance}</span>
                        {point.rating && (
                          <div className="text-[10px] text-[#c5a059] font-bold">{point.rating}/10</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Exclusive Agent Card & Tour Booking */}
            <div className="space-y-6">
              {/* Agent Card */}
              <div className="bg-[#121212] border border-[#222222] rounded-3xl p-6 space-y-4 shadow-2xl">
                <div className="flex items-center gap-3.5">
                  <img
                    src={property.agent.avatar}
                    alt={property.agent.name}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-[#c5a059]/70 shadow-lg"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-white">{property.agent.name}</h4>
                      <ShieldCheck className="w-4 h-4 text-[#c5a059]" />
                    </div>
                    <p className="text-xs text-neutral-400">{property.agent.title}</p>
                    <p className="text-[11px] text-neutral-500 font-medium">{property.agent.licenseNumber}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#222222] space-y-2 text-xs">
                  <a
                    href={`tel:${property.agent.phone}`}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#181818] hover:bg-[#222222] text-neutral-200 transition border border-[#282828]"
                  >
                    <Phone className="w-4 h-4 text-[#c5a059]" />
                    <span className="font-semibold">{property.agent.phone}</span>
                  </a>
                  <a
                    href={`mailto:${property.agent.email}?subject=Inquiry on ${property.title}`}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#181818] hover:bg-[#222222] text-neutral-200 transition border border-[#282828]"
                  >
                    <Mail className="w-4 h-4 text-[#c5a059]" />
                    <span className="truncate">{property.agent.email}</span>
                  </a>
                </div>

                <button
                  onClick={() => onScheduleTour(property)}
                  className="w-full py-3 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl shadow-lg shadow-[#c5a059]/15 transition"
                >
                  Request Private Showing
                </button>
              </div>

              {/* Property Financials Summary */}
              <div className="bg-[#121212] border border-[#222222] rounded-3xl p-6 space-y-3 text-xs">
                <h4 className="font-bold text-white uppercase tracking-wider text-xs">
                  Financials & Expenses
                </h4>
                <div className="space-y-2 text-neutral-300">
                  <div className="flex justify-between">
                    <span>Annual Property Taxes</span>
                    <span className="font-bold text-white">
                      ${property.annualTaxes.toLocaleString()}/yr
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly HOA / Association</span>
                    <span className="font-bold text-white">
                      {property.monthlyHoa > 0 ? `$${property.monthlyHoa.toLocaleString()}/mo` : 'None / $0'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Price Per Sq Ft</span>
                    <span className="font-bold text-white">
                      ${property.pricePerSqft.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Lightbox Modal when clicking any photo */}
      {selectedPhotoIndex !== null && (
        <div className="fixed inset-0 z-[1200] bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-[#181818] text-white hover:bg-[#282828] transition border border-[#333333]"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={() =>
              setSelectedPhotoIndex((prev) =>
                prev !== null ? (prev - 1 + property.images.length) % property.images.length : 0
              )
            }
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#181818] text-white hover:bg-[#282828] transition border border-[#333333]"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[85vh] flex flex-col items-center">
            <img
              src={property.images[selectedPhotoIndex]?.url}
              alt={property.images[selectedPhotoIndex]?.caption}
              className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-[#333333]"
            />
            <p className="text-sm text-neutral-300 font-medium mt-3 text-center">
              {property.images[selectedPhotoIndex]?.caption} ({selectedPhotoIndex + 1} / {property.images.length})
            </p>
          </div>

          <button
            onClick={() =>
              setSelectedPhotoIndex((prev) =>
                prev !== null ? (prev + 1) % property.images.length : 0
              )
            }
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-[#181818] text-white hover:bg-[#282828] transition border border-[#333333]"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
