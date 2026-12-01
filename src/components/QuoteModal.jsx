import React, { useState } from 'react';
import { X, CheckCircle2, Send, Building2, User, Mail, Phone, Calendar, FileText, Truck, MapPin, Box, ArrowRight } from 'lucide-react';

export default function QuoteModal({ isOpen, onClose, initialDepartment = 'Ocean Freight' }) {
  const [freightType, setFreightType] = useState(initialDepartment);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    freightType: initialDepartment,
    origin: '',
    destination: '',
    cargoDetails: '',
    shipmentTiming: 'Standard (Within 1-2 weeks)',
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const freightOptions = [
    { id: 'Ocean Freight', label: 'Ocean Freight (FCL / LCL)' },
    { id: 'Air Freight', label: 'Air Freight & Express Cargo' },
    { id: 'Customs Clearance', label: 'Customs Brokerage' },
    { id: 'Road Transportation', label: 'Road Haulage (FTL / LTL)' },
    { id: 'Warehousing & Storage', label: 'Contract Warehousing' },
    { id: 'Project Cargo', label: 'Project Cargo & Heavy Lift' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white rounded-2xl shadow-2xl max-w-xl w-full border border-slate-100 overflow-hidden transform transition-all max-h-[96vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-navy-950 via-primary-950 to-navy-900 px-5 sm:px-6 py-4 sm:py-5 text-white relative shrink-0 border-b-4 border-b-accent-400">
          <button 
            onClick={resetAndClose}
            className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-accent-400/15 text-accent-300 text-[10px] sm:text-xs font-bold mb-1 border border-accent-400/40">
            <Truck className="w-3.5 h-3.5" />
            <span>Commercial Freight RFP Desk</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight">Request a Freight & Logistics Rate</h3>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Get an itemized commercial proposal from our route operations desk within 2 business hours.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center space-y-4 overflow-y-auto">
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900">Freight Request Received</h4>
            <p className="text-slate-600 max-w-md mx-auto text-xs sm:text-sm leading-relaxed">
              Thank you, <span className="font-semibold text-slate-800">{formData.name || 'Valued Partner'}</span>. Your rate request for <span className="font-semibold text-primary-600">{freightType}</span> has been routed to our route management desk. A dedicated freight director will deliver your tariff proposal shortly.
            </p>
            <div className="bg-slate-50 p-3 sm:p-4 rounded-xl border border-slate-200/80 text-[11px] sm:text-xs text-slate-600 text-left space-y-1.5">
              <div><strong>Reference ID:</strong> AFRA-LOG-{Math.floor(100000 + Math.random() * 900000)}</div>
              <div><strong>Service Line:</strong> {freightType}</div>
              {formData.origin && formData.destination && (
                <div><strong>Corridor:</strong> {formData.origin} &rarr; {formData.destination}</div>
              )}
              <div><strong>Response SLA:</strong> Under 2 business hours (Direct Account Manager assigned)</div>
            </div>
            <button
              onClick={resetAndClose}
              className="mt-4 px-6 py-2.5 bg-primary-600 text-white rounded-xl font-medium text-xs sm:text-sm hover:bg-primary-700 transition-colors shadow-sm cursor-pointer"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4 overflow-y-auto">
            
            {/* Service Selection */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                1. Select Freight or Logistics Service *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium">
                {freightOptions.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => {
                      setFreightType(item.id);
                      setFormData({ ...formData, freightType: item.id });
                    }}
                    className={`p-2 rounded-lg border text-left transition-all ${
                      freightType === item.id
                        ? 'border-primary-600 bg-primary-50 text-primary-800 font-semibold shadow-xs'
                        : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Origin & Destination */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Origin Port / City</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={formData.origin}
                    onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                    placeholder="e.g. Shanghai Port / Factory City"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Destination Port / City</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    placeholder="e.g. Regional Seaport / Warehouse"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>

            {/* Cargo / Shipment Details */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Cargo Details & Estimated Volume</label>
              <div className="relative">
                <Box className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={formData.cargoDetails}
                  onChange={(e) => setFormData({ ...formData, cargoDetails: e.target.value })}
                  placeholder="e.g. 2 x 40ft HC Containers, 4,500 kg machinery, or 20 Pallets"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. David Henderson"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Corporate Entity *</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    required
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apex Global Trade Ltd"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Direct Phone *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>

            {/* Timing */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Target Shipment Timing</label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <select
                  value={formData.shipmentTiming}
                  onChange={(e) => setFormData({ ...formData, shipmentTiming: e.target.value })}
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option>Immediate / Next Available Vessel or Flight (Within 48-72h)</option>
                  <option>Standard (Within 1-2 weeks)</option>
                  <option>Future Scheduled Project / Seasonal Volume</option>
                  <option>Annual Recurring Freight Contract / SLA</option>
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Special Requirements or Notes (Optional)</label>
              <textarea
                rows="2"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Mention customs clearance requirements, hazardous cargo class, temperature needs, or special crane loading..."
                className="w-full p-2.5 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3 px-4 bg-accent-400 hover:bg-accent-300 text-navy-950 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Submit Freight Rate Request</span>
                <Send className="w-4 h-4" />
              </button>
              <p className="text-[10px] text-slate-400 text-center mt-2">
                Afra National Co. guarantees commercial quote confidentiality and strict non-disclosure.
              </p>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}

