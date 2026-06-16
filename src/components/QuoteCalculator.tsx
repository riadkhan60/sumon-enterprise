/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ServiceCategory } from '../types';
import { SOURCING_COUNTRIES } from '../data';
import { Calculator, ShieldCheck, Check, Clock, TrendingUp, HelpCircle, ArrowRight, CornerDownRight, RefreshCw } from 'lucide-react';

interface QuoteCalculatorProps {
  onQuoteGenerated: (payload: {
    categoryName: string;
    subService: string;
    details: string;
    estTimeline: string;
    estCost: string;
  }) => void;
}

export default function QuoteCalculator({ onQuoteGenerated }: QuoteCalculatorProps) {
  const [activeTab, setActiveTab] = useState<'contracting' | 'importing' | 'technology'>('contracting');
  
  // Contracting States
  const [contractType, setContractType] = useState('DGTB Contracting');
  const [projectSize, setProjectSize] = useState('Medium Enterprise'); // Small, Medium, Large Cantonment
  const [priority, setPriority] = useState('Standard (6-12 Mo)'); // Express, Urgent, Standard

  // Importing States
  const [origin, setOrigin] = useState('China');
  const [cargoType, setCargoType] = useState('Construction Machinery');
  const [volume, setVolume] = useState('20ft Container (FCL)'); // LCL, 20ft FCL, 40ft FCL

  // Technology States
  const [techScope, setTechScope] = useState('Digital Transformation');
  const [enterpriseScale, setEnterpriseScale] = useState('Medium Business'); // Small, Medium, Large Enterprise

  const [hasCalculated, setHasCalculated] = useState(false);
  const [isTransferring, setIsTransferring] = useState(false);

  // Simple reactive computation formulas for mock bids
  const computeQuote = () => {
    let priceRange = '';
    let timeline = '';
    let complianceLabel = 'Standard Regulatory Inspection';
    let logisticsRisk = 'Low';

    if (activeTab === 'contracting') {
      timeline = priority.includes('Express') ? '3-5 Months (Accelerated)' : '6-9 Months (Standard Tier)';
      complianceLabel = 'High Security Clearance (DGTB/CMTB Approved)';
      logisticsRisk = projectSize === 'Large Cantonment/Military' ? 'High Security Audited' : 'Standard Civil Compliance';
      
      if (projectSize === 'Small Sourcing Office') {
        priceRange = 'BDT 8,00,000 - BDT 15,00,000';
      } else if (projectSize === 'Medium Enterprise') {
        priceRange = 'BDT 25,00,000 - BDT 50,00,000';
      } else {
        priceRange = 'BDT 75,00,000 - BDT 2,50,00,000 (Subject to DGTB/CMTB tenders)';
      }
    } 
    else if (activeTab === 'importing') {
      const isOcean = origin === 'China' || origin === 'Turkey' || origin === 'Indonesia';
      const transitDays = origin === 'India' ? '4-7 Days (Cross Border railway)' : '14-25 Days (Ocean Route + CG Chittagong clearance)';
      timeline = transitDays;
      complianceLabel = 'Customs Port Assessment (FOB/CIF Managed)';
      logisticsRisk = volume.includes('40ft') ? 'Ocean Freight Standard Clearance' : 'Consolidated LCL Routing';

      let baseMultiplier = 1;
      if (origin === 'Turkey') baseMultiplier = 1.6;
      if (origin === 'Indonesia') baseMultiplier = 1.3;
      if (origin === 'China') baseMultiplier = 1.1;
      if (origin === 'India') baseMultiplier = 0.8;

      if (volume.includes('LCL')) {
        priceRange = `USD 2,500 - USD 5,500 (Approx BDT ${Math.round(2500 * 123).toLocaleString()} - BDT ${Math.round(5500 * 123).toLocaleString()})`;
      } else if (volume.includes('20ft')) {
        priceRange = `USD ${Math.round(7000 * baseMultiplier)} - USD ${Math.round(11000 * baseMultiplier)} (Approx BDT ${Math.round(7000 * baseMultiplier * 123).toLocaleString()} - BDT ${Math.round(11000 * baseMultiplier * 123).toLocaleString()})`;
      } else {
        priceRange = `USD ${Math.round(13000 * baseMultiplier)} - USD ${Math.round(19500 * baseMultiplier)} (Approx BDT ${Math.round(13000 * baseMultiplier * 123).toLocaleString()} - BDT ${Math.round(19500 * baseMultiplier * 123).toLocaleString()})`;
      }
    } 
    else {
      timeline = '6 - 12 Weeks';
      complianceLabel = 'SLA Technical Maintenance Provided';
      logisticsRisk = 'Low Deployment Risk';

      if (enterpriseScale === 'Startup/Small Office') {
        priceRange = 'BDT 3,50,000 - BDT 6,00,000';
      } else if (enterpriseScale === 'Medium Business') {
        priceRange = 'BDT 10,00,000 - BDT 22,00,000';
      } else {
        priceRange = 'BDT 35,00,000+ (Custom scalable Cloud ERP integrations)';
      }
    }

    return {
      priceRange,
      timeline,
      complianceLabel,
      logisticsRisk
    };
  };

  const currentResult = computeQuote();

  const handleApplyToForm = () => {
    setIsTransferring(true);
    let detailsStr = '';
    
    if (activeTab === 'contracting') {
      detailsStr = `Requesting immediate assessment for [${contractType}]. Project Scale: ${projectSize}. Required Timeline: ${priority}. Compliance Tier required: ${currentResult.complianceLabel}.`;
    } else if (activeTab === 'importing') {
      detailsStr = `Sourcing inquiry from [${origin}] for commodity [${cargoType}]. Sourcing volume unit: ${volume}. Preferred port logistics: FOB/CIF standard routing.`;
    } else {
      detailsStr = `Technology consulting query: [${techScope}] setup for a ${enterpriseScale} operations module. Required SLA support is active.`;
    }

    setTimeout(() => {
      onQuoteGenerated({
        categoryName: activeTab.toUpperCase(),
        subService: activeTab === 'contracting' ? contractType : activeTab === 'importing' ? `Sourcing from ${origin}` : techScope,
        details: detailsStr,
        estTimeline: currentResult.timeline,
        estCost: currentResult.priceRange
      });
      setIsTransferring(false);
      
      // Smooth scroll to contact form
      const element = document.getElementById('contact-form-anchor');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 600);
  };

  return (
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-2xl shadow-navy-950/5 relative" id="quotes-calculator">
      <div className="absolute top-0 left-0 right-0 h-2 gold-gradient-bg" />
      
      {/* Container header spacing */}
      <div className="p-6 md:p-8 bg-gradient-to-b from-navy-50/50 to-white border-b border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-navy-900 text-gold-400 p-2 rounded-xl">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-display font-medium text-navy-900">
              Procurement & Service Cost Estimator
            </h3>
            <p className="text-xs text-gray-500 font-mono mt-0.5">
              SECURE MOCK BID CALCULATOR (ESTABLISHED 2019)
            </p>
          </div>
        </div>
        <p className="text-sm text-gray-650 max-w-xl">
          Get transparent, immediate parameters for your projects. Select your domain category, configure variables, and instantly transfer results directly to our commercial bidding room.
        </p>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Config Controls (7 Col) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Domain Tabs Selector */}
          <div className="flex rounded-xl bg-navy-50 p-1">
            <button
              onClick={() => { setActiveTab('contracting'); setHasCalculated(false); }}
              className={`flex-1 text-center py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'contracting'
                  ? 'bg-navy-900 text-gold-400 shadow-md'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              🏢 Contracting
            </button>
            <button
              onClick={() => { setActiveTab('importing'); setHasCalculated(false); }}
              className={`flex-1 text-center py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'importing'
                  ? 'bg-navy-900 text-gold-400 shadow-md'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              🚢 Global Imports
            </button>
            <button
              onClick={() => { setActiveTab('technology'); setHasCalculated(false); }}
              className={`flex-1 text-center py-2.5 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'technology'
                  ? 'bg-navy-900 text-gold-400 shadow-md'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              🔌 Technology
            </button>
          </div>

          {/* ACTIVE CONTENT: CONTRACTING */}
          {activeTab === 'contracting' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Specific field 1 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Contract Specification
                  </label>
                  <select
                    value={contractType}
                    onChange={(e) => setContractType(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    <option value="DGTB Contracting">DGTB Level Contracting (Defense Sourcing)</option>
                    <option value="CMTB Contracting">CMTB Cantonment Level Sourcing</option>
                    <option value="Military Camp Infrastructure">Military Camp Rehabilitation & Supply</option>
                    <option value="Complex Industrial Steel Sourcing">Commercial Civil Structure Support</option>
                  </select>
                </div>

                {/* Specific field 2 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Commercial Scale Rating
                  </label>
                  <select
                    value={projectSize}
                    onChange={(e) => setProjectSize(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    <option value="Small Sourcing Office">Small Commercial Hub Support</option>
                    <option value="Medium Enterprise">Medium Scale Infrastructure Site</option>
                    <option value="Large Cantonment/Military">Large Scale Cantonment / Govt Site</option>
                  </select>
                </div>

              </div>

              {/* Priority field */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                  Project Execution Speed
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {['Standard (6-12 Mo)', 'Accelerated (3-6 Mo)', 'Express Urgent (<3 Mo)'].map((p) => (
                    <button
                      key={p}
                      onClick={() => setPriority(p)}
                      className={`text-center py-2 px-1 rounded-xl block text-xs border font-medium cursor-pointer transition-all ${
                        priority === p
                          ? 'border-gold-500 bg-gold-50 text-gold-700'
                          : 'border-slate-200 hover:border-navy-400 text-gray-600 bg-slate-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ACTIVE CONTENT: IMPORTING */}
          {activeTab === 'importing' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Specific field 1 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Sourcing Country of Origin
                  </label>
                  <select
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    {SOURCING_COUNTRIES.map((country) => (
                      <option key={country.id} value={country.name}>
                        {country.flag} {country.name} Sourcing Gateway
                      </option>
                    ))}
                  </select>
                </div>

                {/* Specific field 2 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Primary Commodities Sourcing
                  </label>
                  <select
                    value={cargoType}
                    onChange={(e) => setCargoType(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    <option value="Construction Machinery">Construction & Sourcing Machines</option>
                    <option value="HVAC Systems & Fittings">Industrial HVAC & Fan Assemblies</option>
                    <option value="Textile Yarns & Raw Chemicals">Chemicals & Textiles Raw Materials</option>
                    <option value="Coal Commodities">Indonesian Coal & Agro Bulk Goods</option>
                    <option value="Electrical Power Transformers">Electrical Racks & Transformers</option>
                  </select>
                </div>

              </div>

              {/* Volume scale */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Required Volume Unit (Incoterms apply)
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-2">
                  {[
                    { label: 'LCL Shared Cargo', value: 'LCL Consolidated Package' },
                    { label: '20ft FCL Container', value: '20ft Container (FCL)' },
                    { label: '40ft FCL Bulk', value: '40ft Container (HQ)' }
                  ].map((v) => (
                    <button
                      key={v.value}
                      onClick={() => setVolume(v.value)}
                      className={`text-left p-3 rounded-xl border block text-xs cursor-pointer transition-all ${
                        volume === v.value
                          ? 'border-gold-500 bg-gold-50/50 text-gold-850'
                          : 'border-slate-200 hover:border-navy-400 text-gray-600 bg-slate-50'
                      }`}
                    >
                      <p className="font-semibold">{v.label}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{v.value}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ACTIVE CONTENT: TECHNOLOGY */}
          {activeTab === 'technology' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Specific field 1 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Core Technical Engagement
                  </label>
                  <select
                    value={techScope}
                    onChange={(e) => setTechScope(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    <option value="Business Technology Consulting">Enterprise IT Sourcing Strategy</option>
                    <option value="Digital Transformation & ERP">Digital Migration & ERP Solutions</option>
                    <option value="Secured Private Infrastructure Setup">IT Infrastructure & Servers Setup</option>
                    <option value="Bespoke Supply Chain Applications">Custom Portal Code bases</option>
                  </select>
                </div>

                {/* Specific field 2 */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Client Operation Magnitude
                  </label>
                  <select
                    value={enterpriseScale}
                    onChange={(e) => setEnterpriseScale(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-navy-900 focus:outline-none focus:border-gold-400"
                  >
                    <option value="Startup/Small Office">Startup / Single Branch Sourcing Office</option>
                    <option value="Medium Business">Mid-Scale Enterprise Store & Warehousing</option>
                    <option value="Large Integrated Group">Multi-State Commercial Logistics Group</option>
                  </select>
                </div>

              </div>

              {/* Technical features banner list */}
              <div className="p-3 bg-navy-50/50 rounded-xl border border-navy-100 flex items-center justify-between text-navy-800 text-xs">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-navy-700" />
                  <span>Licensed security firewalls & local backup guarantees included</span>
                </div>
                <span className="text-[10px] bg-sky-200 text-sky-800 font-mono py-0.5 px-2 rounded-full uppercase">Active SLA</span>
              </div>
            </div>
          )}

          {/* Disclaimer text */}
          <p className="text-[11px] text-gray-400 leading-normal italic">
            *This calculation provides dynamic initial pricing limits in line with 2026 maritime, land-freight tariffs, and tech engineering labor costs in Bangladesh. Official bids require complete custom feasibility checkups.
          </p>

        </div>

        {/* Right Output Results Panel (5 Col) */}
        <div className="lg:col-span-5 bg-navy-900 border border-navy-8000 rounded-2xl p-5 md:p-6 text-white flex flex-col justify-between" id="quote-results-panel">
          <div className="space-y-4">
            <p className="text-xs font-mono text-gold-400 uppercase tracking-widest flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 animate-pulse" /> ESTIMATED INITIAL PROPOSAL
            </p>

            <div className="space-y-4 py-2">
              {/* Cost Highlight */}
              <div>
                <p className="text-[10px] font-mono text-navy-300 uppercase">Approx Cost Bracket</p>
                <p className="text-lg md:text-xl font-display font-medium text-gold-250 mt-1">
                  {currentResult.priceRange.split('(')[0]}
                </p>
                {currentResult.priceRange.includes('(') && (
                  <p className="text-xs text-navy-300 mt-0.5 italic">
                    ({currentResult.priceRange.split('(')[1]}
                  </p>
                )}
              </div>

              {/* Timeline Highlight */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div>
                  <p className="text-[10px] font-mono text-navy-300 uppercase">Estimated Cycle Time</p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {currentResult.timeline}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-navy-300 uppercase">Liaison Standard</p>
                  <p className="text-xs font-semibold text-white mt-1 flex items-center gap-1 text-emerald-450">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block" /> High Priority Route
                  </p>
                </div>
              </div>

              {/* Sourcing Compliance Details */}
              <div className="border-t border-navy-800 pt-4 space-y-2">
                <div className="flex items-start gap-2 text-xs text-navy-200">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Compliance Standard:</span>
                    <p className="text-[11px] text-navy-300">{currentResult.complianceLabel}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 text-xs text-navy-200">
                  <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white">Sourcing Risk Tier:</span>
                    <p className="text-[11px] text-navy-350">{currentResult.logisticsRisk}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-navy-800 space-y-3 mt-4">
            <button
              onClick={handleApplyToForm}
              disabled={isTransferring}
              className="w-full bg-gold-400 hover:bg-gold-500 text-navy-950 text-xs md:text-sm font-bold py-3 px-4 rounded-xl transition-all shadow-lg hover:shadow-gold-500/20 flex items-center justify-center gap-2 cursor-pointer group"
            >
              {isTransferring ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Configuring custom lead credentials...</span>
                </>
              ) : (
                <>
                  <span>Inject Details Into Bid Form</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
            <p className="text-[10px] text-navy-400 text-center leading-relaxed">
              Clicking Transfer populates the inquiry form below automatically for rapid bid review.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
