/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { 
  Lock, Shield, Briefcase, Factory, Compass, RotateCcw, Ship, Globe, 
  Cpu, Settings, Database, Code, Calendar, Handshake, CheckCircle, 
  Award, Phone, MapPin, Mail, ArrowRight, ChevronDown, Check, 
  Terminal, ExternalLink, Star, FileText, CheckCircle2, AlertCircle, RefreshCw
} from 'lucide-react';

import { SERVICE_CATEGORIES, COMPANY_STATS, TESTIMONIALS } from './data';
import { Inquiry, ServiceDetail } from './types';
import InteractiveMap from './components/InteractiveMap';
import QuoteCalculator from './components/QuoteCalculator';
import InquiryTracker from './components/InquiryTracker';

// Helper component to safely load icons dynamically from 'lucide-react'
function DynamicIcon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) {
    return <Icons.HelpCircle className={className} />;
  }
  return <IconComponent className={className} />;
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'contracting' | 'importing' | 'technology'>('contracting');
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  
  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    serviceCategory: 'general',
    serviceRequired: '',
    message: ''
  });
  
  // Custom Status states
  const [formSuccess, setFormSuccess] = useState(false);
  const [newTrackingNumber, setNewTrackingNumber] = useState('');
  const [validationError, setValidationError] = useState('');
  const [notificationMsg, setNotificationMsg] = useState('');

  // Settle initial seed inquiries from localstorage or preseed state
  useEffect(() => {
    const raw = localStorage.getItem('sumon_inquiries');
    if (raw) {
      try {
        setInquiries(JSON.parse(raw));
      } catch (err) {
        seedInquiriesDefault();
      }
    } else {
      seedInquiriesDefault();
    }
  }, []);

  const seedInquiriesDefault = () => {
    const defaultSeed: Inquiry[] = [
      {
        id: 'seed-1',
        name: 'Lt. Col. Faruq Ahmed',
        company: 'Cantonment Planning Board, Dhaka',
        email: 'faruq.ahmed@civil-military.gov.bd',
        phone: '+8801711223344',
        serviceCategory: 'contracting',
        serviceRequired: 'CMTB Infrastructure',
        message: 'Requesting tender compliance logs for defense grade steel structures and supply schedules for Dhaka Cantonment development project block-B.',
        timestamp: '2026-06-14T11:45:00-07:00',
        status: 'Proposal Issued',
        trackingNumber: 'SE-2026-8092',
        estimatedCosts: 'BDT 85,00,000 - BDT 1,20,00,000',
        estimatedTime: '6 Months (Accelerated)'
      },
      {
        id: 'seed-2',
        name: 'Sardar Alamgir',
        company: 'Chittagong Textile Sourcing Hub',
        email: 'alamgir@ctgtrade.com',
        phone: '+8801819554433',
        serviceCategory: 'importing',
        serviceRequired: 'Product Sourcing from Turkey',
        message: 'Looking for a reliable import channel for Turkish specialized textile weaving machinery spindles with custom clearance validation via Chittagong Port.',
        timestamp: '2026-06-15T09:12:00-07:00',
        status: 'Assessing Sourcing Route',
        trackingNumber: 'SE-2026-2104',
        estimatedCosts: 'USD 14,000 - USD 18,500',
        estimatedTime: '22 - 28 Days (Ocean Route)'
      }
    ];
    localStorage.setItem('sumon_inquiries', JSON.stringify(defaultSeed));
    setInquiries(defaultSeed);
  };

  const handleRefreshInquiries = () => {
    const raw = localStorage.getItem('sumon_inquiries');
    if (raw) {
      setInquiries(JSON.parse(raw));
    }
  };

  const handleClearInquiries = () => {
    if (window.confirm("Are you sure you want to clear your local inquiry request log? This will reset history back to empty.")) {
      localStorage.setItem('sumon_inquiries', JSON.stringify([]));
      setInquiries([]);
    }
  };

  // Recieving quote calculator information
  const handleQuoteGenerated = (payload: {
    categoryName: string;
    subService: string;
    details: string;
    estTimeline: string;
    estCost: string;
  }) => {
    setFormData({
      name: formData.name, // Keep existing inputs if any
      company: formData.company,
      email: formData.email,
      phone: formData.phone,
      serviceCategory: payload.categoryName.toLowerCase(),
      serviceRequired: payload.subService,
      message: `${payload.details} Estimate timeline provided by the calculator is [${payload.estTimeline}] with a pricing guide of [${payload.estCost}].`
    });

    setNotificationMsg(`✅ Cost details for "${payload.subService}" have been prefilled into the Contact Form below! Please review and submit.`);
    
    // Automatically hide after 8 seconds
    setTimeout(() => {
      setNotificationMsg('');
    }, 8000);
  };

  // Form submission handling
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');

    // Quick validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.serviceRequired.trim()) {
      setValidationError('Please complete all standard fields: Name, Phone, Email, and Service Category.');
      return;
    }

    // Creating a fresh inquiry
    const randomID = Math.floor(1000 + Math.random() * 9000);
    const trackingNo = `SE-2026-${randomID}`;

    // Extracting estimates if present in form message
    let estCostVal = 'Pending evaluation';
    let estTimeVal = 'Standard timeline';

    if (formData.message.includes('Estimate timeline')) {
      const matchTime = formData.message.match(/\[(.*?)\]/g);
      if (matchTime && matchTime[0]) {
        estTimeVal = matchTime[0].replace(/[\[\]]/g, '');
      }
      if (matchTime && matchTime[1]) {
        estCostVal = matchTime[1].replace(/[\[\]]/g, '');
      }
    }

    const newInq: Inquiry = {
      id: `inq-${Date.now()}`,
      name: formData.name,
      company: formData.company || 'Private Entity',
      email: formData.email,
      phone: formData.phone,
      serviceCategory: formData.serviceCategory as any,
      serviceRequired: formData.serviceRequired,
      message: formData.message,
      timestamp: new Date().toISOString(),
      status: 'Received',
      trackingNumber: trackingNo,
      estimatedCosts: estCostVal,
      estimatedTime: estTimeVal
    };

    const currentInqs = [newInq, ...inquiries];
    localStorage.setItem('sumon_inquiries', JSON.stringify(currentInqs));
    setInquiries(currentInqs);

    setNewTrackingNumber(trackingNo);
    setFormSuccess(true);

    // Reset Form Fields (except contact info for convenience)
    setFormData(prev => ({
      ...prev,
      serviceRequired: '',
      message: ''
    }));

    // Auto close success modal/banner in 20 seconds, or let them click
  };

  return (
    <div className="min-h-screen bg-navy-50 font-sans text-navy-900 antialiased flex flex-col justify-between" id="root-landing">
      
      {/* 1. TOP PROMO BAR */}
      <div className="bg-navy-950 border-b border-navy-800 text-white py-2 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-gold-400 font-mono tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-450 animate-pulse" />
              LICENSED DGTB / CMTB CONTRACTOR (REG: #2019-SE)
            </span>
            <span className="hidden md:inline text-slate-400">|</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-gold-400" /> Dhaka, Bangladesh
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="text-slate-300">Hotline:</span>
            <a href="tel:+8801982780739" className="text-gold-400 hover:text-gold-300 font-bold hover:underline">
              +8801982780739
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER & NAVIGATION */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm" id="main-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Brand Logo */}
            <a href="#hero-section" className="flex items-center gap-3.5 group">
              <div className="relative flex items-center justify-center w-12 h-12 bg-navy-900 border border-gold-400/30 rounded-xl overflow-hidden group-hover:border-gold-400 transition-all shadow-md">
                <span className="absolute inset-0 bg-gradient-to-tr from-gold-600/10 to-transparent pointer-events-none" />
                <span className="font-display font-bold text-lg text-gold-400 -tracking-wider uppercase">SE</span>
              </div>
              <div>
                <h1 className="font-display font-bold text-lg leading-none tracking-tight text-navy-900 group-hover:text-gold-650 transition-colors uppercase">
                  Sumon Enterprise
                </h1>
                <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-0.5">
                  Global sourcing & contracting
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-wider uppercase text-navy-920">
              <a href="#about-section" className="hover:text-gold-600 transition-all">About Us</a>
              <a href="#services-section" className="hover:text-gold-600 transition-all">Our Services</a>
              <a href="#map-section" className="hover:text-gold-600 transition-all">Sourcing Network</a>
              <a href="#quotes-calculator" className="hover:text-gold-600 transition-all">Cost Estimator</a>
              <a href="#inquiry-track-section" className="hover:text-gold-600 transition-all">Inquiry Portal</a>
            </nav>

            {/* CTA action button */}
            <div className="flex items-center gap-3">
              <a 
                href="#contact-form-anchor"
                className="bg-navy-900 hover:bg-navy-800 text-gold-400 border border-gold-400/20 text-xs md:text-sm font-bold px-4 py-2.5 rounded-xl transition-all hover:border-gold-400/50 flex items-center gap-1.5"
              >
                Get a Quote <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>
      </header>

      {/* 3. HERO & PROPOSAL MODULE */}
      <section className="relative bg-navy-950 text-white overflow-hidden py-16 md:py-24 xl:py-28" id="hero-section">
        {/* Subtle high-end backdrop layout */}
        <div className="absolute inset-0 grid-pattern-dark opacity-15 pointer-events-none" />
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gold-400/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Content (7 Col) */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              
              {/* Highlight Tag */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs text-gold-250 font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                Trusted Government Contracting & Importing Since 2019
              </div>

              {/* Main Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-medium tracking-tight text-white leading-tight">
                Your Trusted Partner in <span className="text-gold-400 font-semibold">Contracting</span>, Global Imports & <span className="text-sky-300">Technology Solutions</span>
              </h2>

              {/* Subheadline */}
              <p className="text-navy-200 text-sm md:text-base leading-relaxed max-w-2xl font-light">
                Since 2019, Sumon Enterprise has delivered core excellence as a recognized DGTB and CMTB government licensing contractor. We connect global manufacturers directly with Bangladeshi infrastructure developers while providing robust, high-performance IT consulting.
              </p>

              {/* Statistics Quick Strip */}
              <div className="grid grid-cols-3 gap-4 py-2 border-y border-white/5 max-w-xl">
                <div>
                  <p className="text-xl md:text-2xl font-bold text-gold-400 font-display">2019</p>
                  <p className="text-[10px] text-navy-300 uppercase tracking-widest font-mono">ESTABLISHED RUN</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold text-gold-400 font-display">DGTB</p>
                  <p className="text-[10px] text-navy-300 uppercase tracking-widest font-mono">MILITARY COMPLIANT</p>
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-bold text-gold-400 font-display">5 &times;</p>
                  <p className="text-[10px] text-navy-300 uppercase tracking-widest font-mono">SOURCING NATIONS</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a 
                  href="#quotes-calculator" 
                  className="bg-gold-400 hover:bg-gold-500 text-navy-950 text-xs md:text-sm font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-gold-400/10 flex items-center gap-2 group cursor-pointer"
                >
                  Configure Custom Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <a 
                  href="#contact-form-anchor" 
                  className="bg-transparent hover:bg-white/5 text-white border border-white/20 text-xs md:text-sm font-semibold px-6 py-3.5 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  Contact Dhaka Desk
                </a>
              </div>

            </div>

            {/* Hero Right Decorative Feature Box (5 Col) */}
            <div className="lg:col-span-5 relative" id="hero-feature-pill">
              <div className="relative bg-navy-900 border border-navy-800 rounded-2xl p-6 md:p-8 overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-400/5 rounded-full blur-2xl" />
                
                <h3 className="text-base font-display font-medium text-gold-400 uppercase tracking-wider mb-4 border-b border-navy-800 pb-3">
                  🏢 Credentials Overview
                </h3>

                <ul className="space-y-4 text-xs md:text-sm text-navy-200">
                  <li className="flex items-start gap-3">
                    <div className="bg-gold-400/10 text-gold-400 p-1.5 rounded-lg mt-0.5">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">DGTB Approved Contractor</p>
                      <p className="text-xs text-navy-350 leading-relaxed mt-0.5">Vetted logistics partner carrying out high-compliance contracts for institutional and federal divisions.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="bg-gold-400/10 text-gold-400 p-1.5 rounded-lg mt-0.5">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Cantonment (CMTB) Certified</p>
                      <p className="text-xs text-navy-350 leading-relaxed mt-0.5">Specialized clearing and supply solutions within army cantonments, securing military border requirements with strict accuracy.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <div className="bg-sky-400/10 text-sky-450 p-1.5 rounded-lg mt-0.5">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Direct Sourcing Access</p>
                      <p className="text-xs text-navy-350 leading-relaxed mt-0.5">Immediate access to certified ISO manufacturing corridors across Turkey, China, Indonesia, and India.</p>
                    </div>
                  </li>
                </ul>

                <div className="bg-navy-950 p-3.5 rounded-xl border border-navy-850 text-xs mt-6 flex items-center justify-between text-navy-300">
                  <span>Targeted Clearance Status:</span>
                  <span className="text-emerald-400 font-mono font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> VETTED & ACTIVE
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. ABOUT US SECTION */}
      <section className="py-20 bg-white" id="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* About left details */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-600 font-bold block">OUR CORPORATE ODYSSEY</span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium text-navy-900 tracking-tight">
                  Bridging International Supply Infrastructures Since 2019
                </h3>
              </div>
              
              <div className="h-1 w-20 bg-gold-450" />

              <p className="text-sm md:text-base text-gray-650 leading-relaxed font-light">
                Sumon Enterprise operates with a straightforward motto: <strong>"Connecting Global Opportunities with Local Excellence."</strong> Grounded in the commercial heart of Dhaka at 19/1 North Brook Hall Road, Sutrapur, we have evolved from a niche trading operation into a major multi-faceted supply and technical contractor.
              </p>

              <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-3">
                <h4 className="text-sm font-semibold text-navy-900 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Operational Principles
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> Vetted Factory Origin Audits
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> Chittagong Customs Management
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> DGTB Military Security Alignment
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> Clear SLA Technology Delivery
                  </li>
                </ul>
              </div>

              <div className="flex gap-4 p-4 border border-gold-400/20 bg-gold-50/20 rounded-2xl items-center">
                <span className="text-3xl">🎯</span>
                <p className="text-xs text-gold-900 leading-normal">
                  Our strategic supply structures directly address procurement issues relative to delayed LCL shipments, customs holdups, and tech configuration failures.
                </p>
              </div>

            </div>

            {/* About right metrics/counters */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {COMPANY_STATS.map((stat) => (
                <div 
                  key={stat.id} 
                  className="bg-slate-50 hover:bg-slate-100/70 border border-gray-100 p-6 rounded-2xl hover:border-gold-400/40 transition-all text-center flex flex-col justify-between"
                >
                  <div className="text-gold-500 mx-auto bg-gold-405/10 p-3 rounded-xl inline-block mb-3">
                    <DynamicIcon name={stat.icon} className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <p className="text-3xl md:text-4xl font-display font-black text-navy-900">{stat.value}</p>
                    <h4 className="text-xs font-semibold text-navy-800 uppercase tracking-wider mt-1.5">
                      {stat.label}
                    </h4>
                    <p className="text-[11px] text-gray-400 mt-1 leading-normal">
                      {stat.description}
                    </p>
                  </div>
                </div>
              ))}

              {/* Full corporate statement card spanning */}
              <div className="col-span-1 sm:col-span-2 bg-navy-900 text-white rounded-2xl p-5 border border-navy-800 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gold-400/5 rounded-full blur-xl" />
                <p className="text-xs md:text-sm text-navy-200 italic leading-relaxed">
                  "By coupling strict military contracting frameworks (DGTB/CMTB) with open-market sourcing channels in China, Europe and Southeast Asia, Sumon Enterprise delivers guaranteed high-grade commodity supply directly into Dhaka structures on-time."
                </p>
                <div className="border-t border-navy-800 mt-4 pt-3 flex justify-between items-center text-[10px] text-navy-400">
                  <span>- Executive Board Statement</span>
                  <span>DHAKA HQ CONTRACTS OFFICE</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 5. SERVICES TABBED SECTION */}
      <section className="py-20 bg-slate-50 border-y border-gray-100" id="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-700 font-bold block">
              Core Capabilities
            </span>
            <h2 className="text-3xl font-display font-medium text-navy-900 tracking-tight">
              Bespoke Logistics, Contracting, & IT Solutions
            </h2>
            <div className="h-0.5 w-16 bg-gold-500 mx-auto" />
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              We leverage multi-domain expertise to operate efficiently across three major business pillars: Military government-grade physical contracting, complex multi-origin sourcing imports, and modern enterprise consulting.
            </p>
          </div>

          {/* Quick Pillars Tab Controls */}
          <div className="flex flex-col sm:flex-row justify-center max-w-2xl mx-auto mb-10 bg-white border border-gray-100 p-1.5 rounded-2xl shadow-sm gap-1">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex-1 text-center py-3 px-4 rounded-xl text-xs md:text-sm font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-navy-900 text-gold-400 shadow-md'
                    : 'text-navy-700 hover:bg-slate-50 hover:text-navy-900'
                }`}
              >
                {cat.id === 'contracting' ? '🏢 Contracting' : cat.id === 'importing' ? '🚢 Global Imports' : '🔌 Technology'}
              </button>
            ))}
          </div>

          {/* Core active service display */}
          {SERVICE_CATEGORIES.map((category) => {
            if (category.id !== activeCategory) return null;
            return (
              <div key={category.id} className="space-y-8 animate-fadeIn">
                
                {/* Heading details */}
                <div className="bg-navy-900 text-white p-6 md:p-8 rounded-3xl border border-navy-800 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-xl">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
                  <div className="space-y-2 max-w-2xl">
                    <p className="text-xs font-mono text-gold-400 uppercase tracking-widest font-semibold">{category.tagline}</p>
                    <h3 className="text-xl md:text-2xl font-display font-medium text-white">{category.title}</h3>
                    <p className="text-xs md:text-sm text-navy-200 leading-relaxed font-light">{category.description}</p>
                  </div>
                  <div>
                    <a
                      href="#quotes-calculator"
                      className="inline-block bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold text-xs md:text-sm py-3 px-5 rounded-xl transition-all shadow-md cursor-pointer whitespace-nowrap"
                    >
                      Cost Calculations
                    </a>
                  </div>
                </div>

                {/* Sub Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {category.services.map((subService) => (
                    <div 
                      key={subService.id}
                      className="bg-white border border-gray-100 p-6 rounded-2xl hover:drop-shadow-md hover:border-gold-400/20 transition-all flex flex-col justify-between"
                    >
                      <div>
                        {/* Header */}
                        <div className="flex items-center gap-3.5 mb-4">
                          <div className="bg-navy-50 text-navy-900 p-2.5 rounded-xl border border-slate-100">
                            <DynamicIcon name={subService.icon} className="w-5 h-5 text-navy-700" />
                          </div>
                          <h4 className="text-base font-display font-semibold text-navy-900">
                            {subService.title}
                          </h4>
                        </div>

                        {/* Description */}
                        <p className="text-xs text-gray-500 leading-relaxed mb-4">
                          {subService.description}
                        </p>
                      </div>

                      {/* Bullet list items */}
                      <div className="border-t border-slate-50 pt-4 mt-auto">
                        <p className="text-[10px] font-mono uppercase tracking-widest text-navy-400 mb-2 font-bold">Standard Features Included</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-gray-600">
                          {subService.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-1.5">
                              <span className="w-1 h-1 rounded-full bg-gold-500 flex-shrink-0" />
                              <span className="truncate">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* 6. GLOBAL SOURCING VECTORS & INTERACTIVE SVG MAP */}
      <section className="py-20 bg-navy-950 text-white relative" id="map-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold block">
              Sourcing Logistical Map
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-medium tracking-tight text-white">
              Sourcing Corridors & Global Supply Maps
            </h2>
            <div className="h-0.5 w-12 bg-gold-400 mx-auto" />
            <p className="text-xs sm:text-sm text-navy-200 font-light max-w-xl mx-auto leading-relaxed">
              We manage supply loops targeting origin quality audits on-site and coordinate freight handling through Benapole railway lanes and Chittagong sea terminals.
            </p>
          </div>

          {/* Dynamic Map Component */}
          <InteractiveMap />

        </div>
      </section>

      {/* 7. VALUE-ADD CALCULATOR MODULE */}
      <section className="py-20 bg-white" id="calculator-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-600 font-bold block">
              Automated Pricing Assessment
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-medium text-navy-900 tracking-tight">
              Pre-Bid Sourcing Cost Planner
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light">
              Answer 3 brief questions below to generate direct transport fee brackets and compliance estimations instantly.
            </p>
          </div>

          <QuoteCalculator onQuoteGenerated={handleQuoteGenerated} />

        </div>
      </section>

      {/* 8. CLIENT TRUST & TESTIMONIALS */}
      <section className="py-20 bg-slate-50 border-y border-gray-100" id="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-gold-750 font-bold block">TESTIMONIALS</span>
            <h3 className="text-2xl font-display font-medium text-navy-900">
              Institutional Trust & Reviews
            </h3>
            <p className="text-xs text-gray-500">Read verified statements from defense, commercial, and trade stakeholders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((test) => (
              <div 
                key={test.id} 
                className="bg-white border border-gray-100 p-6 rounded-2xl relative flex flex-col justify-between shadow-sm hover:drop-shadow-sm transition-all"
              >
                <div>
                  {/* Rating Stars SVG */}
                  <div className="flex gap-1.5 mb-4 text-gold-500">
                    {[1,2,3,4,5].map((s) => (
                      <Star key={s} className="w-4 h-4 fill-gold-500 stroke-gold-500" />
                    ))}
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed italic mb-6">
                    "{test.quote}"
                  </p>
                </div>

                <div className="border-t border-slate-50 pt-4 mt-auto">
                  <h4 className="text-xs font-bold text-navy-900 font-display">
                    {test.author}
                  </h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mt-0.5">
                    {test.role}
                  </p>
                  <p className="text-[9px] text-navy-600 font-mono mt-0.5">
                    📍 {test.location} / Bangladesh
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. SUBMITTED ACCOUNT LEDGER / SIMULATOR TRACK PANEL */}
      <section className="py-20 bg-navy-950 text-white" id="inquiry-track-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InquiryTracker 
            inquiries={inquiries} 
            onRefresh={handleRefreshInquiries} 
            onClear={handleClearInquiries} 
          />
        </div>
      </section>

      {/* 10. CONTACT DETAILS & COMPREHENSIVE SUBMIT FORM */}
      <section className="py-20 bg-white" id="contact-form-anchor">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact Information (5 Col) */}
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
              
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-600 font-bold block">
                  CONTACT CORPORATE DESK
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-navy-900">
                  Ready to Start Sourcing? Get In Touch
                </h2>
                <p className="text-xs text-gray-500 leading-relaxed font-light">
                  Liaison directly with our Dhaka sutrapur bidding managers. We provide quick feasibility responses regarding licensing parameters or sourcing estimates.
                </p>
              </div>

              <div className="h-0.5 w-16 bg-gold-450" />

              {/* Direct details card */}
              <div className="space-y-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl">
                
                <div className="flex gap-4 items-start">
                  <div className="bg-navy-900 text-gold-400 p-2 rounded-xl mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-navy-900 uppercase tracking-wider">Corporate Address</h4>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                      Sumon Enterprise<br />
                      19/1 North Brook Hall Road, Sutrapur,<br />
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-navy-900 text-gold-400 p-2 rounded-xl mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-navy-900 uppercase tracking-wider">Direct Liaison Lines</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Phone/WhatsApp: <a href="tel:+8801982780739" className="text-gold-650 hover:underline font-semibold">+8801982780739</a>
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Operating Hours: Sat to Thu (09:00 - 18:00 BST)</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-navy-900 text-gold-400 p-2 rounded-xl mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-navy-900 uppercase tracking-wider">Email Correspondence</h4>
                    <p className="text-xs text-gray-600 mt-1 font-mono">
                      inquiry@sumonenterprise.com
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Direct Bid Room Queue</p>
                  </div>
                </div>

              </div>

              {/* Sourcing credentials badge */}
              <div className="p-4 bg-navy-50 text-navy-800 rounded-2xl border border-navy-100 text-xs leading-relaxed space-y-2">
                <p className="font-semibold text-navy-900 flex items-center gap-1.5">
                  🛡️ Integrity Assurance Guarantee
                </p>
                <p className="text-gray-600 text-[11px]">
                  All tenders conform with local Bangladeshi logistics audit acts. Imported items undergo origin QA checks at Guangzhou, Istanbul, or Kolkata before shipping.
                </p>
              </div>

            </div>

            {/* Contact Form (7 Col) */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-100 rounded-3xl p-6 md:p-8 relative">
              
              {/* Notification Banner */}
              {notificationMsg && (
                <div className="mb-6 p-4 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 rounded-xl flex items-start gap-2.5 text-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <p>{notificationMsg}</p>
                </div>
              )}

              {/* Success Overlay or Message */}
              {formSuccess ? (
                <div className="p-8 text-center space-y-6 bg-white border border-gray-150 rounded-2xl">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl">
                    ✓
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-bold text-navy-900">Bid Proposal Transmitted</h3>
                    <p className="text-xs text-gray-500">
                      Your commercial query was generated. Our Dhaka desk will review and compile logistics rates.
                    </p>
                  </div>
                  
                  <div className="bg-navy-950 text-white p-4 rounded-xl border border-navy-900 font-mono text-xs">
                    <p className="text-navy-400 uppercase text-[9px] tracking-wider mb-1">YOUR TRACKING NUMBER (SAVE THIS)</p>
                    <p className="text-gold-400 text-lg font-bold">{newTrackingNumber}</p>
                  </div>

                  <div className="pt-2">
                    <p className="text-[11px] text-gray-400 mb-4">
                      Check your active logs in the <strong>"Sourcing & Tender Assessment Portal"</strong> directly integrated above!
                    </p>
                    <button
                      onClick={() => {
                        setFormSuccess(false);
                        setNewTrackingNumber('');
                      }}
                      className="inline-block bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-all cursor-pointer"
                    >
                      Submit Another Query
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <h3 className="text-lg font-display font-semibold text-navy-900 mb-2">
                    Submit Proposal Specifications
                  </h3>

                  {validationError && (
                    <div className="p-3.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-xl flex items-center gap-2 text-xs">
                      <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                      <span>{validationError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Contact Person Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormFormData('name', e.target.value)}
                        placeholder="e.g. Shamim Reza"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 placeholder:text-gray-300 focus:outline-none focus:border-gold-400"
                      />
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormFormData('company', e.target.value)}
                        placeholder="e.g. Dhaka Trading House"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 placeholder:text-gray-300 focus:outline-none focus:border-gold-400"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormFormData('email', e.target.value)}
                        placeholder="e.g. shamim@domain.com"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 placeholder:text-gray-300 focus:outline-none focus:border-gold-400"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormFormData('phone', e.target.value)}
                        placeholder="e.g. +88019xxxxxxxx"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 placeholder:text-gray-300 focus:outline-none focus:border-gold-400"
                      />
                    </div>

                  </div>

                  {/* Service selector */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Service Category
                      </label>
                      <select
                        value={formData.serviceCategory}
                        onChange={(e) => setFormFormData('serviceCategory', e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 focus:outline-none focus:border-gold-400"
                      >
                        <option value="general">💼 General Sourcing Consultation</option>
                        <option value="contracting">🏢 DGTB / CMTB Contracting</option>
                        <option value="importing">🚢 Sourcing & Freight Logistics</option>
                        <option value="technology">🔌 Tech transformation & Consulting</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Service / Product Required <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.serviceRequired}
                        onChange={(e) => setFormFormData('serviceRequired', e.target.value)}
                        placeholder="e.g. China HVAC Sourcing or DGTB Permit"
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-navy-900 placeholder:text-gray-300 focus:outline-none focus:border-gold-400"
                      />
                    </div>

                  </div>

                  {/* Message details */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Proposal Details / Sourcing Volume Specifications
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormFormData('message', e.target.value)}
                      placeholder="Specify your technical dimensions, expected LCL cargo size, military clearances, or target budget constraints..."
                      className="w-full bg-white border border-gray-200 rounded-xl p-3.5 text-xs text-navy-900 placeholder:text-gray-400 focus:outline-none focus:border-gold-400 leading-normal"
                    />
                  </div>

                  <div className="p-3 bg-navy-900 text-white rounded-xl text-[10px] leading-relaxed flex items-center gap-2 font-mono">
                    <span className="text-gold-400">⚡ Note:</span>
                    <span>Submitting instantly synchronizes your browser's private local state, deploying active cargo-run trackers immediately.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold py-3.5 px-4 rounded-xl transition-all shadow-md hover:shadow-gold-500/25 flex items-center justify-center gap-2 cursor-pointer group uppercase text-xs md:text-sm tracking-wide"
                  >
                    <span>Submit Official RFP Specification</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* Helper trigger setter */}
      {/* 20. FOOTER ACCORDIAN & LINKS */}
      <footer className="bg-navy-950 text-white border-t border-navy-850 pt-16 pb-8" id="footer-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
            
            {/* Left Block */}
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 bg-navy-900 border border-gold-450/40 rounded-xl overflow-hidden">
                  <span className="font-display font-bold text-base text-gold-400">SE</span>
                </div>
                <h3 className="font-display font-medium text-lg text-white uppercase">Sumon Enterprise</h3>
              </div>
              <p className="text-xs text-navy-300 leading-relaxed font-light">
                Operating since 2019 as a trusted contracting entity and trade brokerage, connecting physical opportunities back to local fields in Bangladesh.
              </p>
              <div className="font-mono text-[10px] text-navy-450 uppercase space-y-1">
                <p>📍 Sutrapur, Dhaka, Bangladesh</p>
                <p>📞 +8801982780739</p>
                <p>📩 inquiry@sumonenterprise.com</p>
              </div>
            </div>

            {/* Middle Services Quick list */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                Operational Portals
              </h4>
              <ul className="text-xs space-y-2 text-navy-300">
                <li>
                  <a href="#services-section" className="hover:text-gold-400 transition-colors">🏢 DGTB Contracting Operations</a>
                </li>
                <li>
                  <a href="#services-section" className="hover:text-gold-400 transition-colors">🛡️ Cantonment CMTB Supplies</a>
                </li>
                <li>
                  <a href="#map-section" className="hover:text-gold-400 transition-colors">🚢 Sourcing from China, Turkey & India</a>
                </li>
                <li>
                  <a href="#services-section" className="hover:text-gold-400 transition-colors">🔌 SLA Business Technology Integration</a>
                </li>
              </ul>
            </div>

            {/* Quick Sourcing Index and target keywords for SEO */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                Sourcing Port-of-Call List
              </h4>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  China Imports
                </span>
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  Turkey Sourcing
                </span>
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  India Land Ports
                </span>
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  Indonesia Minerals
                </span>
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  Benapole Transit
                </span>
                <span className="bg-navy-900 border border-navy-800 text-navy-200 py-1 px-2 rounded hover:border-gold-550 transition-all">
                  Chittagong Maritime
                </span>
              </div>
              <div className="pt-2 border-t border-navy-900">
                <p className="text-[9px] text-navy-450 leading-normal uppercase font-mono">
                  Sourcing SEO: DGTB Contractor Bangladesh • CMTB Contractor Bangladesh • Sourcing Technology Solutions Bangladesh • India Sourcing Benapole • Turkey Imports Dhaka • Business Consulting Sutrapur
                </p>
              </div>
            </div>

          </div>

          {/* Core copyright footer info */}
          <div className="border-t border-navy-850 pt-8 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-navy-400 gap-4">
            <p>
              Copyright &copy; 2026 Sumon Enterprise. All rights reservd. Established 2019 in Dhaka.
            </p>
            <div className="flex gap-4">
              <a href="#about-section" className="hover:text-gold-450 transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#calculator-section" className="hover:text-gold-450 transition-colors">Terms of Trade Sourcing</a>
              <span>•</span>
              <a href="#root-landing" className="text-gold-400 hover:underline">Scroll to Top ↑</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );

  // Helper State Mutator inside core JSX context
  function setFormFormData(field: string, val: string) {
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  }
}
