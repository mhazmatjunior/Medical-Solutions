import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight, 
  Truck, 
  Ship,
  Plane,
  FileCheck,
  Warehouse,
  ShieldCheck, 
  Clock, 
  Home, 
  ArrowRight, 
  Globe2,
  Calculator,
  Compass
} from 'lucide-react';
import { companyDetails, logisticsServices } from '../data/servicesData';

export default function Navbar({ onOpenQuote, onOpenSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const servicesRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Bulletproof body scroll lock for mobile menu: pauses all background scrolling
  useEffect(() => {
    if (mobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 ${scrolled ? 'shadow-md border-b border-slate-200' : 'border-b border-slate-200/90'}`}>
        
        {/* Top Corporate Strip */}
        <div className="bg-navy-950 text-slate-200 text-[11px] border-b-[3px] border-accent-400 hidden sm:block">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex justify-between items-center">
            
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-400" />
                Global Shipping · Customs Clearance · Road Transport
              </span>
              <span className="hidden lg:flex items-center gap-1.5 text-primary-300 font-medium">
                <Clock className="w-3.5 h-3.5 text-accent-400" />
                24/7 Operations Desk
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a 
                href={`tel:${companyDetails.phone.replace(/[^0-9+]/g, '')}`} 
                className="flex items-center gap-1.5 text-white hover:text-accent-300 transition-colors"
              >
                <Phone className="w-3 h-3 text-accent-400" />
                <span className="font-semibold">{companyDetails.phone}</span>
              </a>

              <span className="text-slate-700">|</span>

              <a 
                href={`mailto:${companyDetails.email}`} 
                className="hidden md:flex items-center gap-1.5 text-slate-200 hover:text-accent-300 transition-colors"
              >
                <Mail className="w-3 h-3 text-accent-400" />
                <span>{companyDetails.email}</span>
              </a>
            </div>

          </div>
        </div>

        {/* Main Enterprise Navigation Bar */}
        <div className="bg-white">
          <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
            
            {/* Zone 1: Brand Logo (Left) */}
            <div className="flex items-center shrink-0 z-10">
              <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent-400 border-2 border-primary-500/20 flex items-center justify-center text-primary-700 shadow-sm group-hover:bg-accent-300 transition-colors shrink-0">
                  <Truck className="w-5 h-5 text-primary-700 stroke-[2.25]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-extrabold text-sm sm:text-base xl:text-lg tracking-tight text-navy-950 leading-tight">
                    AFRA <span className="text-primary-500">NATIONAL CO.</span>
                  </span>
                  <span className="text-[8px] sm:text-[9px] tracking-wider uppercase font-bold text-slate-500 leading-none mt-0.5">
                    Freight & Logistics Services
                  </span>
                </div>
              </Link>
            </div>

            {/* Zone 2: Navigation Links — Mathematically & Absolutely Centered */}
            <nav className="hidden lg:flex items-center justify-center absolute left-1/2 -translate-x-1/2 h-full gap-5 xl:gap-8 text-xs xl:text-[13px]">
              <NavLink 
                to="/" 
                end
                className={({ isActive }) => `h-full flex items-center font-bold uppercase tracking-wider transition-all border-b-[3px] whitespace-nowrap px-1.5 ${
                  isActive 
                    ? 'text-primary-600 border-accent-400 font-extrabold' 
                    : 'text-slate-700 hover:text-primary-600 border-transparent hover:border-primary-300'
                }`}
              >
                HOME
              </NavLink>

              <a 
                href="#who-we-are"
                onClick={(e) => {
                  if (location.pathname !== '/') {
                    e.preventDefault();
                    navigate('/#who-we-are');
                  }
                }}
                className="h-full flex items-center font-bold uppercase tracking-wider text-slate-700 hover:text-primary-600 transition-all border-b-[3px] border-transparent hover:border-primary-300 cursor-pointer whitespace-nowrap px-1.5"
              >
                WHO WE ARE
              </a>

              {/* LOGISTICS SERVICES Dropdown */}
              <div className="relative h-full flex items-center" ref={servicesRef}>
                <div 
                  className="flex items-center h-full"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                >
                  <NavLink
                    to="/logistics"
                    className={({ isActive }) => `h-full flex items-center gap-1 font-bold uppercase tracking-wider transition-all border-b-[3px] whitespace-nowrap px-1.5 ${
                      isActive || location.pathname.startsWith('/logistics') || location.pathname.startsWith('/services')
                        ? 'text-primary-600 border-accent-400 font-extrabold'
                        : 'text-slate-700 hover:text-primary-600 border-transparent hover:border-primary-300'
                    }`}
                  >
                    <span>LOGISTICS SERVICES</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-primary-600' : 'text-slate-400'}`} />
                  </NavLink>
                </div>

                {servicesDropdownOpen && (
                  <div 
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-[520px] bg-white rounded-b-2xl shadow-2xl border border-slate-200 border-t-[3px] border-t-accent-400 p-3 grid grid-cols-2 gap-2 z-50 animate-fadeIn -mt-px"
                  >
                    <div className="col-span-2 px-3 py-1.5 border-b border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                        Full-Spectrum Freight & Transport
                      </span>
                      <span className="text-[10px] font-bold text-primary-600">
                        Global Logistics
                      </span>
                    </div>

                    {logisticsServices.map((service) => (
                      <Link
                        key={service.id}
                        to="/logistics"
                        onClick={() => setServicesDropdownOpen(false)}
                        className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-primary-50/70 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-accent-400 group-hover:text-navy-950 transition-colors">
                          <Truck className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-slate-900 group-hover:text-primary-600 transition-colors truncate">
                            {service.title}
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                            {service.shortDesc}
                          </p>
                        </div>
                      </Link>
                    ))}

                    <div className="col-span-2 p-2 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between text-xs text-slate-600">
                      <span>Explore complete multimodal network</span>
                      <Link 
                        to="/logistics"
                        onClick={() => setServicesDropdownOpen(false)}
                        className="text-primary-600 font-bold hover:underline inline-flex items-center gap-1"
                      >
                        All Capabilities <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* ROUTE TOOLS & ESTIMATOR */}
              <a 
                href="#route-calculator"
                onClick={(e) => {
                  if (location.pathname !== '/') {
                    e.preventDefault();
                    navigate('/#route-calculator');
                  }
                }}
                className="h-full flex items-center font-bold uppercase tracking-wider text-slate-700 hover:text-primary-600 transition-all border-b-[3px] border-transparent hover:border-primary-300 cursor-pointer whitespace-nowrap px-1.5"
              >
                ROUTE TOOLS
              </a>

              <NavLink 
                to="/contact" 
                className={({ isActive }) => `h-full flex items-center font-bold uppercase tracking-wider transition-all border-b-[3px] whitespace-nowrap px-1.5 ${
                  isActive 
                    ? 'text-primary-600 border-accent-400 font-extrabold' 
                    : 'text-slate-700 hover:text-primary-600 border-transparent hover:border-primary-300'
                }`}
              >
                CONTACT US
              </NavLink>
            </nav>

            {/* Zone 3: Desktop Actions (Right) */}
            <div className="hidden lg:flex items-center justify-end shrink-0 gap-2.5 xl:gap-3 pl-3 border-l border-slate-200 z-10">
              <button
                onClick={onOpenSearch}
                aria-label="Search"
                className="p-2 text-slate-500 hover:text-primary-600 transition-colors cursor-pointer"
                title="Search logistics services (Ctrl+K)"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                onClick={() => onOpenQuote('Comprehensive Logistics')}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider text-navy-950 bg-accent-400 hover:bg-accent-300 active:bg-accent-500 transition-all shadow-sm whitespace-nowrap cursor-pointer border border-accent-500/40"
              >
                Request a Freight Quote
              </button>
            </div>

            {/* Mobile Actions Header Bar (< 1024px) */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
              <button
                onClick={onOpenSearch}
                className="p-2 text-slate-600 hover:text-primary-600 rounded-lg"
                aria-label="Search"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
              
              <button
                onClick={() => onOpenQuote('Comprehensive Logistics')}
                className="px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider bg-accent-400 hover:bg-accent-300 text-navy-950 shadow-xs"
              >
                Quote
              </button>

              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-slate-700 hover:text-slate-900 rounded-lg focus:outline-none cursor-pointer"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6 text-slate-800" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide-Over Menu (Height equals 100% dynamic viewport, pauses background scroll, 82% width) */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end h-[100dvh] max-h-[100dvh] overflow-hidden">
            
            {/* Backdrop: Touching dim backdrop closes menu and prevents touch-move scroll */}
            <div 
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
              onTouchMove={(e) => e.preventDefault()}
            />

            {/* Slide-over Drawer Panel */}
            <div className="relative w-[82%] sm:w-[360px] max-w-[360px] bg-white h-[100dvh] max-h-[100dvh] shadow-2xl flex flex-col justify-between z-10 overflow-hidden">
              
              {/* Drawer Top Header (Pinned at top) */}
              <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/90 shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent-400 border border-primary-500/20 flex items-center justify-center text-primary-700 shrink-0">
                    <Truck className="w-4.5 h-4.5 text-primary-700" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-extrabold text-sm text-navy-950 leading-tight">
                      AFRA <span className="text-primary-500">NATIONAL CO.</span>
                    </span>
                    <span className="text-[8px] uppercase tracking-wider font-semibold text-slate-400">
                      Freight & Logistics Services
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Middle: Scrollable navigation links */}
              <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-2">
                
                <div className="px-2 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  Main Navigation
                </div>

                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => `flex items-center justify-between p-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive ? 'bg-primary-50 text-primary-700 font-extrabold' : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Home className="w-4 h-4 text-slate-500" />
                    <span>HOME</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </NavLink>

                {/* Logistics Division Services */}
                <div className="pt-2">
                  <NavLink
                    to="/logistics"
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => `flex items-center justify-between p-3 rounded-xl transition-colors border ${
                      isActive ? 'bg-primary-50 border-primary-300 text-primary-700' : 'bg-slate-50 border-slate-200/80 text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Truck className="w-4.5 h-4.5 text-primary-600" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider">Logistics Services</div>
                        <div className="text-[10px] text-slate-500">Ocean, Air, Customs, Road, Storage & Project</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </NavLink>
                </div>

                {/* Quick Route Estimator */}
                <div className="pt-1">
                  <a
                    href="#route-calculator"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      if (location.pathname !== '/') navigate('/#route-calculator');
                    }}
                    className="flex items-center justify-between p-3 rounded-xl transition-colors border bg-slate-50 border-slate-200/80 text-slate-900 hover:bg-slate-100"
                  >
                    <div className="flex items-center gap-2.5">
                      <Calculator className="w-4.5 h-4.5 text-primary-500" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider">Route & Transit Tools</div>
                        <div className="text-[10px] text-slate-500">Instant transit time & equipment calculator</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>
                </div>

                <div className="pt-2 border-t border-slate-100"></div>

                <div className="px-2 py-1 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  Company Links
                </div>

                <a
                  href="#who-we-are"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (location.pathname !== '/') navigate('/#who-we-are');
                  }}
                  className="flex items-center justify-between p-2.5 rounded-xl text-slate-800 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider"
                >
                  <span>WHO WE ARE</span>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </a>

                <NavLink
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between p-2.5 rounded-xl text-slate-800 hover:bg-slate-50 text-xs font-bold uppercase tracking-wider"
                >
                  <span>CONTACT US</span>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </NavLink>
              </div>

              {/* Drawer Bottom Actions (Pinned at bottom of viewport) */}
              <div className="p-4 border-t border-slate-100 bg-slate-50/80 shrink-0 space-y-2 pb-6 sm:pb-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuote('Comprehensive Logistics');
                  }}
                  className="w-full py-3 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider text-navy-950 bg-accent-400 hover:bg-accent-300 text-center shadow-xs cursor-pointer"
                >
                  Request a Freight Quote
                </button>
                
                <a
                  href={`tel:${companyDetails.phone.replace(/[^0-9+]/g, '')}`}
                  className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-slate-800 bg-white border border-slate-200 text-center flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-primary-600" />
                  <span>Call Operations: {companyDetails.phone}</span>
                </a>
              </div>

            </div>
          </div>
        )}
      </header>

      {/* Floating Bottom Quick-Action Bar on Phones (< 640px) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-3 sm:hidden shadow-lg">
        <div className="grid grid-cols-4 items-center gap-1 text-center">
          <Link
            to="/"
            className="flex flex-col items-center justify-center py-1 text-slate-600 active:text-primary-700"
          >
            <Home className="w-5 h-5 mb-0.5 text-slate-500" />
            <span className="text-[10px] font-semibold">Home</span>
          </Link>

          <Link
            to="/logistics"
            className="flex flex-col items-center justify-center py-1 text-slate-600 active:text-primary-700"
          >
            <Truck className="w-5 h-5 mb-0.5 text-primary-600" />
            <span className="text-[10px] font-semibold">Services</span>
          </Link>

          <button
            onClick={() => onOpenQuote('Comprehensive Logistics')}
            className="flex flex-col items-center justify-center py-1 text-slate-600 active:text-primary-600"
          >
            <Calculator className="w-5 h-5 mb-0.5 text-accent-600" />
            <span className="text-[10px] font-semibold">Quote</span>
          </button>

          <a
            href={`tel:${companyDetails.phone.replace(/[^0-9+]/g, '')}`}
            className="flex flex-col items-center justify-center py-1 text-slate-600 active:text-primary-600"
          >
            <Phone className="w-5 h-5 mb-0.5 text-primary-600" />
            <span className="text-[10px] font-semibold">Contact</span>
          </a>
        </div>
      </div>
    </>
  );
}

