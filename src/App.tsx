/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { Property, SearchFilters, SavedItem, Currency, AreaUnit, PropertyType } from './types';
import { INITIAL_PROPERTIES } from './data/mockProperties';
import { formatPrice } from './utils/formatters';

// Components
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { FilterBar } from './components/FilterBar';
import { PropertyCard } from './components/PropertyCard';
import { PropertyMap } from './components/PropertyMap';
import { PropertyDetailModal } from './components/PropertyDetailModal';
import { AdvancedFilterModal } from './components/AdvancedFilterModal';
import { SavedPropertiesDrawer } from './components/SavedPropertiesDrawer';
import { CompareModal } from './components/CompareModal';
import { ScheduleTourModal } from './components/ScheduleTourModal';
import { Sparkles, Building2, SearchX, SlidersHorizontal, Map, Columns2, LayoutGrid } from 'lucide-react';

const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  propertyType: 'All',
  minPrice: 0,
  maxPrice: 100000000,
  beds: 0,
  baths: 0,
  minSqft: 0,
  maxSqft: 100000,
  yearBuiltMin: 1800,
  status: 'All',
  selectedAmenities: [],
  architecturalStyle: 'All',
  sortBy: 'recommended',
};

export default function App() {
  const [properties] = useState<Property[]>(INITIAL_PROPERTIES);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState<'split' | 'grid' | 'map'>('split');
  
  // Selection and hover states
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const [touringProperty, setTouringProperty] = useState<Property | null>(null);

  // Currency & unit preferences
  const [currency, setCurrency] = useState<Currency>('USD');
  const [areaUnit, setAreaUnit] = useState<AreaUnit>('sqft');
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  // Modals & Drawers
  const [isAdvancedFilterOpen, setIsAdvancedFilterOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [isScheduleTourOpen, setIsScheduleTourOpen] = useState(false);

  // Saved items state with local persistence
  const [savedItems, setSavedItems] = useState<SavedItem[]>(() => {
    try {
      const saved = localStorage.getItem('luxehaven_saved');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return [
      {
        propertyId: 'prop-1',
        notes: 'Client strongly interested in the Bel Air promontory view.',
        clientRating: 5,
        savedAt: new Date().toISOString(),
        category: 'Must See',
      },
      {
        propertyId: 'prop-2',
        notes: 'Malibu sandfront location is ideal for weekend retreat.',
        clientRating: 4,
        savedAt: new Date().toISOString(),
        category: 'Must See',
      },
    ];
  });

  // Compared properties list
  const [comparedPropertyIds, setComparedPropertyIds] = useState<string[]>([]);

  // Sync saved items to local storage
  useEffect(() => {
    try {
      localStorage.setItem('luxehaven_saved', JSON.stringify(savedItems));
    } catch (e) {}
  }, [savedItems]);

  // Handle Save / Bookmark
  const handleToggleSave = (propertyId: string) => {
    setSavedItems((prev) => {
      const exists = prev.some((item) => item.propertyId === propertyId);
      if (exists) {
        return prev.filter((item) => item.propertyId !== propertyId);
      } else {
        const newItem: SavedItem = {
          propertyId,
          notes: '',
          clientRating: 4,
          savedAt: new Date().toISOString(),
          category: 'Must See',
        };
        return [...prev, newItem];
      }
    });
  };

  const handleUpdateNotes = (propertyId: string, notes: string) => {
    setSavedItems((prev) =>
      prev.map((item) => (item.propertyId === propertyId ? { ...item, notes } : item))
    );
  };

  const handleUpdateRating = (propertyId: string, clientRating: 1 | 2 | 3 | 4 | 5) => {
    setSavedItems((prev) =>
      prev.map((item) => (item.propertyId === propertyId ? { ...item, clientRating } : item))
    );
  };

  const handleUpdateCategory = (propertyId: string, category: SavedItem['category']) => {
    setSavedItems((prev) =>
      prev.map((item) => (item.propertyId === propertyId ? { ...item, category } : item))
    );
  };

  // Handle Compare
  const handleToggleCompare = (property: Property) => {
    setComparedPropertyIds((prev) => {
      if (prev.includes(property.id)) {
        return prev.filter((id) => id !== property.id);
      } else {
        if (prev.length >= 4) {
          alert('You can compare up to 4 properties simultaneously.');
          return prev;
        }
        return [...prev, property.id];
      }
    });
  };

  // Schedule Tour Action
  const handleOpenScheduleTourForProperty = (property: Property) => {
    setTouringProperty(property);
    setIsScheduleTourOpen(true);
  };

  // Quick Discovery Filter Handlers
  const handleSelectQuickLocation = (location: string) => {
    if (location === 'All Locations') {
      setFilters({ ...filters, query: '' });
    } else {
      setFilters({ ...filters, query: location });
    }
  };

  const handleSelectQuickType = (type: PropertyType) => {
    setFilters({ ...filters, propertyType: type });
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  // Filtered & Sorted Properties computation
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // Query filter
      if (filters.query.trim()) {
        const q = filters.query.toLowerCase().trim();
        const matchesTitle = prop.title.toLowerCase().includes(q);
        const matchesCity = prop.city.toLowerCase().includes(q);
        const matchesState = prop.state.toLowerCase().includes(q);
        const matchesZip = prop.zipCode.toLowerCase().includes(q);
        const matchesNeighborhood = prop.neighborhood.toLowerCase().includes(q);
        const matchesAddress = prop.address.toLowerCase().includes(q);
        const matchesStyle = prop.architecturalStyle.toLowerCase().includes(q);
        const matchesDescription = prop.description.toLowerCase().includes(q);

        if (
          !matchesTitle &&
          !matchesCity &&
          !matchesState &&
          !matchesZip &&
          !matchesNeighborhood &&
          !matchesAddress &&
          !matchesStyle &&
          !matchesDescription
        ) {
          return false;
        }
      }

      // Property Type filter
      if (filters.propertyType !== 'All' && prop.propertyType !== filters.propertyType) {
        return false;
      }

      // Price filter
      if (prop.price < filters.minPrice || prop.price > filters.maxPrice) {
        return false;
      }

      // Beds filter
      if (filters.beds > 0 && prop.beds < filters.beds) {
        return false;
      }

      // Baths filter
      if (filters.baths > 0 && prop.baths < filters.baths) {
        return false;
      }

      // Sqft filter
      if (filters.minSqft > 0 && prop.sqft < filters.minSqft) {
        return false;
      }

      // Status filter
      if (filters.status !== 'All' && prop.status !== filters.status) {
        return false;
      }

      // Amenities filter (must contain all selected amenities)
      if (filters.selectedAmenities.length > 0) {
        const hasAllAmenities = filters.selectedAmenities.every((amenity) =>
          prop.amenities.some((a) => a.toLowerCase().includes(amenity.toLowerCase()))
        );
        if (!hasAllAmenities) return false;
      }

      return true;
    }).sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'sqft-desc':
          return b.sqft - a.sqft;
        case 'newest':
          return new Date(b.dateListed).getTime() - new Date(a.dateListed).getTime();
        case 'price-sqft':
          return a.pricePerSqft - b.pricePerSqft;
        case 'recommended':
        default:
          return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      }
    });
  }, [properties, filters]);

  // Compared Properties Data
  const comparedProperties = useMemo(() => {
    return comparedPropertyIds
      .map((id) => properties.find((p) => p.id === id))
      .filter(Boolean) as Property[];
  }, [comparedPropertyIds, properties]);

  // Calculate Total Portfolio Value
  const totalPortfolioValue = useMemo(() => {
    return properties.reduce((sum, p) => sum + p.price, 0);
  }, [properties]);

  const totalPortfolioValueFormatted = formatPrice(totalPortfolioValue, currency, true);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col selection:bg-[#c5a059]/30 selection:text-[#d4b572]">
      {/* Top Navbar */}
      <Navbar
        savedCount={savedItems.length}
        comparedCount={comparedPropertyIds.length}
        currency={currency}
        areaUnit={areaUnit}
        isPresentationMode={isPresentationMode}
        onCurrencyChange={setCurrency}
        onAreaUnitChange={setAreaUnit}
        onTogglePresentationMode={() => setIsPresentationMode(!isPresentationMode)}
        onOpenSavedDrawer={() => setIsSavedDrawerOpen(true)}
        onOpenCompareModal={() => setIsCompareModalOpen(true)}
        onOpenScheduleTour={() => {
          setTouringProperty(properties[0]);
          setIsScheduleTourOpen(true);
        }}
      />

      {/* Hero Showcase Section */}
      <HeroSearch
        totalListingsCount={properties.length}
        totalPortfolioValueFormatted={totalPortfolioValueFormatted}
        onSelectQuickLocation={handleSelectQuickLocation}
        onSelectQuickType={handleSelectQuickType}
        isPresentationMode={isPresentationMode}
      />

      {/* Sticky Filter & View Mode Bar */}
      <FilterBar
        filters={filters}
        totalResults={filteredProperties.length}
        viewMode={viewMode}
        onFilterChange={setFilters}
        onOpenAdvancedModal={() => setIsAdvancedFilterOpen(true)}
        onViewModeChange={setViewMode}
        onResetFilters={handleResetFilters}
      />

      {/* Main Showcase Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6">
        {/* Results Header Status */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-neutral-300">
              Showing <strong className="text-[#c5a059] font-bold">{filteredProperties.length}</strong> of{' '}
              {properties.length} Exclusive Properties
            </span>
            {filters.query && (
              <span className="text-xs text-neutral-400">
                for <span className="text-white italic font-medium">"{filters.query}"</span>
              </span>
            )}
          </div>

          {/* Quick View Mode Switcher on Mobile/Tablet */}
          <div className="lg:hidden flex items-center bg-[#141414] border border-[#262626] rounded-xl p-0.5">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'map'
                  ? 'bg-[#c5a059] text-[#0a0a0a] font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>Map</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Split Screen (Listings on Left, Sticky Interactive Map on Right) */}
        {viewMode === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Property Cards Grid (5 or 6 cols on lg) */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-4">
              {filteredProperties.length === 0 ? (
                <div className="bg-[#0e0e0e] border border-[#222222] rounded-3xl p-12 text-center space-y-4 shadow-xl">
                  <div className="w-14 h-14 rounded-2xl bg-[#181818] border border-[#282828] text-neutral-500 flex items-center justify-center mx-auto">
                    <SearchX className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold font-serif text-neutral-200">No properties match your filters</h3>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                    Try broadening your price range, clearing specific amenity requirements, or resetting your search.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl transition shadow-md"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filteredProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      isSelected={selectedProperty?.id === property.id}
                      isHovered={hoveredPropertyId === property.id}
                      isSaved={savedItems.some((s) => s.propertyId === property.id)}
                      isCompared={comparedPropertyIds.includes(property.id)}
                      currency={currency}
                      areaUnit={areaUnit}
                      onSelect={(p) => setSelectedProperty(p)}
                      onHover={(id) => setHoveredPropertyId(id)}
                      onToggleSave={handleToggleSave}
                      onToggleCompare={handleToggleCompare}
                      onScheduleTour={handleOpenScheduleTourForProperty}
                      isPresentationMode={isPresentationMode}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Right Column: Sticky Interactive Map (6 or 5 cols on lg) */}
            <div className="lg:col-span-6 xl:col-span-5 lg:sticky lg:top-36 h-[550px] lg:h-[calc(100vh-170px)]">
              <PropertyMap
                properties={filteredProperties}
                selectedProperty={selectedProperty}
                hoveredPropertyId={hoveredPropertyId}
                onSelectProperty={(p) => setSelectedProperty(p)}
                onHoverProperty={(id) => setHoveredPropertyId(id)}
                currency={currency}
                isPresentationMode={isPresentationMode}
              />
            </div>
          </div>
        )}

        {/* View Mode 2: Grid Only View (Full Width 3-4 columns) */}
        {viewMode === 'grid' && (
          <div>
            {filteredProperties.length === 0 ? (
              <div className="bg-[#0e0e0e] border border-[#222222] rounded-3xl p-16 text-center space-y-4 shadow-xl">
                <SearchX className="w-10 h-10 text-neutral-500 mx-auto" />
                <h3 className="text-xl font-bold font-serif text-neutral-200">No properties found</h3>
                <p className="text-xs text-neutral-400">
                  Try adjusting your search criteria or resetting filters.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-xs rounded-xl transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSelected={selectedProperty?.id === property.id}
                    isHovered={hoveredPropertyId === property.id}
                    isSaved={savedItems.some((s) => s.propertyId === property.id)}
                    isCompared={comparedPropertyIds.includes(property.id)}
                    currency={currency}
                    areaUnit={areaUnit}
                    onSelect={(p) => setSelectedProperty(p)}
                    onHover={(id) => setHoveredPropertyId(id)}
                    onToggleSave={handleToggleSave}
                    onToggleCompare={handleToggleCompare}
                    onScheduleTour={handleOpenScheduleTourForProperty}
                    isPresentationMode={isPresentationMode}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* View Mode 3: Map Only View (Full Screen Map with floating cards) */}
        {viewMode === 'map' && (
          <div className="h-[calc(100vh-190px)] w-full min-h-[500px]">
            <PropertyMap
              properties={filteredProperties}
              selectedProperty={selectedProperty}
              hoveredPropertyId={hoveredPropertyId}
              onSelectProperty={(p) => setSelectedProperty(p)}
              onHoverProperty={(id) => setHoveredPropertyId(id)}
              currency={currency}
              isPresentationMode={isPresentationMode}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1e1e1e] bg-[#070707] py-8 px-4 sm:px-6 mt-12 text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Building2 className="w-5 h-5 text-[#c5a059]" />
            <div>
              <span className="font-serif font-bold text-neutral-200">LuxeHaven Real Estate</span>
              <span className="text-neutral-500 ml-2">© 2026 Exclusive Brokerage Network</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <span>Verified MLS Data</span>
            <span>Equal Housing Opportunity</span>
            <span>Private Client Presentation Portal</span>
          </div>
        </div>
      </footer>

      {/* Property Detail Presentation Modal */}
      <PropertyDetailModal
        property={selectedProperty}
        isOpen={Boolean(selectedProperty)}
        onClose={() => setSelectedProperty(null)}
        currency={currency}
        areaUnit={areaUnit}
        isSaved={selectedProperty ? savedItems.some((s) => s.propertyId === selectedProperty.id) : false}
        onToggleSave={handleToggleSave}
        onScheduleTour={handleOpenScheduleTourForProperty}
        isPresentationMode={isPresentationMode}
      />

      {/* Advanced Filter Modal */}
      <AdvancedFilterModal
        isOpen={isAdvancedFilterOpen}
        filters={filters}
        totalMatches={filteredProperties.length}
        onClose={() => setIsAdvancedFilterOpen(false)}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
      />

      {/* Saved Shortlist Drawer */}
      <SavedPropertiesDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedItems={savedItems}
        allProperties={properties}
        currency={currency}
        onSelectProperty={(p) => setSelectedProperty(p)}
        onRemoveSaved={handleToggleSave}
        onUpdateNotes={handleUpdateNotes}
        onUpdateRating={handleUpdateRating}
        onUpdateCategory={handleUpdateCategory}
      />

      {/* Compare Modal */}
      <CompareModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        comparedProperties={comparedProperties}
        currency={currency}
        areaUnit={areaUnit}
        onRemoveFromCompare={(id) =>
          setComparedPropertyIds((prev) => prev.filter((pId) => pId !== id))
        }
        onSelectProperty={(p) => setSelectedProperty(p)}
        onClearAll={() => setComparedPropertyIds([])}
      />

      {/* Schedule Tour Modal */}
      <ScheduleTourModal
        property={touringProperty}
        isOpen={isScheduleTourOpen}
        onClose={() => setIsScheduleTourOpen(false)}
        currency={currency}
      />
    </div>
  );
}
