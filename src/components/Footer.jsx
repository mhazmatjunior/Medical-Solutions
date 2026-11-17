import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowUp, 
  CheckCircle2, 
  Send,
  Truck,
  Ship,
  Plane,
  Warehouse,
  FileCheck,
  Compass
} from 'lucide-react';
import { companyDetails } from '../data/servicesData';

export default function Footer({ onOpenQuote }) {
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-slate-300 relative border-t border-navy-800/80 pt-12 sm:pt-16 pb-24 sm:pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-navy-800">
          
          {/* Col 1: Brand & Logistics Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-sky-500 flex items-center justify-center text-white shadow-md">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white">
                Afra National <span className="text-primary-400">Co.</span>
              </span>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Global logistics solutions and multimodal freight infrastructure. Delivering end-to-end maritime container shipping, express air cargo, licensed customs clearance, inland fleet haulage, and scalable contract warehousing worldwide.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Licensed Customs Brokerage & Border Clearance</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>ISO 9001:2015 Quality Management Systems</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0" />
                <span>IATA Cargo Agent & FIATA Compliant Standards</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="pt-3">
              <span className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Trade & Freight Route Insights
              </span>
              {subscribed ? (
                <div className="flex items-center gap-2 text-sky-400 text-xs font-medium bg-sky-950/40 border border-sky-800/50 p-2.5 rounded-xl">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Subscribed! You will receive our monthly global trade and tariff briefings.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter corporate email..."
                    className="bg-navy-900 border border-navy-700/80 rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 w-full"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="bg-primary-600 hover:bg-primary-500 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Col 2: Core Freight Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-primary-400" /> Freight Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/logistics" className="hover:text-white transition-colors">Ocean Freight (FCL & LCL)</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Air Freight & Charters</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Licensed Customs Clearance</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Inland Road Haulage</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Contract Warehousing</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Project Cargo & Heavy Lift</Link></li>
            </ul>
          </div>

          {/* Col 3: Capabilities & Trade Corridors */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-primary-400" /> Capabilities & Tools
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="/#route-calculator" className="hover:text-white transition-colors">Route & Transit Calculator</a></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Multimodal Solutions</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Port-to-Door Drayage</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">Bonded Yard Storage</Link></li>
              <li><Link to="/logistics" className="hover:text-white transition-colors">HS Code Tariff Advisory</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Dedicated Account SLA</Link></li>
            </ul>
          </div>

          {/* Col 4: Corporate Headquarters & 24/7 Operations */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              24/7 Operations Desk
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                <span>{companyDetails.headquarters}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-white font-medium">{companyDetails.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                <span>{companyDetails.email}</span>
              </div>
              <div className="p-3 rounded-xl bg-navy-900 border border-navy-800 space-y-1">
                <span className="text-[11px] font-semibold text-primary-300 block">24/7 Urgent Dispatch Hotline:</span>
                <span className="text-sm font-bold text-white block">{companyDetails.emergencyHotline}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenQuote('Comprehensive Logistics')}
              className="w-full mt-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-primary-600 hover:bg-primary-500 text-white transition-colors text-center cursor-pointer"
            >
              Request Commercial Freight Quote
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {companyDetails.name}. All global rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <span className="hover:text-slate-200 cursor-pointer transition-colors">Trade Compliance</span>
            <span className="hover:text-slate-200 cursor-pointer transition-colors">Terms of Carriage</span>
            <span className="hover:text-slate-200 cursor-pointer transition-colors">Quality Assurance</span>
            <button 
              onClick={scrollToTop} 
              aria-label="Scroll to top"
              className="p-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-slate-300 hover:text-white transition-colors ml-1 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
