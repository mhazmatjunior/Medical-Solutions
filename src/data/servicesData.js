// Comprehensive Logistics & Supply Chain data models for Afra National Co.

export const companyDetails = {
  name: "Afra National Co.",
  tagline: "Global Logistics Solutions & Multimodal Freight Infrastructure",
  phone: "+1 (800) 482-9012",
  emergencyHotline: "+1 (800) 911-AFRA",
  email: "inquiries@afranational.com",
  logisticsEmail: "freight@afranational.com",
  headquarters: "Afra National Logistics Center, Commercial Trade Bay, Port Corridor",
  operatingHours: "24/7 Operations Desk & Cargo Dispatch",
  certifications: [
    "ISO 9001:2015 Quality Management Systems",
    "Licensed Customs Brokerage & Border Clearance",
    "IATA Cargo Agent & FIATA Compliant Operations",
    "Global Supply Chain Security & Transport Certification"
  ]
};

// 6 Comprehensive Logistics Service Lines
export const logisticsServices = [
  {
    id: "ocean-freight",
    title: "Ocean Freight",
    category: "Maritime Shipping",
    shortDesc: "End-to-end maritime container shipping connecting major global shipping lines with regional seaports.",
    features: [
      "Full Container Load (FCL) and Less than Container Load (LCL) consolidation",
      "Standard dry containers (20ft, 40ft, 40ft HC), open-top, and flat-rack equipment",
      "Port-to-port and door-to-door multimodal freight management",
      "Direct carrier contracts with guaranteed vessel allocations and digital bill of lading"
    ],
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
    badge: "Global Ocean Lines",
    stats: "40+ Direct Port Corridors"
  },
  {
    id: "air-freight",
    title: "Air Freight",
    category: "Air Cargo & Express",
    shortDesc: "Fast, reliable international air cargo services with dedicated commercial airline allocations and charter solutions.",
    features: [
      "Priority express air shipping for high-value and time-critical cargo",
      "Scheduled consolidation services across international hub airports",
      "Airport-to-airport and door-to-door expedited delivery",
      "IATA certified handling, dangerous goods (DG) compliance, and tarmac security"
    ],
    image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=1200&q=80",
    badge: "Express Air Cargo",
    stats: "24-48hr Transit Global Hubs"
  },
  {
    id: "customs-clearance",
    title: "Customs Clearance",
    category: "Regulatory Brokerage",
    shortDesc: "Licensed in-house customs brokerage ensuring fast border clearance, tariff optimization, and full regulatory compliance.",
    features: [
      "Licensed customs brokers stationed at seaports, air cargo terminals, and land borders",
      "Accurate HS code classification and duty rate optimization",
      "Pre-clearance documentation processing to eliminate port demurrage and storage penalties",
      "Import/export permit handling, regulatory compliance audits, and tax exemptions"
    ],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    badge: "Zero-Delay Customs",
    stats: "99.8% On-Time Clearance"
  },
  {
    id: "road-transportation",
    title: "Road Transportation",
    category: "Domestic & Cross-Border",
    shortDesc: "Modern commercial fleet delivering flexible full-truckload (FTL), less-than-truckload (LTL), and cross-border haulage.",
    features: [
      "Scheduled domestic line-haul networks and cross-border commercial routes",
      "Modern fleet of dry box trailers, curtain-siders, flatbeds, and low-boys",
      "GPS telematics integration with 24/7 live position, route tracking, and geofencing",
      "Port-to-warehouse drayage and direct store delivery (DSD)"
    ],
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    badge: "Extensive Fleet",
    stats: "100% GPS Monitored Fleet"
  },
  {
    id: "warehousing-storage",
    title: "Warehousing & Storage",
    category: "Contract Logistics",
    shortDesc: "Secure, scalable warehouse facilities offering high-bay palletized storage, inventory management, and fulfillment.",
    features: [
      "Over 120,000 sq. meters of modern racked storage and ambient cross-docking yards",
      "Advanced Warehouse Management System (WMS) with real-time barcode inventory visibility",
      "Order pick-and-pack, kitting, pallet shrink-wrapping, and barcode labeling",
      "24/7 CCTV surveillance, fire-suppression systems, and biometric security access"
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    badge: "120,000+ m² Storage",
    stats: "Real-time WMS Integration"
  },
  {
    id: "project-cargo",
    title: "Project Cargo & Heavy Lift",
    category: "Specialized Logistics",
    shortDesc: "Engineered transport solutions for oversized machinery, industrial plant components, and heavy-lift breakbulk shipments.",
    features: [
      "Route feasibility surveys, bridge load analyses, and specialized escort permits",
      "Multi-axle hydraulic trailers, modular transporters (SPMT), and heavy mobile cranes",
      "Turnkey mobilization for energy, infrastructure, and construction projects",
      "Dedicated on-site logistics engineers managing stowage, lashing, and safety rigging"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    badge: "Specialized Freight",
    stats: "Up to 500-Ton Lift Capacity"
  }
];

// Operational metrics
export const clientStats = [
  { label: "Annual Shipments", value: "95K+", sub: "Air, ocean & road shipments handled" },
  { label: "Storage Facilities", value: "120,000+", sub: "Sq. meters of secure warehousing" },
  { label: "Direct Trade Corridors", value: "40+", sub: "Global seaport & airport routes" },
  { label: "Clearance Reliability", value: "99.8%", sub: "On-time customs border clearance" }
];

// Core corporate pillars & values
export const corporateValues = [
  {
    title: "End-to-End Accountability",
    desc: "Single SLA contract managing your cargo from factory collection to destination delivery with zero handoff gaps."
  },
  {
    title: "Regulatory Excellence",
    desc: "In-house licensed customs brokers ensuring full HS code precision, rapid duty clearance, and zero demurrage penalties."
  },
  {
    title: "Real-Time Telematics",
    desc: "24/7 visibility into cargo status, container coordinates, and route milestones via automated tracking notifications."
  },
  {
    title: "Scalable Infrastructure",
    desc: "Flexible freight capacity, reserved maritime slots, and extensive warehousing designed to expand with your commercial volume."
  }
];

// Testimonials & Client Endorsements
export const testimonials = [
  {
    quote: "Afra National Co. streamlined our international container shipments and customs clearance with complete transparency. Their demurrage-free track record saved us substantial operational costs.",
    author: "Omar Al-Khatib",
    role: "Supply Chain Director",
    org: "Trans-Regional Trade Group"
  },
  {
    quote: "Their express air cargo and licensed customs brokers navigated urgent commercial cargo through the border smoothly. Reliable partners who deliver on their commitments.",
    author: "David Miller",
    role: "Operations VP",
    org: "Global Logistics Alliance"
  },
  {
    quote: "From heavy haulage transport to 10,000 sq. meters of dedicated pallet storage, Afra National Co. provides the backbone of our commercial distribution network.",
    author: "Elena Rostova",
    role: "Head of Procurement",
    org: "Apex Commercial Trade"
  }
];

// Popular freight routes for calculator & estimators
export const popularRoutes = [
  {
    id: "route-1",
    origin: "Shanghai / Ningbo Port",
    destination: "Regional Deepwater Port",
    mode: "Ocean FCL",
    estTransit: "14 - 18 Days",
    equipment: "20ft / 40ft HC Containers"
  },
  {
    id: "route-2",
    origin: "Frankfurt / Heathrow Airport",
    destination: "International Cargo Hub",
    mode: "Air Express",
    estTransit: "24 - 48 Hours",
    equipment: "Main Deck / Lower Deck Cargo"
  },
  {
    id: "route-3",
    origin: "Central Port Terminal",
    destination: "Inland Commercial Distribution Center",
    mode: "Road Haulage (FTL)",
    estTransit: "1 - 2 Days",
    equipment: "40ft Curtain-Sider / Flatbed"
  },
  {
    id: "route-4",
    origin: "Singapore / Southeast Asia",
    destination: "Commercial Seaport Terminal",
    mode: "Ocean LCL",
    estTransit: "10 - 14 Days",
    equipment: "Consolidated Palletized Cargo"
  }
];
