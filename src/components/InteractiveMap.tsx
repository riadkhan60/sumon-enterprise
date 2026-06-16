/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SOURCING_COUNTRIES } from '../data';
import { SourcingCountryInfo } from '../types';
import { Ship, Anchor, Clock, ArrowRight, MapPin, Globe, Compass, RefreshCw } from 'lucide-react';

export default function InteractiveMap() {
  const [selectedCountry, setSelectedCountry] = useState<SourcingCountryInfo | null>(SOURCING_COUNTRIES[0]);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

  // HQ Coordinates in SVG coordinate space (800x400)
  const HQ = { x: 580, y: 215, name: 'Dhaka, Bangladesh (HQ)' };

  // Mapping country IDs to physical SVG coordinates on our clean abstract map
  const svgCoordinates: Record<string, { x: number; y: number; label: string }> = {
    china: { x: 650, y: 160, label: 'China Hub' },
    turkey: { x: 390, y: 155, label: 'Turkey Hub' },
    indonesia: { x: 660, y: 300, label: 'Indonesia Hub' },
    india: { x: 535, y: 210, label: 'India Hub' },
  };

  // Other symbolic markets to satisfy "Other International Markets"
  const extraMarkets = [
    { id: 'germany', name: 'Germany', x: 330, y: 120, label: 'EU Partner' },
    { id: 'japan', name: 'Japan', x: 720, y: 150, label: 'Tech Sourcing' },
    { id: 'singapore', name: 'Singapore', x: 625, y: 280, label: 'Financial Hub' },
  ];

  return (
    <div className="bg-navy-950 border border-navy-800 rounded-3xl p-6 lg:p-8 text-white relative overflow-hidden" id="interactive-map-container">
      {/* Background patterns */}
      <div className="absolute inset-0 grid-pattern-dark opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-navy-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Map Column (7 cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gold-400 animate-pulse" />
              <p className="text-xs font-mono uppercase tracking-widest text-gold-400">Sumon Enterprise Global Network</p>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4">
              Procurement & Shipping Pipelines
            </h3>
            <p className="text-navy-300 text-sm max-w-xl mb-6">
              Interactive map visualizing active trade corridors. Hover or tap target nodes to inspect direct transit metrics, active ocean/railways routes, and key gateway ports.
            </p>
          </div>

          {/* SVG Map Canvas */}
          <div className="relative w-full aspect-[800/400] bg-navy-900/50 rounded-2xl border border-navy-800 p-2 overflow-hidden shadow-inner group">
            <svg 
              viewBox="0 0 800 400" 
              className="w-full h-full select-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Abstract decorative grid lines */}
              <line x1="0" y1="100" x2="800" y2="100" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="0" y1="200" x2="800" y2="200" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="0" y1="300" x2="800" y2="300" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="200" y1="0" x2="200" y2="400" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="400" y1="0" x2="400" y2="400" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />
              <line x1="600" y1="0" x2="600" y2="400" stroke="#1e293b" strokeWidth="0.5" strokeDasharray="5,5" />

              {/* DRAW PROCUREMENT ROUTES LINES TO BANGLADESH HQ */}
              {SOURCING_COUNTRIES.map((country) => {
                const coord = svgCoordinates[country.id];
                if (!coord) return null;

                const isSelected = selectedCountry?.id === country.id;
                const isHovered = hoveredCountry === country.id;

                // Curved paths calculation: draw Bezier curve from country to HQ Dhaka
                const controlX = (coord.x + HQ.x) / 2;
                const controlY = Math.min(coord.y, HQ.y) - (Math.abs(coord.x - HQ.x) * 0.2); // creating arc

                return (
                  <g key={`route-${country.id}`}>
                    {/* Underlying thick glow trail */}
                    <path
                      d={`M ${coord.x} ${coord.y} Q ${controlX} ${controlY} ${HQ.x} ${HQ.y}`}
                      fill="none"
                      stroke={isSelected || isHovered ? '#dfb237' : '#1e3a5f'}
                      strokeWidth={isSelected || isHovered ? '2.5' : '1.2'}
                      strokeOpacity={isSelected || isHovered ? '0.7' : '0.4'}
                      className="transition-all duration-300"
                    />

                    {/* Animated white/gold dots moving along the path */}
                    <path
                      d={`M ${coord.x} ${coord.y} Q ${controlX} ${controlY} ${HQ.x} ${HQ.y}`}
                      fill="none"
                      stroke={isSelected ? '#dfb237' : '#38bdf8'}
                      strokeWidth="1.5"
                      strokeDasharray="6, 12"
                      className="animate-[dash_20s_linear_infinite]"
                      style={{
                        animationDuration: isSelected ? '8s' : '16s',
                      }}
                    />
                  </g>
                );
              })}

              {/* STATIC DECORATIVE LAND SHAPES (Abstract representation of continents for background context) */}
              {/* Eurasia / Middle East Block */}
              <path d="M 280 100 Q 320 80 400 90 T 520 80 T 630 110 T 690 150 L 680 190 Q 640 195 590 220 T 510 240 L 450 250 L 320 220 Z" fill="#0f172a" fillOpacity="0.45" stroke="#1e293b" strokeWidth="0.8" />
              {/* Africa-ish node */}
              <path d="M 260 210 Q 290 260 310 320 T 360 360 L 330 380 Z" fill="#0f172a" fillOpacity="0.3" stroke="#1e3a8a" strokeWidth="0.5" strokeDasharray="2,2" />
              {/* Southeast Asia & Islands */}
              <path d="M 610 250 Q 640 280 680 290 T 730 350 L 750 370" fill="none" stroke="#1e293b" strokeWidth="1" strokeLinecap="round" />

              {/* EXTRA GENERAL MARKER NODES (Other Sourcing Markets) */}
              {extraMarkets.map((m) => (
                <g key={m.id} className="cursor-not-allowed group/extra">
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="4"
                    fill="#1e293b"
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <circle
                    cx={m.x}
                    cy={m.y}
                    r="8"
                    fill="none"
                    stroke="#475569"
                    strokeWidth="0.5"
                    strokeDasharray="3,3"
                  />
                  <text
                    x={m.x}
                    y={m.y - 10}
                    textAnchor="middle"
                    className="fill-navy-400 text-[9px] font-mono select-none pointer-events-none font-medium"
                  >
                    {m.name}
                  </text>
                </g>
              ))}

              {/* CORE ACTIVE HIGHLIGHTED SOURCING COUNTRY NODES */}
              {SOURCING_COUNTRIES.map((country) => {
                const coord = svgCoordinates[country.id];
                if (!coord) return null;

                const isSelected = selectedCountry?.id === country.id;
                const isHovered = hoveredCountry === country.id;

                return (
                  <g 
                    key={`node-${country.id}`}
                    className="cursor-pointer group/node"
                    onClick={() => setSelectedCountry(country)}
                    onMouseEnter={() => setHoveredCountry(country.id)}
                    onMouseLeave={() => setHoveredCountry(null)}
                  >
                    {/* Ring Glow */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? '14' : '9'}
                      fill="none"
                      stroke={isSelected ? '#dfb237' : '#38bdf8'}
                      strokeWidth={isSelected ? '1.5' : '1'}
                      className="animate-pulse transition-all duration-300"
                    />

                    {/* Interactive Circle */}
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={isSelected ? '7' : '5'}
                      fill={isSelected ? '#dfb237' : '#000'}
                      stroke={isSelected ? '#fff' : '#38bdf8'}
                      strokeWidth="2"
                      className="transition-all duration-300 group-hover/node:scale-125"
                    />

                    {/* Label */}
                    <text
                      x={coord.x}
                      y={coord.y + 22}
                      textAnchor="middle"
                      className={`text-[10px] font-medium font-display select-none transition-all duration-200 ${
                        isSelected 
                          ? 'fill-gold-400 font-semibold text-[11px]' 
                          : isHovered 
                            ? 'fill-blue-300' 
                            : 'fill-slate-300'
                      }`}
                    >
                      {country.name} {country.flag}
                    </text>
                  </g>
                );
              })}

              {/* HQ BANGLADESH CORE CENTER NODE */}
              <g className="cursor-pointer group/hq">
                {/* Outward pulsing circles */}
                <circle cx={HQ.x} cy={HQ.y} r="22" fill="none" stroke="#dfb237" strokeWidth="0.5" strokeDasharray="3,2" className="animate-[spin_40s_linear_infinite]" />
                <circle cx={HQ.x} cy={HQ.y} r="15" fill="none" stroke="#dfb237" strokeWidth="0.8" className="animate-ping" style={{ animationDuration: '3s' }} />
                
                {/* Main dot base */}
                <circle cx={HQ.x} cy={HQ.y} r="8" fill="#e11d48" stroke="#ffffff" strokeWidth="2.5" />
                
                {/* SVG gold star accent for HQ */}
                <path d={`M ${HQ.x} ${HQ.y - 4} L ${HQ.x+1} ${HQ.y-1} L ${HQ.x+4} ${HQ.y} L ${HQ.x+1} ${HQ.y+1} L ${HQ.x} ${HQ.y+4} L ${HQ.x-1} ${HQ.y+1} L ${HQ.x-4} ${HQ.y} L ${HQ.x-1} ${HQ.y-1} Z`} fill="#dfb237" />

                <text
                  x={HQ.x}
                  y={HQ.y - 14}
                  textAnchor="middle"
                  className="fill-rose-400 font-display text-[11px] font-bold select-none"
                >
                  BANGLADESH (HQ) 🇧🇩
                </text>
              </g>

            </svg>

            {/* Quick Map Legend Overlay */}
            <div className="absolute top-2 left-2 bg-navy-950/80 border border-navy-800 rounded-lg py-1.5 px-3 text-[10px] font-mono text-slate-300 flex items-center gap-3 backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>Dhaka HQ</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-gold-400" />
                <span>Active Hubs</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-1 border-t-2 border-dashed border-sky-450" />
                <span>Supply Lines</span>
              </div>
            </div>
          </div>
        </div>

        {/* Info Column (4 cols) */}
        <div className="lg:col-span-4 bg-navy-900 border border-navy-800 rounded-2xl p-5 lg:p-6 h-full flex flex-col justify-between" id="country-info-panel">
          {selectedCountry ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-navy-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{selectedCountry.flag}</span>
                  <div>
                    <h4 className="text-xl font-display font-semibold text-white">{selectedCountry.name} Source</h4>
                    <p className="text-xs text-gold-400 uppercase tracking-wider font-mono">Verified Supplier Corridor</p>
                  </div>
                </div>
                <Globe className="text-navy-400 w-5 h-5" />
              </div>

              {/* Description */}
              <p className="text-sm text-navy-200 leading-relaxed">
                {selectedCountry.description}
              </p>

              {/* Quick stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-navy-950 p-3 rounded-xl border border-navy-800">
                  <p className="text-[10px] font-mono text-navy-400 uppercase">Transit Window</p>
                  <p className="text-xs font-semibold text-white flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gold-400" /> {selectedCountry.transitTime.split(' ')[0]} {selectedCountry.transitTime.split(' ')[1]}
                  </p>
                </div>
                <div className="bg-navy-950 p-3 rounded-xl border border-navy-800">
                  <p className="text-[10px] font-mono text-navy-400 uppercase">Supplier Partners</p>
                  <p className="text-xs font-semibold text-white mt-1">
                    {selectedCountry.partnerCount} Active ISO Factories
                  </p>
                </div>
              </div>

              {/* Ports */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-navy-400 mb-2 flex items-center gap-1">
                  <Anchor className="w-3.5 h-3.5 text-gold-400" /> Procurement Shipping Ports
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCountry.ports.map((port, idx) => (
                    <span 
                      key={idx} 
                      className="bg-navy-950 text-navy-200 border border-navy-800 text-[11px] py-1 px-2 rounded-md hover:border-gold-400/50 transition-all font-mono"
                    >
                      ⚓ {port}
                    </span>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-navy-400 mb-2 flex items-center gap-1">
                  <Ship className="w-3.5 h-3.5 text-gold-400" /> Major Sourced Commodities
                </p>
                <ul className="grid grid-cols-1 gap-2 text-xs">
                  {selectedCountry.commonImports.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-navy-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Logistics Promise */}
              <div className="bg-navy-950/50 p-3 rounded-xl border border-navy-800/60 flex items-start gap-2.5">
                <span className="text-xs text-gold-400 bg-gold-400/10 p-1.5 rounded-lg font-bold">100%</span>
                <p className="text-[11px] text-navy-300 leading-snug">
                  Safe handling promise: Free on Board (FOB) or Cost, Insurance and Freight (CIF) arrangements with local custom clearance support.
                </p>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-navy-950/20 rounded-2xl border border-dashed border-navy-800 py-12">
              <Globe className="text-navy-600 w-12 h-12 mb-4 animate-spin" style={{ animationDuration: '10s' }} />
              <h4 className="text-base font-display font-semibold mb-2">No Country Hub Selected</h4>
              <p className="text-xs text-navy-400 max-w-xs">
                Select a gold highlight node on the SVG Trade Map to view specific pipeline parameters and freight statistics.
              </p>
            </div>
          )}

          {/* Sourcing Action */}
          <div className="mt-6 pt-4 border-t border-navy-800 flex items-center justify-between text-xs">
            <span className="text-navy-400">Looking for a specific market?</span>
            <button 
              onClick={() => {
                // Scroll to custom quotes calculator
                const element = document.getElementById('quotes-calculator');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="text-gold-400 flex items-center gap-1 font-semibold hover:text-gold-300 transition-all cursor-pointer group"
            >
              Estimate Logistics <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>

      </div>

      {/* Styled inline keyframes for animated dots along the route */}
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
      `}</style>

    </div>
  );
}
