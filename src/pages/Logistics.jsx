import React, { useState } from 'react';
import { 
  Truck, 
  Ship, 
  Plane, 
  Warehouse, 
  FileCheck, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Globe2,
  Box,
  Layers,
  MapPin,
  Anchor,
  Compass,
  Calculator,
  Container,
  Cpu
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { logisticsServices, popularRoutes } from '../data/servicesData';

export default function Logistics({ onOpenQuote }) {
  const [calcTransport, setCalcTransport] = useState('ocean');
  const [cargoType, setCargoType] = useState('fcl');
  const [calcWeight, setCalcWeight] = useState('container');
  const [estimatedTransit, setEstimatedTransit] = useState('14 - 24 Days Maritime Vessel');

  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      
      {/* PAGE HERO */}
      <section className="relative pt-8 pb-14 bg-gradient-to-b from-primary-950 via-navy-900 to-navy-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/20 text-primary-300 text-xs font-bold tracking-widest uppercase border border-primary-500/30">
              <Truck className="w-3.5 h-3.5" />
              <span>AFRA NATIONAL LOGISTICS SOLUTIONS</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Integrated Freight Forwarding & Global Supply Chain Infrastructure
            </h1>

            <p className="text-xs sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal">
              A comprehensive logistics enterprise providing end-to-end maritime container shipping, scheduled international air cargo, licensed customs brokerage, nationwide road haulage, and high-capacity contract warehousing.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-4">
              <button
                onClick={() => onOpenQuote('Comprehensive Logistics')}
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm bg-primary-600 hover:bg-primary-500 active:bg-primary-700 transition-colors shadow-lg shadow-primary-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Request Freight Rate Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#services-breakdown"
                className="w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-xs sm:text-sm bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-colors text-center"
              >
                Explore 6 Core Service Lines
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6 CORE LOGISTICS SERVICES */}
      <section id="services-breakdown" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Global Transport Network"
          title="Multimodal Logistics Capabilities"
          description="Six dedicated operational branches engineered to move commercial cargo safely, optimize customs duties, and deliver with total milestone visibility."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {logisticsServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-soft hover:shadow-premium transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-slate-900 backdrop-blur-md shadow-xs">
                    {service.badge}
                  </span>
                  <div className="absolute bottom-3 left-4 text-white">
                    <span className="text-xs text-sky-400 font-semibold block uppercase tracking-wider">
                      {service.category}
                    </span>
                    <h3 className="text-lg font-bold">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 pt-3">
                    <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
                      Operational Highlights:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {service.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenQuote(service.title)}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold text-primary-700 bg-primary-50 hover:bg-primary-100/80 border border-primary-200/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Request Route & Rate Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE FREIGHT & TRANSIT ESTIMATOR */}
      <section id="estimator" className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-soft p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Form Left */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600 uppercase tracking-wider mb-1">
                  <Calculator className="w-3.5 h-3.5" /> Route Planner
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Freight Transit & Route Estimator
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm mt-1">
                  Configure your consignment profile to review projected routing schedules, handling modes, and customs support.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Mode of Transport</label>
                  <select
                    value={calcTransport}
                    onChange={(e) => {
                      setCalcTransport(e.target.value);
                      if (e.target.value === 'air') setEstimatedTransit('24 - 72 Hours Air Cargo');
                      if (e.target.value === 'road') setEstimatedTransit('2 - 5 Days Interstate Haulage');
                      if (e.target.value === 'ocean') setEstimatedTransit('14 - 24 Days Maritime Vessel');
                      if (e.target.value === 'storage') setEstimatedTransit('Immediate Staging & Dispatch');
                    }}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="ocean">Ocean Freight (FCL / LCL Container)</option>
                    <option value="air">Air Freight (Express Scheduled Cargo)</option>
                    <option value="road">Road Transport (FTL / LTL Trucking)</option>
                    <option value="storage">Warehousing & Storage Fulfillment</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Cargo Classification</label>
                  <select
                    value={cargoType}
                    onChange={(e) => setCargoType(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="fcl">Standard Commercial Goods & Dry Cargo</option>
                    <option value="consumer">Consumer Packaged Goods (FMCG) & Retail Stock</option>
                    <option value="machinery">Heavy Industrial Machinery & Equipment</option>
                    <option value="project">Oversized / Project Cargo Components</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Consignment Volume / Size</label>
                  <select
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(e.target.value)}
                    className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="pallet">LCL / Less-than-Truckload (1 - 10 Pallets)</option>
                    <option value="ftl">Full Truckload (FTL 24-Ton Trailer)</option>
                    <option value="container">Full 20ft / 40ft Standard Shipping Container</option>
                    <option value="multicontainer">Multiple Containers / Bulk Project Cargo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Customs Brokerage Protocol</label>
                  <input
                    type="text"
                    disabled
                    value="Licensed Border Clearance Included"
                    className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            {/* Output Right Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-primary-900 to-navy-950 text-white rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-primary-800/80 pb-4">
                <span className="text-xs font-semibold text-primary-300 uppercase tracking-wider">
                  Estimated Transit Profile
                </span>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-primary-600/50 text-white border border-primary-500/40">
                  Standard SLA
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {estimatedTransit.split(' ')[0]} {estimatedTransit.split(' ')[1]} {estimatedTransit.split(' ')[2]}
                </div>
                <div className="text-xs text-primary-200">
                  {estimatedTransit.split(' ').slice(3).join(' ') || 'Estimated Corridor Door-to-Door'}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-primary-800/80 pt-4 text-xs text-slate-200">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Documentation Support:</span>
                  <span className="font-semibold text-white">Full HS Code Pre-Clearance</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Cargo Telematics:</span>
                  <span className="font-semibold text-white">24/7 Milestone & GPS Tracking</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Demurrage Mitigation:</span>
                  <span className="font-semibold text-white">Guaranteed Port Staging SLA</span>
                </div>
              </div>

              <button
                onClick={() => onOpenQuote(`${calcTransport.toUpperCase()} (${estimatedTransit})`)}
                className="w-full py-3.5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-wider bg-white text-navy-950 hover:bg-slate-100 active:bg-slate-200 transition-all shadow-md text-center cursor-pointer"
              >
                Inquire For This Route
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* WAREHOUSING INFRASTRUCTURE CALLOUT */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            <div className="p-8 sm:p-12 lg:p-14 space-y-6 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/20 text-sky-400 text-xs font-bold tracking-widest uppercase border border-sky-500/30 w-fit">
                <Warehouse className="w-3.5 h-3.5" />
                <span>CONTRACT WAREHOUSING INFRASTRUCTURE</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                120,000+ m² of Scalable High-Bay Storage & Cross-Docking
              </h2>

              <p className="text-xs sm:text-base text-slate-300 leading-relaxed font-normal">
                Our warehousing hubs provide modern pallet racking, automated Warehouse Management System (WMS) barcode integration, 24/7 CCTV surveillance, and flexible contract space tailored to high-volume commercial goods.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="border-l-2 border-primary-500 pl-3">
                  <div className="text-xl sm:text-2xl font-bold text-white">120K+ m²</div>
                  <div className="text-xs text-slate-400">Total storage capacity</div>
                </div>
                <div className="border-l-2 border-primary-500 pl-3">
                  <div className="text-xl sm:text-2xl font-bold text-white">Real-Time</div>
                  <div className="text-xs text-slate-400">WMS Inventory Visibility</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenQuote('Warehousing & Storage')}
                  className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-primary-600 hover:bg-primary-500 text-white transition-colors shadow-md cursor-pointer"
                >
                  Request Warehousing Rate Card
                </button>
              </div>
            </div>

            <div className="relative min-h-[300px] lg:min-h-full">
              <img
                src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80"
                alt="Modern High-Bay Warehouse Facility"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-transparent to-transparent hidden lg:block"></div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
