import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Truck, Ship, Plane, Warehouse, FileCheck, ShieldCheck, Compass, Calculator } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logisticsServices, popularRoutes } from '../data/servicesData';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  // Flatten searchable entries focused strictly on Logistics
  const allItems = [
    ...logisticsServices.map(item => ({
      type: 'Freight Service',
      title: item.title,
      desc: item.shortDesc,
      path: '/logistics',
      icon: Truck,
      badge: item.badge
    })),
    ...popularRoutes.map(route => ({
      type: 'Freight Route',
      title: `${route.origin} → ${route.destination}`,
      desc: `Mode: ${route.mode} | Estimated Transit: ${route.estTransit} | ${route.equipment}`,
      path: '/#route-calculator',
      icon: Compass,
      badge: route.mode
    })),
    {
      type: 'Tool',
      title: 'Interactive Route & Transit Calculator',
      desc: 'Estimate transit times, equipment specifications, and customs protocols.',
      path: '/#route-calculator',
      icon: Calculator,
      badge: 'Interactive'
    },
    {
      type: 'Company',
      title: 'Who We Are — Corporate Logistics Overview',
      desc: 'Multimodal supply chain infrastructure, certifications, and group capabilities.',
      path: '/#who-we-are',
      icon: ShieldCheck,
      badge: 'About Us'
    },
    {
      type: 'Contact',
      title: 'Operations Desk & 24/7 Dispatch Hotline',
      desc: 'Direct contact with freight forwarding specialists and customs brokers.',
      path: '/contact',
      icon: Truck,
      badge: '24/7 Support'
    }
  ];

  const filtered = query.trim() === '' 
    ? allItems.slice(0, 6) 
    : allItems.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.desc.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      );

  const handleSelect = (path) => {
    onClose();
    if (path.startsWith('/#')) {
      navigate('/');
      setTimeout(() => {
        const id = path.replace('/#', '');
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      navigate(path);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-16 sm:pt-24 animate-fadeIn">
      <div 
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-100 overflow-hidden transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3 sm:p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ocean freight, air cargo, customs clearance, routes..."
            className="w-full text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3 divide-y divide-slate-50">
          {filtered.length > 0 ? (
            filtered.map((item, idx) => {
              const IconComponent = item.icon || Truck;
              return (
                <div
                  key={idx}
                  onClick={() => handleSelect(item.path)}
                  className="p-2.5 sm:p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-3 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary-700 group-hover:text-white transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-primary-700 transition-colors truncate">
                        {item.title}
                      </span>
                      <span className="text-[9px] uppercase px-1.5 py-0.5 rounded font-semibold bg-slate-100 text-slate-600">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-primary-600 shrink-0 mt-2 transition-colors" />
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-slate-400 text-xs sm:text-sm">
              No matching freight services or routes found. Try searching for "ocean", "air", "customs", or "warehousing".
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-[10px] sm:text-xs text-slate-500 flex items-center justify-between">
          <span>Afra National Co. Logistics Catalog</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
