import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Ship, 
  Plane, 
  Warehouse, 
  FileCheck, 
  CheckCircle2, 
  Clock, 
  Globe2, 
  ChevronRight, 
  ChevronLeft, 
  Building2, 
  Award, 
  Layers, 
  Compass, 
  Box, 
  Calculator, 
  MapPin, 
  BarChart3,
  Calendar,
  Sparkles
} from 'lucide-react';
import { 
  companyDetails,
  logisticsServices, 
  clientStats, 
  corporateValues,
  popularRoutes,
  testimonials 
} from '../data/servicesData';

export default function Home({ onOpenQuote }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Interactive Route Calculator State
  const [selectedRouteIdx, setSelectedRouteIdx] = useState(0);
  const [selectedCargoMode, setSelectedCargoMode] = useState('ocean-fcl');
  const [cargoWeightKg, setCargoWeightKg] = useState('15000');

  // Hero carousel emphasizing pure multimodal logistics
  const heroSlides = [
    {
      title: "Complete Freight Shipping & Logistics Solutions",
      subtitle: "Moving your cargo smoothly by sea, air, and road — backed by licensed customs clearance and 18,000+ m² of secure warehousing.",
      tag: "GLOBAL FREIGHT FORWARDING",
      cta: "Explore Logistics Services",
      targetLink: "/logistics",
      bgImage: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1920&q=80",
      accent: "primary"
    },
    {
      title: "Ocean Freight: Full & Shared Container Shipping",
      subtitle: "Direct container allocations across major shipping routes with real-time tracking and dependable port-to-door delivery.",
      tag: "MARITIME LOGISTICS",
      cta: "View Ocean Freight Capabilities",
      targetLink: "/logistics",
      bgImage: "https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&w=1920&q=80",
      accent: "primary"
    },
    {
      title: "Licensed Customs Brokerage & Fast Clearance",
      subtitle: "Experienced in-house customs brokers stationed at key ports ensuring rapid duty clearance without delays or storage fees.",
      tag: "CUSTOMS BROKERAGE",
      cta: "Customs Clearance Details",
      targetLink: "/logistics",
      bgImage: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1920&q=80",
      accent: "primary"
    },
    {
      title: "Secure Warehousing & Nationwide Truck Transport",
      subtitle: "Over 18,000 sq. meters of modern storage space, live inventory tracking, and GPS-monitored trucking for safe delivery.",
      tag: "WAREHOUSING & TRANSPORT",
      cta: "Explore Warehousing Solutions",
      targetLink: "/logistics",
      bgImage: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80",
      accent: "primary"
    }
  ];

  // Auto advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="space-y-12 sm:space-y-20 lg:space-y-24 pb-12 sm:pb-20">
      
      {/* 1. HERO SLIDER */}
      <section className="relative h-[500px] sm:h-[600px] lg:h-[660px] w-full overflow-hidden bg-navy-950">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentSlide === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {/* Background Image with light left-side readability gradient */}
            <img
              src={slide.bgImage}
              alt={slide.title}
              className="w-full h-full object-cover object-center scale-105 transform animate-fadeSlide brightness-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-950/65 via-navy-950/25 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent"></div>

            {/* Slide Content */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center relative z-20">
              <div className="max-w-3xl space-y-3 sm:space-y-5 pt-4 sm:pt-8">
                
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1 rounded-full bg-accent-400/15 backdrop-blur-md border border-accent-400/50 text-accent-300 text-[10px] sm:text-xs font-extrabold tracking-widest uppercase">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-accent-400 animate-pulse"></span>
                  {slide.tag}
                </div>

                <h1 className="font-display text-2xl sm:text-4xl lg:text-5.5xl font-extrabold text-white tracking-tight leading-[1.12]">
                  {slide.title}
                </h1>

                <p className="text-xs sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl font-normal line-clamp-3 sm:line-clamp-none">
                  {slide.subtitle}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
                  <Link
                    to={slide.targetLink}
                    className="px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-primary-500 hover:bg-primary-400 active:bg-primary-600 transition-all shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => onOpenQuote('Comprehensive Logistics')}
                    className="px-5 sm:px-7 py-3 sm:py-3.5 rounded-xl font-extrabold text-xs sm:text-sm text-navy-950 bg-accent-400 hover:bg-accent-300 active:bg-accent-500 transition-all shadow-lg shadow-accent-400/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Rate Proposal</span>
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}

        {/* Carousel Arrow Controls */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all hidden sm:flex cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/10 hover:bg-white/25 backdrop-blur-md border border-white/20 text-white flex items-center justify-center transition-all hidden sm:flex cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 sm:gap-2">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                currentSlide === idx ? 'w-6 sm:w-8 bg-accent-400' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. STATS & CAPACITY BAR */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-14 relative z-30">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 bg-white p-3.5 sm:p-7 rounded-2xl border border-slate-200/90 border-t-4 border-t-accent-400 shadow-xl">
          {clientStats.map((stat, idx) => (
            <div key={idx} className="p-2 sm:p-3 text-center border-r last:border-r-0 even:border-r-0 lg:even:border-r border-slate-100">
              <div className="font-display text-xl sm:text-3xl lg:text-4xl font-extrabold text-primary-600 tracking-tight">
                {stat.value}
              </div>
              <div className="font-bold text-navy-950 text-[11px] sm:text-sm mt-0.5 sm:mt-1">
                {stat.label}
              </div>
              <div className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GROUP OVERVIEW (Who We Are) */}
      <section id="who-we-are" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-100 border border-accent-300 text-navy-950 text-[11px] font-extrabold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-primary-500"></span>
              CORPORATE PROFILE
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950 tracking-tight leading-tight">
              Afra National Co. — Dependable Shipping & Logistics Services
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              Afra National Co. helps businesses move commercial cargo safely, efficiently, and compliantly across global trade corridors. We handle international ocean freight, air cargo, licensed customs clearance, road trucking, and modern warehousing under one roof.
            </p>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              With our experienced customs brokers, direct shipping lines, and 24/7 shipment tracking, you get clear updates and zero surprises from origin pickup to final destination delivery.
            </p>

            {/* Core Capability Badges */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 hover:border-primary-300 hover:shadow-md transition-all">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                    <Ship className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-navy-950">Ocean Lines</span>
                </div>
                <p className="text-[11px] text-slate-500">FCL & LCL direct maritime allocations</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 hover:border-primary-300 hover:shadow-md transition-all">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                    <FileCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-navy-950">Customs Brokerage</span>
                </div>
                <p className="text-[11px] text-slate-500">In-house licensed port clearing</p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-slate-200/90 hover:border-primary-300 hover:shadow-md transition-all col-span-2 sm:col-span-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-7 h-7 rounded-lg bg-accent-100 text-primary-700 flex items-center justify-center shrink-0">
                    <Warehouse className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-navy-950">18,000+ m²</span>
                </div>
                <p className="text-[11px] text-slate-500">Modern racked storage & WMS</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-slate-200 border-b-4 border-b-accent-400">
              <img
                src="https://images.unsplash.com/photo-1605745341112-85968b19335b?auto=format&fit=crop&w=1200&q=80"
                alt="Afra National Co. Global Logistics Operations"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent"></div>
              <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white space-y-1">
                <div className="inline-block px-2 py-0.5 rounded bg-accent-400 text-navy-950 text-[10px] font-extrabold uppercase tracking-wider mb-1">CORE OBJECTIVE</div>
                <h3 className="font-display text-base sm:text-xl font-bold">Uninterrupted Global Supply Lines</h3>
                <p className="text-[11px] sm:text-xs text-slate-200">Reliable cargo delivery through maritime freight, road transport, and swift customs clearance.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CORE LOGISTICS SERVICES (ALL 6 SERVICE LINES) */}
      <section id="logistics-services" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 pb-4 border-b border-slate-200">
          <div className="max-w-3xl space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-100 border border-accent-300 text-navy-950 text-xs font-extrabold uppercase tracking-widest">
              <Truck className="w-3.5 h-3.5 text-primary-600" />
              <span>LOGISTICS SOLUTIONS PORTFOLIO</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-950 tracking-tight">
              Full-Spectrum Freight Forwarding & Supply Chain Capabilities
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm sm:text-base leading-relaxed">
              From international container shipping and express air charters to licensed customs brokerage, inland haulage, and scalable warehousing, we engineer tailored logistics for your enterprise cargo.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/logistics"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-primary-500 hover:bg-primary-600 text-white shadow-sm transition-all"
            >
              <span>Explore All Specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 6 Core Logistics Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {logisticsServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/90 hover:border-primary-300 overflow-hidden shadow-soft hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/30 to-transparent"></div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-accent-400 text-navy-950 shadow-md">
                    {service.badge}
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] text-primary-300 font-bold uppercase tracking-wider block">
                      {service.category}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-1.5 border-t border-slate-100 pt-3">
                    <span className="text-[10px] font-bold text-slate-900 uppercase tracking-wider block">
                      Operational Highlights:
                    </span>
                    {service.features.slice(0, 2).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-1.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary-500 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100">
                  <Link
                    to="/logistics"
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors group-hover:underline"
                  >
                    <span>View Specifications</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <button
                    onClick={() => onOpenQuote(service.title)}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold text-primary-700 bg-primary-50 hover:bg-accent-400 hover:text-navy-950 transition-colors cursor-pointer"
                  >
                    Request Rate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE FREIGHT ROUTE & TRANSIT ESTIMATOR */}
      <section id="route-calculator" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-br from-navy-950 via-primary-950 to-navy-900 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-primary-900/60 border-t-4 border-t-accent-400 shadow-2xl">
          
          <div className="max-w-3xl mb-8 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-400/15 text-accent-300 text-xs font-extrabold tracking-widest uppercase border border-accent-400/40">
              <Calculator className="w-3.5 h-3.5" />
              <span>FREIGHT ROUTE ESTIMATOR</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Estimate Transit Timelines & Equipment for Your Trade Corridor
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm sm:text-base leading-relaxed">
              Explore standard commercial transit profiles across our most active shipping lanes. Select a corridor to view equipment recommendations and customs protocol.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Route Selection Tabs */}
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                Select Active Commercial Corridor:
              </span>
              {popularRoutes.map((route, idx) => (
                <button
                  key={route.id}
                  onClick={() => setSelectedRouteIdx(idx)}
                  className={`w-full p-4 rounded-xl text-left transition-all border ${
                    selectedRouteIdx === idx 
                      ? 'bg-primary-700/40 border-accent-400 text-white shadow-lg shadow-primary-950/50' 
                      : 'bg-navy-900/60 border-primary-900/60 text-slate-300 hover:bg-navy-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-accent-400">{route.mode}</span>
                    <span className="text-[11px] font-semibold text-slate-300">{route.estTransit}</span>
                  </div>
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    <span>{route.origin}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-primary-400 shrink-0" />
                    <span>{route.destination}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Route Specification Display */}
            <div className="lg:col-span-7 bg-navy-900/80 border border-primary-800/50 rounded-2xl p-6 sm:p-8 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-primary-900/70">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    CURRENT SELECTION
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                    {popularRoutes[selectedRouteIdx].origin} &rarr; {popularRoutes[selectedRouteIdx].destination}
                  </h3>
                </div>
                <div className="px-3 py-1 rounded-lg bg-primary-500/20 border border-primary-400/40 text-primary-300 text-xs font-bold shrink-0">
                  {popularRoutes[selectedRouteIdx].mode}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-navy-950/70 border border-primary-900/60">
                  <span className="text-[11px] text-slate-400 block">Typical Port-to-Port Transit</span>
                  <span className="font-display text-lg font-extrabold text-accent-400 mt-0.5 block">
                    {popularRoutes[selectedRouteIdx].estTransit}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-navy-950/70 border border-primary-900/60">
                  <span className="text-[11px] text-slate-400 block">Recommended Equipment</span>
                  <span className="text-sm font-bold text-white mt-0.5 block">
                    {popularRoutes[selectedRouteIdx].equipment}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <span className="font-bold text-white block uppercase tracking-wider text-[11px]">
                  Included Route Services with Afra National Co.:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-400 shrink-0" />
                    <span>In-House Customs Pre-Clearance</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-400 shrink-0" />
                    <span>Real-time Vessel / Flight GPS Tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-400 shrink-0" />
                    <span>Zero Demurrage Protocol Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-accent-400 shrink-0" />
                    <span>Optional Drayage to Inland Warehouse</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => onOpenQuote(`${popularRoutes[selectedRouteIdx].mode} (${popularRoutes[selectedRouteIdx].origin} to ${popularRoutes[selectedRouteIdx].destination})`)}
                  className="flex-1 py-3 px-4 rounded-xl font-extrabold text-xs sm:text-sm bg-accent-400 hover:bg-accent-300 text-navy-950 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book Rate for This Route</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  to="/logistics"
                  className="py-3 px-4 rounded-xl font-bold text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 text-center transition-colors"
                >
                  All Route Options
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 6. OPERATIONAL EXCELLENCE & PRINCIPLES */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-primary-950 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 border border-primary-900/50">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-[11px] sm:text-xs font-extrabold text-accent-400 uppercase tracking-widest block">
              OPERATIONAL EXCELLENCE
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Why Commercial Leaders Partner With Afra National Co.
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              We deliver dependable shipping, transparent live tracking, and prompt customs clearance for every shipment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {corporateValues.map((val, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-xl bg-navy-900/80 border border-primary-800/40 hover:border-accent-400/50 transition-colors space-y-2.5">
                <div className="w-9 h-9 rounded-lg bg-accent-400 text-navy-950 flex items-center justify-center font-display font-black text-sm shadow-xs">
                  0{idx + 1}
                </div>
                <div className="font-display font-bold text-white text-sm sm:text-base">{val.title}</div>
                <div className="text-xs text-slate-300 leading-relaxed">{val.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-extrabold text-primary-600 uppercase tracking-widest block">
            CLIENT ENDORSEMENTS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
            Trusted by Commercial Importers & Exporters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div 
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200/90 border-t-4 border-t-primary-500 shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                "{item.quote}"
              </p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-navy-950 text-xs sm:text-sm">{item.author}</div>
                  <div className="text-[11px] text-slate-500">{item.role} · {item.org}</div>
                </div>
                <div className="w-8 h-8 rounded-lg bg-accent-100 text-primary-700 flex items-center justify-center font-bold text-xs shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. INSTITUTIONAL CALLOUT & RFP BANNER */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary-900 via-navy-950 to-primary-950 rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 border border-primary-800/50 border-t-4 border-t-accent-400">
          <div className="max-w-2xl space-y-2.5 sm:space-y-3 text-center lg:text-left">
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-accent-400">
              COMMERCIAL FREIGHT PARTNERSHIPS & CONTRACTS
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              Ready to Optimize Your Global Freight & Warehousing?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm sm:text-base leading-relaxed">
              Connect directly with our route directors or licensed customs brokerage team. We provide transparent volume rate schedules, guaranteed liner space, and 24/7 telematics support.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => onOpenQuote('Comprehensive Logistics')}
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-extrabold text-xs sm:text-sm bg-accent-400 hover:bg-accent-300 text-navy-950 transition-colors shadow-lg text-center cursor-pointer"
            >
              Request Rate Proposal
            </button>
            <Link
              to="/contact"
              className="px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-bold text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors text-center cursor-pointer"
            >
              Contact Operations Desk
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

