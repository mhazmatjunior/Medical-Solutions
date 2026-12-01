import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Building2, 
  Truck, 
  Ship, 
  Plane, 
  Warehouse, 
  FileCheck 
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { companyDetails } from '../data/servicesData';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [department, setDepartment] = useState('Ocean Freight');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    department: 'Ocean Freight',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const logisticsDesks = [
    'Ocean Freight',
    'Air Cargo & Charters',
    'Customs Brokerage',
    'Road Haulage',
    'Warehousing & Storage',
    'Project Cargo'
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* PAGE HERO */}
      <section className="relative pt-8 pb-14 bg-gradient-to-b from-navy-950 via-primary-950 to-navy-950 text-white overflow-hidden border-b-4 border-b-accent-400">
        <div className="absolute inset-0 bg-dot-pattern opacity-15 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-400/15 text-accent-300 text-xs font-extrabold tracking-widest uppercase border border-accent-400/40">
              <Truck className="w-3.5 h-3.5" />
              <span>AFRA NATIONAL OPERATIONS CONTACT</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Connect With Our Logistics & Operations Team
            </h1>
            <p className="text-slate-300 text-xs sm:text-base lg:text-lg leading-relaxed">
              Whether you are scheduling bulk ocean container shipments, chartering international air cargo, coordinating border customs clearance, or booking warehouse staging—our route directors are available 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Operations Headquarters & Logistics Center</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reach out directly to our dedicated freight operations desks or visit our regional logistics dispatch terminal.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft">
                <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Headquarters & Port Logistics Terminal:</strong>
                  <span>{companyDetails.headquarters}</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft">
                <Phone className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">General Logistics Inquiries:</strong>
                  <span>{companyDetails.phone}</span>
                  <span className="block text-xs text-slate-400 mt-0.5">Mon - Sat: 8:00 AM - 7:00 PM</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-accent-50 border border-accent-300 shadow-soft">
                <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-navy-950 block font-semibold">24/7 Urgent Freight & Dispatch Hotline:</strong>
                  <span className="text-primary-700 font-bold text-base">{companyDetails.emergencyHotline}</span>
                  <span className="block text-xs text-slate-600 mt-0.5">Round-the-clock live vessel and flight telematics</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-soft">
                <Mail className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Commercial RFP & Freight Submissions:</strong>
                  <span>{companyDetails.email}</span>
                </div>
              </div>
            </div>

            {/* Department Direct Desks */}
            <div className="border-t border-slate-200 pt-6 space-y-3">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                Direct Operational Desks:
              </span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5"><Ship className="w-3.5 h-3.5 text-primary-600" /> Ocean Lines</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">ocean@afranational.com</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5"><Plane className="w-3.5 h-3.5 text-primary-500" /> Air Cargo</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">air@afranational.com</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5"><FileCheck className="w-3.5 h-3.5 text-emerald-600" /> Customs Brokerage</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">customs@afranational.com</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-semibold text-slate-800 flex items-center gap-1.5"><Warehouse className="w-3.5 h-3.5 text-amber-600" /> Warehousing</div>
                  <div className="text-slate-500 text-[11px] mt-0.5">warehouse@afranational.com</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-soft">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Freight Request Dispatched</h3>
                <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you for contacting Afra National Co. Your inquiry regarding <span className="font-semibold text-primary-600">{department}</span> has been logged with highest operational priority. A route director will contact you promptly with rate specifications.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-primary-600 text-white rounded-xl text-xs font-semibold hover:bg-primary-700 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <span className="text-xs font-bold text-primary-600 uppercase tracking-wider block mb-1">
                    Direct Inquiry Form
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900">
                    Submit Freight & Logistics Specifications
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Provide your shipment profile to receive an official route proposal, tariff schedule, and customs checklist.
                  </p>
                </div>

                <div className="pt-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Select Relevant Service *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-medium">
                    {logisticsDesks.map((dep) => (
                      <button
                        type="button"
                        key={dep}
                        onClick={() => {
                          setDepartment(dep);
                          setFormData({ ...formData, department: dep });
                        }}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          department === dep
                            ? 'border-primary-600 bg-primary-50 text-primary-800 font-semibold'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {dep}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. David Henderson"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Corporate Entity *</label>
                    <input
                      required
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Apex Global Trade Ltd"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Corporate Work Email *</label>
                    <input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Direct Phone / WhatsApp *</label>
                    <input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Shipment Profile & Inquiry Details *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your shipment: origin port/city, destination, estimated container count or weight, commodity type, and target shipment date..."
                    className="w-full p-3.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 px-4 rounded-xl font-extrabold text-sm text-navy-950 bg-accent-400 hover:bg-accent-300 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Freight Proposal Request
                  </button>
                  <p className="text-center text-[11px] text-slate-400 mt-2">
                    Commercial data confidentiality guaranteed. Handled under corporate non-disclosure protocols.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}

