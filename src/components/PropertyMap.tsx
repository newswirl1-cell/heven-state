import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Property, Currency } from '../types';
import { formatPrice } from '../utils/formatters';
import { Layers, Maximize2, LocateFixed, Eye, Sparkles, Navigation } from 'lucide-react';

interface PropertyMapProps {
  properties: Property[];
  selectedProperty: Property | null;
  hoveredPropertyId: string | null;
  onSelectProperty: (property: Property) => void;
  onHoverProperty: (id: string | null) => void;
  currency: Currency;
  isPresentationMode?: boolean;
}

type MapLayerType = 'dark' | 'light' | 'satellite';

const MAP_LAYERS: Record<MapLayerType, { name: string; url: string; attribution: string }> = {
  dark: {
    name: 'Luxury Dark',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  light: {
    name: 'Minimal Light',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  },
  satellite: {
    name: 'Satellite View',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
  },
};

export const PropertyMap: React.FC<PropertyMapProps> = ({
  properties,
  selectedProperty,
  hoveredPropertyId,
  onSelectProperty,
  onHoverProperty,
  currency,
  isPresentationMode = false,
}) => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);

  const [activeLayer, setActiveLayer] = useState<MapLayerType>('dark');
  const [showLayerMenu, setShowLayerMenu] = useState(false);
  const [previewProperty, setPreviewProperty] = useState<Property | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [36.7783, -119.4179], // USA Overview / West Coast Center
      zoom: 5,
      zoomControl: false,
      attributionControl: false,
    });

    // Custom modern zoom controls
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const initialLayerConfig = MAP_LAYERS[activeLayer];
    const tileLayer = L.tileLayer(initialLayerConfig.url, {
      maxZoom: 19,
      attribution: initialLayerConfig.attribution,
    }).addTo(map);

    tileLayerRef.current = tileLayer;

    const markersGroup = L.layerGroup().addTo(map);
    markersGroupRef.current = markersGroup;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Tile Layer
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const config = MAP_LAYERS[activeLayer];
    tileLayerRef.current.setUrl(config.url);
  }, [activeLayer]);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersGroup = markersGroupRef.current;
    if (!map || !markersGroup) return;

    markersGroup.clearLayers();

    if (properties.length === 0) return;

    const bounds = L.latLngBounds([]);

    properties.forEach((property) => {
      const isSelected = selectedProperty?.id === property.id;
      const isHovered = hoveredPropertyId === property.id;
      const formattedPrice = formatPrice(property.price, currency, true);

      // Create rich custom price pill HTML
      const markerHtml = `
        <div class="custom-map-pin ${isSelected ? 'active' : ''} ${isHovered ? 'hovered' : ''} group relative cursor-pointer">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-2xl transition-all duration-300 ${
            isSelected
              ? 'bg-[#c5a059] text-[#0a0a0a] font-bold ring-4 ring-[#c5a059]/40 shadow-[#c5a059]/50 scale-110'
              : isHovered
              ? 'bg-[#d4b572] text-[#0a0a0a] font-bold ring-2 ring-[#c5a059] shadow-xl scale-105'
              : 'bg-[#121212]/95 text-neutral-100 font-semibold border border-[#333333] hover:border-[#c5a059] hover:bg-[#1c1c1c]'
          }">
            <div class="w-1.5 h-1.5 rounded-full ${isSelected || isHovered ? 'bg-[#0a0a0a] animate-pulse' : 'bg-[#c5a059]'}"></div>
            <span class="text-xs tracking-tight whitespace-nowrap">${formattedPrice}</span>
          </div>
          <div class="w-2 h-2 mx-auto -mt-1 rotate-45 ${
            isSelected
              ? 'bg-[#c5a059]'
              : isHovered
              ? 'bg-[#d4b572]'
              : 'bg-[#121212] border-r border-b border-[#333333]'
          }"></div>
        </div>
      `;

      const customIcon = L.divIcon({
        html: markerHtml,
        className: 'leaflet-div-icon',
        iconSize: [80, 36],
        iconAnchor: [40, 36],
      });

      const marker = L.marker([property.coordinates.lat, property.coordinates.lng], {
        icon: customIcon,
      });

      marker.on('click', () => {
        onSelectProperty(property);
        setPreviewProperty(property);
        map.flyTo([property.coordinates.lat, property.coordinates.lng], 14, {
          duration: 0.8,
        });
      });

      marker.on('mouseover', () => {
        onHoverProperty(property.id);
        setPreviewProperty(property);
      });

      marker.on('mouseout', () => {
        onHoverProperty(null);
      });

      markersGroup.addLayer(marker);
      bounds.extend([property.coordinates.lat, property.coordinates.lng]);
    });

    // Auto-fit bounds if we have properties and no specific selection
    if (properties.length > 0 && !selectedProperty) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    }
  }, [properties, selectedProperty, hoveredPropertyId, currency]);

  // Pan to selected property if chosen outside map
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedProperty) return;
    mapInstanceRef.current.flyTo(
      [selectedProperty.coordinates.lat, selectedProperty.coordinates.lng],
      14,
      { duration: 1.0 }
    );
    setPreviewProperty(selectedProperty);
  }, [selectedProperty]);

  const handleFitAll = () => {
    if (!mapInstanceRef.current || properties.length === 0) return;
    const bounds = L.latLngBounds(
      properties.map((p) => [p.coordinates.lat, p.coordinates.lng])
    );
    mapInstanceRef.current.fitBounds(bounds, { padding: [60, 60], maxZoom: 13 });
    setPreviewProperty(null);
  };

  const handleQuickJump = (lat: number, lng: number, zoom = 12) => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo([lat, lng], zoom, { duration: 1.2 });
  };

  return (
    <div className="relative w-full h-full min-h-[420px] rounded-2xl overflow-hidden border border-[#222222] shadow-2xl bg-[#0a0a0a]">
      {/* Map DOM target */}
      <div ref={mapContainerRef} className="w-full h-full z-0" />

      {/* Floating Header Controls */}
      <div className="absolute top-4 left-4 right-4 z-[400] flex items-center justify-between pointer-events-none gap-2">
        {/* Quick Regional Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 bg-[#121212]/95 backdrop-blur-md border border-[#2a2a2a] rounded-xl shadow-2xl pointer-events-auto max-w-[calc(100%-140px)]">
          <span className="text-[11px] font-semibold text-neutral-400 px-2.5 uppercase tracking-wider hidden sm:inline">
            Jump to:
          </span>
          <button
            onClick={() => handleQuickJump(34.0837, -118.4487, 12)}
            className="px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-200 hover:text-[#c5a059] hover:bg-[#1a1a1a] transition whitespace-nowrap"
          >
            Los Angeles
          </button>
          <button
            onClick={() => handleQuickJump(34.0371, -118.6652, 13)}
            className="px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-200 hover:text-[#c5a059] hover:bg-[#1a1a1a] transition whitespace-nowrap"
          >
            Malibu
          </button>
          <button
            onClick={() => handleQuickJump(40.7176, -74.0068, 13)}
            className="px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-200 hover:text-[#c5a059] hover:bg-[#1a1a1a] transition whitespace-nowrap"
          >
            Tribeca NY
          </button>
          <button
            onClick={() => handleQuickJump(25.7781, -80.1517, 13)}
            className="px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-200 hover:text-[#c5a059] hover:bg-[#1a1a1a] transition whitespace-nowrap"
          >
            Miami Beach
          </button>
          <button
            onClick={() => handleQuickJump(39.1985, -106.8175, 13)}
            className="px-2.5 py-1 text-xs font-medium rounded-lg text-neutral-200 hover:text-[#c5a059] hover:bg-[#1a1a1a] transition whitespace-nowrap"
          >
            Aspen
          </button>
        </div>

        {/* Action Buttons: Fit All & Layer Switcher */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            onClick={handleFitAll}
            title="Fit all properties into view"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#121212]/95 hover:bg-[#1e1e1e] text-neutral-200 hover:text-white rounded-xl border border-[#2a2a2a] backdrop-blur-md shadow-2xl transition"
          >
            <Maximize2 className="w-3.5 h-3.5 text-[#c5a059]" />
            <span className="hidden md:inline">Fit All</span>
          </button>

          {/* Layer switcher menu */}
          <div className="relative">
            <button
              onClick={() => setShowLayerMenu(!showLayerMenu)}
              title="Change map style"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#121212]/95 hover:bg-[#1e1e1e] text-neutral-200 hover:text-white rounded-xl border border-[#2a2a2a] backdrop-blur-md shadow-2xl transition"
            >
              <Layers className="w-3.5 h-3.5 text-[#c5a059]" />
              <span className="hidden sm:inline">{MAP_LAYERS[activeLayer].name}</span>
            </button>

            {showLayerMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-[#141414] border border-[#2c2c2c] rounded-xl shadow-2xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                {(Object.keys(MAP_LAYERS) as MapLayerType[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      setActiveLayer(key);
                      setShowLayerMenu(false);
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium transition flex items-center justify-between ${
                      activeLayer === key
                        ? 'bg-[#c5a059]/15 text-[#c5a059] font-semibold'
                        : 'text-neutral-300 hover:bg-[#1f1f1f]'
                    }`}
                  >
                    <span>{MAP_LAYERS[key].name}</span>
                    {activeLayer === key && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]"></span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Property Preview Popup Card on Map */}
      {previewProperty && (
        <div className="absolute bottom-6 left-6 z-[400] max-w-xs sm:max-w-sm w-full bg-[#121212]/95 backdrop-blur-md border border-[#2c2c2c] rounded-2xl p-3 shadow-2xl animate-in slide-in-from-bottom-3 duration-200">
          <div className="flex gap-3">
            <div className="relative w-24 h-24 sm:w-28 sm:h-24 rounded-xl overflow-hidden shrink-0 bg-[#0a0a0a]">
              <img
                src={previewProperty.images[0]?.url}
                alt={previewProperty.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[10px] font-bold text-[#c5a059]">
                {previewProperty.status}
              </div>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="text-base font-bold text-[#c5a059] tracking-tight">
                  {formatPrice(previewProperty.price, currency)}
                </div>
                <h4 className="text-xs font-semibold text-neutral-100 truncate mt-0.5">
                  {previewProperty.title}
                </h4>
                <p className="text-[11px] text-neutral-400 truncate">
                  {previewProperty.address}, {previewProperty.city}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#222222] mt-1">
                <div className="text-[11px] text-neutral-300 flex items-center gap-2">
                  <span>
                    <strong className="text-white">{previewProperty.beds}</strong> bds
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-white">{previewProperty.baths}</strong> ba
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-white">{previewProperty.sqft.toLocaleString()}</strong> sqft
                  </span>
                </div>
                <button
                  onClick={() => onSelectProperty(previewProperty)}
                  className="px-2.5 py-1 bg-[#c5a059] hover:bg-[#d4b572] text-[#0a0a0a] font-bold text-[11px] rounded-lg transition"
                >
                  View
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Property Counter Badge */}
      <div className="absolute bottom-4 right-14 z-[400] px-3 py-1.5 bg-[#121212]/90 backdrop-blur-md rounded-xl border border-[#2a2a2a] text-[11px] font-medium text-neutral-300 shadow-2xl flex items-center gap-1.5 pointer-events-none">
        <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
        <span>
          Showing <strong className="text-white">{properties.length}</strong> Prime Listings
        </span>
      </div>
    </div>
  );
};
