import { Property } from '../types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'The Bellagio Crest Estate',
    tagline: 'Modernist Masterpiece Overlooking Los Angeles City Lights',
    price: 18500000,
    originalPrice: 19800000,
    propertyType: 'Single Family Villa',
    status: 'Price Improved',
    isFeatured: true,
    isVerified: true,
    address: '10480 Bellagio Road',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90077',
    neighborhood: 'Bel Air',
    coordinates: {
      lat: 34.0837,
      lng: -118.4487,
    },
    beds: 6,
    baths: 9,
    sqft: 11400,
    lotSizeAcres: 1.45,
    yearBuilt: 2023,
    pricePerSqft: 1622,
    monthlyHoa: 650,
    annualTaxes: 185000,
    garageSpaces: 6,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
        caption: 'Front facade with zero-edge cantilevered architectural pool',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Grand double-height great room with automated Fleetwood glass walls',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
        caption: 'Chef kitchen with bookmatched Calacatta marble & Gaggenau suite',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary suite with private fireplace and 180° canyon terrace',
        category: 'Master',
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Sunset infinity pool with spa and sunken fire lounge',
        category: 'Pool',
      },
      {
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
        caption: 'Master bath sanctuary featuring freestanding soaking tub',
        category: 'Amenities',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Grand Great Room',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
        description: '24-foot ceilings with motorized seamless glass pockets opening to the terrace.',
      },
      {
        id: 'room-2',
        name: 'Calacatta Culinary Suite',
        image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1800&q=85',
        description: 'Dual islands, walk-in butler pantry, temperature-controlled 400-bottle wine glass wall.',
      },
      {
        id: 'room-3',
        name: 'Primary Penthouse Sanctuary',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
        description: 'Private 1,200 sq ft master retreat with dual bespoke dressing rooms.',
      }
    ],
    floorPlans: [
      {
        level: 'Main Level',
        name: 'Entertainment & Living Wing',
        sqft: 6200,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Great Room', 'Show Kitchen', 'Prep Kitchen', 'Wine Lounge', 'Home Cinema (12 Seats)', 'Guest Suite 1 & 2'],
      },
      {
        level: 'Upper Level',
        name: 'Private Family Sanctuary',
        sqft: 5200,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Primary Master Suite', 'Master Spa Bath', 'Dual Dressing Rooms', '3 En-Suite Bedrooms', 'Wellness Gym & Sauna'],
      }
    ],
    amenities: [
      'Infinity Pool & Spa',
      'Wine Cellar (400 Bottles)',
      '12-Seat Dolby Atmos Cinema',
      'Smart Home Automation (Crestron)',
      'Private Wellness Spa & Sauna',
      'EV Fast Charging (3 Stations)',
      'Gated Security & Guard House',
      'Canyon & Ocean Views',
      'Commercial Prep Kitchen'
    ],
    architecturalStyle: 'Contemporary Organic Modern',
    description: 'Poised on an ultra-rare promontory in prime Bel Air, The Bellagio Crest Estate is an unprecedented tour de force of organic architecture and refined living. Designed by world-renowned architects, this bespoke residence merges warm natural travertine, Japanese cedar accents, and soaring glass walls. The indoor-outdoor flow connects the double-height great room to an 85-foot zero-edge infinity pool framing the downtown LA skyline to Catalina Island.',
    highlightPoints: [
      'Panoramic 180-degree unobstructed ocean-to-city views',
      'Brand new 2023 bespoke construction with finest European finishes',
      'Sub-zero refrigeration, dual culinary islands, and catering prep kitchen',
      'Commercial-grade security perimeter and gated motor court'
    ],
    walkScore: 42,
    transitScore: 35,
    agent: {
      name: 'Victoria Sterling',
      title: 'Managing Principal & Luxury Director',
      phone: '+1 (310) 892-4411',
      email: 'victoria@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewsCount: 142,
      licenseNumber: 'DRE #01948271',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Bel-Air Country Club', type: 'lifestyle', distance: '0.6 mi' },
      { name: 'Hotel Bel-Air Restaurant by Wolfgang Puck', type: 'dining', distance: '1.1 mi' },
      { name: 'Harvard-Westlake Upper School', type: 'school', distance: '3.4 mi', rating: 9.9 },
      { name: 'Rodeo Drive Beverly Hills', type: 'lifestyle', distance: '4.2 mi' }
    ],
    dateListed: '2026-08-15',
  },
  {
    id: 'prop-2',
    title: 'The Carbon Beach Waterfront Villa',
    tagline: 'Direct Sandfront Architectural Sanctuary on Billionaires Beach',
    price: 24900000,
    propertyType: 'Waterfront Estate',
    status: 'Exclusive Off-Market',
    isFeatured: true,
    isVerified: true,
    address: '22108 Pacific Coast Highway',
    city: 'Malibu',
    state: 'CA',
    zipCode: '90265',
    neighborhood: 'Carbon Beach',
    coordinates: {
      lat: 34.0371,
      lng: -118.6652,
    },
    beds: 5,
    baths: 7,
    sqft: 7850,
    lotSizeAcres: 0.48,
    yearBuilt: 2022,
    pricePerSqft: 3171,
    monthlyHoa: 0,
    annualTaxes: 245000,
    garageSpaces: 4,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
        caption: 'Overhanging oceanfront terrace steps from the Pacific sand',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Open concept living pavilion looking directly onto breaking waves',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1600&q=85',
        caption: 'Sculptural teak kitchen with hidden ocean pantry',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=85',
        caption: 'Primary suite overlooking dolphins playing in the surf',
        category: 'Master',
      },
      {
        url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1600&q=85',
        caption: 'Oceanfront heated plunge pool with glass safety balustrade',
        category: 'Pool',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Beachfront Great Room',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
        description: '60 feet of direct ocean frontage with soundproof acoustic floor-to-ceiling glass.',
      },
      {
        id: 'room-2',
        name: 'Ocean Sunset Suite',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1800&q=85',
        description: 'Wake up to the rhythm of ocean tides with private deck access.',
      }
    ],
    floorPlans: [
      {
        level: 'Lower Beach Level',
        name: 'Direct Sand Pavilion',
        sqft: 3950,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Beach Lounge', 'Open Kitchen', 'Heated Deck', 'Wine Cellar', 'Staff Suite'],
      },
      {
        level: 'Upper Retreat Level',
        name: 'Master & Ocean Suites',
        sqft: 3900,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Master Ocean Penthouse', '3 En-Suite Bedrooms', 'Private Office with Horizon Views'],
      }
    ],
    amenities: [
      'Private Sand Access & Shower',
      'Oceanfront Heated Plunge Pool',
      'Direct Private Beach Stairs',
      'Solar Microgrid & Tesla Powerwalls',
      'Teak Exterior Decking',
      'Security Camera Array',
      'Custom Outdoor BBQ Station',
      'Acoustic Triple-Pane Glass'
    ],
    architecturalStyle: 'Coastal Modern Minimalist',
    description: 'Set upon the most prized stretch of sand along Southern California coast, known affectionately as Billionaires Beach, this architectural marvel offers total serenity. Featuring over 60 feet of direct beach frontage, private beach stairs, and teak cantilevered terraces.',
    highlightPoints: [
      'Direct beachfront location on exclusive Carbon Beach',
      'Unsurpassed ocean views from every major living and bedroom area',
      'Custom bespoke teak and polished concrete architectural elements',
      'Minutes to Nobu Malibu, Soho Little Beach House, and Malibu Country Mart'
    ],
    walkScore: 68,
    transitScore: 40,
    agent: {
      name: 'Julian Vance',
      title: 'Senior Partner & Coastal Specialist',
      phone: '+1 (310) 456-9920',
      email: 'julian@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 5.0,
      reviewsCount: 98,
      licenseNumber: 'DRE #01833910',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Nobu Malibu', type: 'dining', distance: '0.4 mi' },
      { name: 'Soho Little Beach House Malibu', type: 'lifestyle', distance: '0.5 mi' },
      { name: 'Malibu Pier & Farm', type: 'lifestyle', distance: '0.8 mi' },
      { name: 'Our Lady of Malibu School', type: 'school', distance: '2.8 mi', rating: 9.6 }
    ],
    dateListed: '2026-08-20',
  },
  {
    id: 'prop-3',
    title: 'The Sky Glass Penthouse at 56 Leonard',
    tagline: 'Full-Floor Glass Castle with 360° Manhattan Skyline & River Panoramas',
    price: 29500000,
    propertyType: 'Modern Penthouse',
    status: 'New Listing',
    isFeatured: true,
    isVerified: true,
    address: '56 Leonard Street, PH58',
    city: 'New York',
    state: 'NY',
    zipCode: '10013',
    neighborhood: 'Tribeca',
    coordinates: {
      lat: 40.7176,
      lng: -74.0068,
    },
    beds: 5,
    baths: 6,
    sqft: 7100,
    lotSizeAcres: 0.12,
    yearBuilt: 2021,
    pricePerSqft: 4154,
    monthlyHoa: 7800,
    annualTaxes: 198000,
    garageSpaces: 2,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=85',
        caption: 'Sculptural cantilevered penthouse terrace over Tribeca',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1600&q=85',
        caption: '14-foot ceiling corner living salon framing Empire State Building & Hudson River',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=85',
        caption: 'Custom Molteni&C kitchen with sculpted black granite island',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
        caption: 'Master suite with private terrace looking onto the Statue of Liberty',
        category: 'Master',
      },
      {
        url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85',
        caption: 'Thassos white marble bath with skyline soaking tub',
        category: 'Amenities',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Sky Living Salon',
        image: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a?auto=format&fit=crop&w=1800&q=85',
        description: 'Complete full-floor exposure taking in East River bridges, Midtown towers, and New York Harbor.',
      },
      {
        id: 'room-2',
        name: 'Tribeca Dining Gallery',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1800&q=85',
        description: 'Seating for 20 guests with illuminated wine storage column.',
      }
    ],
    floorPlans: [
      {
        level: '58th Floor',
        name: 'Full-Floor Sky Penthouse Layout',
        sqft: 7100,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Private Elevator Vestibule', 'Grand Salon (42x26 ft)', 'Formal Dining', 'Chef Kitchen', '5 En-Suite Bedrooms', 'Library/Study', '3 Private Terraces'],
      }
    ],
    amenities: [
      'Private Keyed Elevators (2)',
      '3 Private Cantilevered Terraces',
      '75-Foot Indoor Lap Pool',
      'Private 20-Seat Screening Room',
      'Doorman & 24/7 Concierge',
      'Private Dining Salon & Catering Kitchen',
      'Dedicated On-Site Parking Spot',
      'Private Wine Storage Locker'
    ],
    architecturalStyle: 'Deconstructivist Iconic Glass',
    description: 'Rising high above historic Tribeca within Herzog & de Meuron iconic glass sculpture, Penthouse 58 delivers an astonishing 7,100 interior square feet complemented by 1,200 square feet of private cantilevered outdoor terraces. Features 14-foot ceilings, solid Appalachian white oak herringbone floors, and floor-to-ceiling glass wrapping all four exposures.',
    highlightPoints: [
      'Rare full-floor penthouse at internationally celebrated 56 Leonard',
      '360-degree unobstructed panoramas from sunrise to sunset',
      '17,000 square feet of private world-class building amenities',
      'Included private on-site automated parking space and dual storage rooms'
    ],
    walkScore: 99,
    transitScore: 100,
    agent: {
      name: 'Alexander Sterling',
      title: 'Senior Vice President of Manhattan Penthouses',
      phone: '+1 (212) 555-8822',
      email: 'alexander@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      rating: 4.97,
      reviewsCount: 160,
      licenseNumber: 'NY RE #4928172',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'The Odeon Tribeca', type: 'dining', distance: '0.2 mi' },
      { name: 'Hudson River Park Promenade', type: 'lifestyle', distance: '0.4 mi' },
      { name: 'Subway Lines (1, 2, 3, A, C, E, R, W)', type: 'transit', distance: '0.1 mi' },
      { name: 'PS 234 Independence School', type: 'school', distance: '0.3 mi', rating: 9.8 }
    ],
    dateListed: '2026-08-22',
  },
  {
    id: 'prop-4',
    title: 'Star Island Modernist Sanctuary',
    tagline: 'Gated Ultra-Private Bayfront Compound with 100-ft Mega Yacht Dock',
    price: 36000000,
    propertyType: 'Waterfront Estate',
    status: 'For Sale',
    isFeatured: true,
    isVerified: true,
    address: '44 Star Island Drive',
    city: 'Miami Beach',
    state: 'FL',
    zipCode: '33139',
    neighborhood: 'Star Island',
    coordinates: {
      lat: 25.7781,
      lng: -80.1517,
    },
    beds: 7,
    baths: 10,
    sqft: 13500,
    lotSizeAcres: 1.15,
    yearBuilt: 2024,
    pricePerSqft: 2666,
    monthlyHoa: 1200,
    annualTaxes: 310000,
    garageSpaces: 8,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
        caption: 'Biscayne Bay view compound with tropical resort landscaping',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Grand reception lounge opening onto sparkling turquoise waters',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
        caption: 'Italian Poliform kitchen with oversized honed quartz island',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85',
        caption: 'Resort pool with sunken fire pit and outdoor summer kitchen',
        category: 'Pool',
      },
      {
        url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=85',
        caption: 'Rooftop sky deck with panoramic views of Downtown Miami skyline',
        category: 'Amenities',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Bayfront Great Room',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85',
        description: 'Soaring 22-foot ceilings with frameless impact glass viewing Biscayne Bay.',
      },
      {
        id: 'room-2',
        name: 'Resort Pool & Pavilion',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85',
        description: '100-foot resort pool with swim-up bar, Jacuzzi, and private yacht slip.',
      }
    ],
    floorPlans: [
      {
        level: 'Ground Level',
        name: 'Main Villa & Entertaining Deck',
        sqft: 8500,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Grand Foyer', 'Bay Salon', 'Formal Dining', 'Chef Kitchen', '2 Guest Suites', 'Staff Quarters', 'Wine Room'],
      },
      {
        level: 'Second Level',
        name: 'Master Wing & Sky Lounge',
        sqft: 5000,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Primary Master Compound', 'Dual Spa Baths', '4 En-Suite Bedrooms', 'Gym & Spa', 'Rooftop Deck'],
      }
    ],
    amenities: [
      '100-Ft Deepwater Mega Yacht Dock',
      'Resort Pool with Swim-Up Bar',
      'Private 24-Hour Guard Gated Island',
      'Rooftop Lounge with Downtown Views',
      'Detached 2-Bedroom Guest Villa',
      'Private Cold Plunge & Steam Room',
      '8-Car Air-Conditioned Show Garage',
      'Generator & Storm-Rated Construction'
    ],
    architecturalStyle: 'Tropical Modernist',
    description: 'Located in Miami exclusive guarded island enclave, 44 Star Island is the pinnacle of coastal luxury. Featuring 200 feet of wide water frontage with no fixed bridges to the ocean, accommodating superyachts up to 120 feet.',
    highlightPoints: [
      'Gated security island with 24/7 marine and land patrol',
      '200 feet of prime Biscayne Bay deepwater frontage',
      'Completed in 2024 with zero expenses spared on custom Italian millwork',
      'Spectacular sunset views over the glowing Downtown Miami skyline'
    ],
    walkScore: 35,
    transitScore: 40,
    agent: {
      name: 'Sofia Ramirez',
      title: 'South Florida Luxury Partner',
      phone: '+1 (305) 991-7788',
      email: 'sofia@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      rating: 4.99,
      reviewsCount: 115,
      licenseNumber: 'FL RE #3299104',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'South Beach Ocean Drive', type: 'lifestyle', distance: '1.2 mi' },
      { name: 'Carbone Miami Beach', type: 'dining', distance: '1.5 mi' },
      { name: 'Miami Beach Marina', type: 'lifestyle', distance: '1.0 mi' },
      { name: 'Ransom Everglades School', type: 'school', distance: '7.8 mi', rating: 9.9 }
    ],
    dateListed: '2026-08-10',
  },
  {
    id: 'prop-5',
    title: 'The Red Mountain Alpine Chalet',
    tagline: 'Ski-In / Ski-Out Architectural Masterpiece with Continental Divide Views',
    price: 21750000,
    propertyType: 'Architectural Masterpiece',
    status: 'For Sale',
    isFeatured: false,
    isVerified: true,
    address: '720 Red Mountain Road',
    city: 'Aspen',
    state: 'CO',
    zipCode: '81611',
    neighborhood: 'Red Mountain',
    coordinates: {
      lat: 39.1985,
      lng: -106.8175,
    },
    beds: 6,
    baths: 8,
    sqft: 8900,
    lotSizeAcres: 2.3,
    yearBuilt: 2023,
    pricePerSqft: 2443,
    monthlyHoa: 450,
    annualTaxes: 165000,
    garageSpaces: 4,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85',
        caption: 'Modern timber and stone chalet with heated driveway on Aspen Red Mountain',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Cathedral ceiling great room with steel trusses and suspended double fireplace',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85',
        caption: 'Honed basalt kitchen with breakfast nook viewing snow peaks',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1600&q=85',
        caption: 'Heated outdoor cedar hot tub overlooking Aspen Mountain',
        category: 'Amenities',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Alpine Great Room',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
        description: 'Floor-to-ceiling glass wall framing Ajax Mountain slopes and downtown Aspen.',
      }
    ],
    floorPlans: [
      {
        level: 'Main Lodge Level',
        name: 'Great Room & Culinary Suite',
        sqft: 4800,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Grand Ski Foyer', 'Great Room', 'Show Kitchen', 'Ski Locker Room (Heated Boots)', 'Wine Room', '2 Guest Chalet Suites'],
      },
      {
        level: 'Upper Summit Level',
        name: 'Master Wing & Spa',
        sqft: 4100,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Primary Master Suite', 'Fireplace Sitting Room', '3 En-Suite Bedrooms', 'Oxygenated Sleep Room', 'Finnish Sauna'],
      }
    ],
    amenities: [
      'Ski-In / Ski-Out Trail Access',
      'Heated Boot Room & Ski Locker',
      'Oxygen-Enriched Bedroom Suites',
      'Custom Outdoor Cedar Spa',
      'Snow-Melt Driveway & Walkways',
      'Custom Boffi Mountain Kitchen',
      'Radiant Heated Hardwood Floors',
      'Tesla Fast Chargers & Heated Garage'
    ],
    architecturalStyle: 'Modern Alpine Timber & Glass',
    description: 'Perched on the famed Billionaire Mountain in Aspen, this contemporary mountain sanctuary blends reclaimed timber, Colorado flagstone, and ultra-high efficiency glass curtain walls. Enjoy unhindered panoramic views of Aspen Mountain, Aspen Highlands, and Mt. Sopris.',
    highlightPoints: [
      'Direct private access to world-class Aspen ski trails',
      'Built with active oxygenation system for optimal high-altitude comfort',
      'Full exterior snow-melt technology covering entire motor court',
      '3 minutes to downtown Aspen fine dining and shopping'
    ],
    walkScore: 30,
    transitScore: 45,
    agent: {
      name: 'Victoria Sterling',
      title: 'Managing Principal & Luxury Director',
      phone: '+1 (310) 892-4411',
      email: 'victoria@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewsCount: 142,
      licenseNumber: 'CO RE #1008273',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Matsuhisa Aspen by Nobu', type: 'dining', distance: '1.2 mi' },
      { name: 'Aspen Mountain Gondola', type: 'lifestyle', distance: '1.5 mi' },
      { name: 'Aspen Country Day School', type: 'school', distance: '4.1 mi', rating: 9.8 }
    ],
    dateListed: '2026-08-01',
  },
  {
    id: 'prop-6',
    title: 'The Greenwich Village Historic Brownstone',
    tagline: '25-Foot Wide Mint Restoration with Private English Garden & Roof Deck',
    price: 16800000,
    propertyType: 'Historic Townhouse',
    status: 'For Sale',
    isFeatured: false,
    isVerified: true,
    address: '18 West 11th Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10011',
    neighborhood: 'Greenwich Village',
    coordinates: {
      lat: 40.7348,
      lng: -73.9982,
    },
    beds: 5,
    baths: 6,
    sqft: 6500,
    lotSizeAcres: 0.08,
    yearBuilt: 1898,
    pricePerSqft: 2584,
    monthlyHoa: 0,
    annualTaxes: 88000,
    garageSpaces: 1,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Classic red brick townhouse facade on prime tree-lined Gold Coast block',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Parlor floor with 13-ft plaster crown moldings and wood-burning marble fireplace',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1600&q=85',
        caption: 'Custom Smallbone of Devizes kitchen opening onto landscaped tiered garden',
        category: 'Kitchen',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
        caption: 'Landscaped private English garden with fountain and weeping Japanese maple',
        category: 'Amenities',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Grand Parlor Floor',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85',
        description: 'Immaculately restored 1898 original details paired with high-speed silent elevator.',
      }
    ],
    floorPlans: [
      {
        level: 'Garden & Parlor Levels',
        name: 'Formal Entertaining & Garden',
        sqft: 3200,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Grand Parlor', 'Formal Dining', 'Eat-In Chef Kitchen', 'Private Garden', 'Powder Room'],
      },
      {
        level: 'Upper 3 Floors',
        name: 'Bedrooms & Rooftop Terrace',
        sqft: 3300,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Primary Floor Suite', '3 Additional Bedroom Suites', 'Library/Office', 'Rooftop Kitchen & Garden'],
      }
    ],
    amenities: [
      'Private Commercial-Grade Elevator (All 5 Floors)',
      'Private 40-Ft Landscaped English Garden',
      'Finished Rooftop Terrace with Empire Views',
      '5 Wood-Burning Marble Fireplaces',
      '1,000-Bottle Subterranean Wine Vault',
      'Full Smart Home Crestron System',
      'Radiant Heated Wide-Plank Oak Floors'
    ],
    architecturalStyle: 'Turn-of-the-Century Classic Greek Revival',
    description: 'Situated on Greenwich Village coveted Gold Coast, this 25-foot wide single-family mansion underwent an exhaustive 4-year museum-quality restoration. Five stories of soaring ceilings, served by a high-speed elevator, lead to an idyllic private south-facing garden and a finished roof terrace.',
    highlightPoints: [
      'Extremely rare 25-foot wide frontage on Greenwich Village finest block',
      'Pristine private outdoor spaces including private garden and roof lounge',
      'Commercial-grade silent elevator serving every single level',
      'Fully modernized with triple-zoned HVAC and smart home integration'
    ],
    walkScore: 100,
    transitScore: 100,
    agent: {
      name: 'Alexander Sterling',
      title: 'Senior Vice President of Manhattan Penthouses',
      phone: '+1 (212) 555-8822',
      email: 'alexander@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      rating: 4.97,
      reviewsCount: 160,
      licenseNumber: 'NY RE #4928172',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Washington Square Park', type: 'lifestyle', distance: '0.2 mi' },
      { name: 'Minetta Tavern', type: 'dining', distance: '0.3 mi' },
      { name: 'Union Square Greenmarket', type: 'lifestyle', distance: '0.4 mi' }
    ],
    dateListed: '2026-07-28',
  },
  {
    id: 'prop-7',
    title: 'The Beverly Hills Trousdale Modern',
    tagline: 'Single-Story Mid-Century Reimagined with Unobstructed Century City to Ocean Views',
    price: 14200000,
    propertyType: 'Single Family Villa',
    status: 'New Listing',
    isFeatured: false,
    isVerified: true,
    address: '1120 Loma Linda Drive',
    city: 'Beverly Hills',
    state: 'CA',
    zipCode: '90210',
    neighborhood: 'Trousdale Estates',
    coordinates: {
      lat: 34.0924,
      lng: -118.3965,
    },
    beds: 4,
    baths: 6,
    sqft: 6200,
    lotSizeAcres: 0.65,
    yearBuilt: 2024,
    pricePerSqft: 2290,
    monthlyHoa: 300,
    annualTaxes: 142000,
    garageSpaces: 3,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Sleek Trousdale single-story residence with terrazzo motor court',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85',
        caption: 'Seamless indoor-outdoor lounge with automated glass pocket doors',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Zero edge pool hovering above the Los Angeles basin',
        category: 'Pool',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Trousdale View Lounge',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
        description: 'Single-level design optimized for art collections and effortless entertaining.',
      }
    ],
    floorPlans: [
      {
        level: 'Main Level',
        name: 'Single-Story Open Floor Plan',
        sqft: 6200,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Great Room', 'Boffi Italian Kitchen', 'Primary Suite', '3 Guest En-Suites', 'Screening Room', 'Wine Room'],
      }
    ],
    amenities: [
      'Zero Edge Infinity Pool & Heated Spa',
      'Panoramic City to Ocean Views',
      'Single-Level Open Architectural Layout',
      'Automated Motorized Fleetwood Pocket Doors',
      'Custom Boffi Kitchen with Miele Appliances',
      'Terrazzo Flooring with Radiant Heating',
      'Beverly Hills Police Armed Patrol Response'
    ],
    architecturalStyle: 'Mid-Century Modern Contemporary',
    description: 'Located in the prestigious Trousdale Estates where Hollywood legends and tech visionaries converge, this newly reconstructed architectural triumph celebrates quintessential Southern California living with effortless single-level flow and explosive jetliner views.',
    highlightPoints: [
      'Prime Trousdale Estates location with dedicated security patrol',
      'Explosive unobstructed views extending from Downtown LA to the Pacific',
      'Pure single-story architectural convenience with zero stairs',
      'Turnkey furnished option available by renowned interior designer'
    ],
    walkScore: 45,
    transitScore: 35,
    agent: {
      name: 'Victoria Sterling',
      title: 'Managing Principal & Luxury Director',
      phone: '+1 (310) 892-4411',
      email: 'victoria@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      rating: 4.98,
      reviewsCount: 142,
      licenseNumber: 'DRE #01948271',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Beverly Hills Hotel Polo Lounge', type: 'dining', distance: '1.2 mi' },
      { name: 'Rodeo Drive Boutiques', type: 'lifestyle', distance: '1.8 mi' },
      { name: 'Greystone Mansion & Park', type: 'lifestyle', distance: '0.6 mi' }
    ],
    dateListed: '2026-08-25',
  },
  {
    id: 'prop-8',
    title: 'The Lake Washington Glass Haven',
    tagline: 'Private Peninsula Waterfront Sanctuary with Seaplane Dock',
    price: 15500000,
    propertyType: 'Waterfront Estate',
    status: 'For Sale',
    isFeatured: false,
    isVerified: true,
    address: '3810 Evergreen Point Road',
    city: 'Medina',
    state: 'WA',
    zipCode: '98039',
    neighborhood: 'Medina / Lake Washington',
    coordinates: {
      lat: 47.6256,
      lng: -122.2341,
    },
    beds: 5,
    baths: 7,
    sqft: 8400,
    lotSizeAcres: 1.1,
    yearBuilt: 2023,
    pricePerSqft: 1845,
    monthlyHoa: 0,
    annualTaxes: 125000,
    garageSpaces: 5,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85',
        caption: 'Gated Lake Washington estate with private dock and Mount Rainier views',
        category: 'Exterior',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
        caption: 'Vaulted cedar and glass great room reflecting the shimmering lake waters',
        category: 'Living',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
        caption: 'Chef kitchen with matte black quartz and dual wine columns',
        category: 'Kitchen',
      }
    ],
    videoTourUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    virtualRooms: [
      {
        id: 'room-1',
        name: 'Lakeside Living Pavilion',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85',
        description: 'Spectacular views of Mount Rainier and Seattle skyline across Lake Washington.',
      }
    ],
    floorPlans: [
      {
        level: 'Main Lake Level',
        name: 'Waterfront Pavilion',
        sqft: 4500,
        image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Great Room', 'Gourmet Kitchen', 'Outdoor Covered Dining', 'Dock Access', '2 Suites'],
      },
      {
        level: 'Upper Retreat',
        name: 'Master Suite & Office',
        sqft: 3900,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        rooms: ['Primary Master Suite', 'Lakeview Executive Office', '3 En-Suite Bedrooms', 'Gym & Sauna'],
      }
    ],
    amenities: [
      'Private 120-Ft Deepwater Dock (Seaplane & Yacht)',
      'Mount Rainier & Seattle Skyline Views',
      'Covered Heated Outdoor Kitchen & Fireplace',
      'Lutron Homeworks Smart Lighting',
      'Subterranean 800-Bottle Wine Cellar',
      'High-Speed Marine Fiber Internet',
      'Private Medina Police Patrol'
    ],
    architecturalStyle: 'Pacific Northwest Modern Timber & Steel',
    description: 'Tucked into Medina most exclusive waterfront shoreline, this sanctuary embraces the natural beauty of the Pacific Northwest with soaring cedar beams, black structural steel, and glass walls opening to Lake Washington and Mount Rainier.',
    highlightPoints: [
      '120 feet of pristine deepwater lake frontage in prestigious Medina',
      'Permitted for seaplanes and high-tonnage motorized yachts',
      'Minutes to Seattle tech hubs, Bellevue downtown, and private clubs',
      'Maximum privacy surrounded by manicured Japanese maple gardens'
    ],
    walkScore: 38,
    transitScore: 42,
    agent: {
      name: 'Julian Vance',
      title: 'Senior Partner & Coastal Specialist',
      phone: '+1 (310) 456-9920',
      email: 'julian@luxehavenrealty.com',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
      rating: 5.0,
      reviewsCount: 98,
      licenseNumber: 'WA RE #4892019',
      brokerage: 'LuxeHaven Global Real Estate',
    },
    nearbyPoints: [
      { name: 'Overlake Golf & Country Club', type: 'lifestyle', distance: '1.0 mi' },
      { name: 'Bellevue Downtown Park & Shopping', type: 'lifestyle', distance: '2.5 mi' },
      { name: 'Medina Elementary School (Top Ranked)', type: 'school', distance: '0.8 mi', rating: 10.0 }
    ],
    dateListed: '2026-08-18',
  }
];

export const AMENITY_OPTIONS = [
  'Infinity Pool & Spa',
  'Wine Cellar (400 Bottles)',
  '12-Seat Dolby Atmos Cinema',
  'Smart Home Automation (Crestron)',
  'Private Wellness Spa & Sauna',
  'EV Fast Charging (3 Stations)',
  'Gated Security & Guard House',
  'Canyon & Ocean Views',
  '100-Ft Deepwater Mega Yacht Dock',
  'Ski-In / Ski-Out Trail Access',
  'Private Keyed Elevators (2)',
  '3 Private Cantilevered Terraces'
];

export const PROPERTY_TYPES = [
  'All',
  'Single Family Villa',
  'Modern Penthouse',
  'Waterfront Estate',
  'Architectural Masterpiece',
  'Historic Townhouse'
] as const;

export const POPULAR_LOCATIONS = [
  'All Locations',
  'Bel Air, CA',
  'Malibu, CA',
  'Tribeca, NY',
  'Miami Beach, FL',
  'Aspen, CO',
  'Beverly Hills, CA',
  'Medina / Seattle, WA'
];
