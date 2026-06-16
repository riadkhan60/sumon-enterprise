/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Inquiry } from '../types';
import { FileText, ClipboardList, CheckCircle, RefreshCw, Layers, ShieldCheck, Mail, Send, Activity, UserCheck } from 'lucide-react';

interface InquiryTrackerProps {
  inquiries: Inquiry[];
  onRefresh: () => void;
  onClear: () => void;
}

export default function InquiryTracker({ inquiries, onRefresh, onClear }: InquiryTrackerProps) {
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [isProcessingLog, setIsProcessingLog] = useState(false);

  // Sync selection to the latest element when a new inquiry is submitted
  useEffect(() => {
    if (inquiries.length > 0) {
      setSelectedInquiry(inquiries[0]);
    } else {
      setSelectedInquiry(null);
    }
  }, [inquiries]);

  // Handle mock background activities simulation based on selected inquiry's status
  useEffect(() => {
    if (!selectedInquiry) {
      setSimulationLogs([]);
      return;
    }

    setIsProcessingLog(true);
    setSimulationLogs([
      `[${selectedInquiry.timestamp}] [System] Inquiry packet initialized under ID: ${selectedInquiry.trackingNumber}`,
      `[${selectedInquiry.timestamp}] [System] Mapping requirements for category [${selectedInquiry.serviceCategory.toUpperCase()}]`,
    ]);

    const timer1 = setTimeout(() => {
      setSimulationLogs(prev => [
        ...prev,
        `[+1.5s] [Customs & Compliance] Verifying active import/contracting licenses with Chittagong / Benapole authorities...`
      ]);
    }, 1200);

    const timer2 = setTimeout(() => {
      setSimulationLogs(prev => [
        ...prev,
        `[+3.0s] [Broker Desk] Direct sourcing paths selected. Partner factories notified in China/India/Turkey.`,
        `[+3.5s] [System] Lead assigned to Chief Sourcing Director, Sumon Ahmed.`
      ]);
      setIsProcessingLog(false);
    }, 2800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [selectedInquiry]);

  return (
    <div className="bg-navy-950 border border-navy-800 rounded-3xl p-6 lg:p-8 text-white relative overflow-hidden" id="inquiry-portal-panel">
      {/* Background aesthetics */}
      <div className="absolute inset-0 grid-pattern-dark opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-navy-800 pb-5 mb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">Active Bid & Lead Tracker</p>
            </div>
            <h3 className="text-xl md:text-2xl font-display font-medium text-white">
              Sourcing & Tender Assessment Portal
            </h3>
            <p className="text-xs text-navy-400 mt-1 max-w-xl font-sans">
              Enter details in the form or calculator above. The system automatically populates this terminal, launching real-time logistics path calculations.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {inquiries.length > 0 && (
              <button
                onClick={onClear}
                className="bg-red-950/40 hover:bg-red-900/40 text-red-300 border border-red-900/50 text-[11px] font-mono py-1.5 px-3 rounded-lg transition-all cursor-pointer"
              >
                Clear History
              </button>
            )}
            <button
              onClick={onRefresh}
              className="bg-navy-900 hover:bg-navy-800 text-navy-200 border border-navy-800 text-[11px] font-mono py-1.5 px-3 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3 text-gold-400 animate-spin" /> Reload Records
            </button>
          </div>
        </div>

        {inquiries.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center text-center py-12 px-4 bg-navy-900/45 rounded-2xl border border-dashed border-navy-800">
            <ClipboardList className="text-navy-600 w-16 h-16 mb-4 animate-bounce" style={{ animationDuration: '4s' }} />
            <h4 className="text-base font-display font-medium mb-1 text-white">No Submitted Bids Detected</h4>
            <p className="text-xs text-navy-300 max-w-sm mb-6 leading-relaxed">
              Use the Sourcing Calculator above or fill out the Contact Information form to submit a bid request. The portal will capture your submission instantly of local records.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] font-mono text-navy-450 uppercase">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-gold-500" /> DGTB Verified</span>
              <span className="text-navy-700">•</span>
              <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-gold-500" /> SLA Configured</span>
              <span className="text-navy-700">•</span>
              <span className="flex items-center gap-1"><UserCheck className="w-3.5 h-3.5 text-gold-500" /> Dhaka HQ Audited</span>
            </div>
          </div>
        ) : (
          /* Grid showing list & details */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* List (4 Cols) */}
            <div className="lg:col-span-4 space-y-2 max-h-[400px] overflow-y-auto pr-1">
              <p className="text-[10px] font-mono uppercase tracking-wider text-navy-400 mb-2 pl-1">
                Submitted Inquiries ({inquiries.length})
              </p>
              {inquiries.map((inq) => (
                <button
                  key={inq.id}
                  onClick={() => setSelectedInquiry(inq)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer block ${
                    selectedInquiry?.id === inq.id
                      ? 'border-gold-500 bg-navy-900 text-white shadow-md'
                      : 'border-navy-850 bg-navy-900/40 text-navy-200 hover:bg-navy-900'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-mono text-gold-400 font-semibold">{inq.trackingNumber}</p>
                    <span className="text-[10px] uppercase font-mono bg-navy-950 text-navy-300 py-0.5 px-2 rounded-full border border-navy-800">
                      {inq.serviceCategory}
                    </span>
                  </div>
                  <h5 className="text-xs font-semibold truncate text-white">{inq.name}</h5>
                  <p className="text-[10px] text-navy-400 truncate mt-0.5">{inq.company || 'Private Entity'}</p>
                  
                  <div className="flex items-center justify-between text-[9px] text-navy-350 border-t border-navy-800/40 mt-3 pt-2">
                    <span>{inq.timestamp.split('T')[0]}</span>
                    <span className="text-emerald-450 font-semibold flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" /> Assess Routes
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Detail Portal Screen (8 Cols) */}
            <div className="lg:col-span-8 bg-navy-900 border border-navy-850 rounded-2xl p-5 md:p-6 space-y-6" id="inquiry-detail-view">
              
              {selectedInquiry ? (
                <div className="space-y-6">
                  {/* Subject and Tracking Code */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-navy-800 pb-4">
                    <div>
                      <span className="text-[9px] bg-gold-450/15 text-gold-400 font-mono py-0.5 px-2 rounded-full border border-gold-450/30 uppercase tracking-widest font-semibold">
                        OFFICIAL FEASIBILITY REVIEW
                      </span>
                      <h4 className="text-base font-display font-medium text-white mt-1.5 flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-gold-400" /> Bid Specification for {selectedInquiry.serviceRequired}
                      </h4>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-mono text-navy-450 uppercase">Global tracking ref</p>
                      <p className="text-sm font-mono text-gold-250 font-bold">{selectedInquiry.trackingNumber}</p>
                    </div>
                  </div>

                  {/* Core Customer Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-navy-400 uppercase tracking-wider">Client Parameters</p>
                      <div className="bg-navy-950 p-3 rounded-xl border border-navy-850 space-y-1.5">
                        <p><span className="text-navy-420 font-semibold">Client Name:</span> <span className="text-white font-medium">{selectedInquiry.name}</span></p>
                        <p><span className="text-navy-420 font-semibold">Organization:</span> <span className="text-white font-medium">{selectedInquiry.company || 'N/A'}</span></p>
                        <p><span className="text-navy-420 font-semibold">Email:</span> <span className="text-white font-mono">{selectedInquiry.email}</span></p>
                        <p><span className="text-navy-420 font-semibold">Phone:</span> <span className="text-white font-mono">{selectedInquiry.phone}</span></p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-[10px] font-mono text-navy-400 uppercase tracking-wider">Automated Feasibility Assessment</p>
                      <div className="bg-navy-950 p-3 rounded-xl border border-navy-850 space-y-1.5">
                        <p><span className="text-navy-420 font-semibold">Estimate Timeline:</span> <span className="text-gold-200 font-medium">{selectedInquiry.estimatedTime || 'Pending Origin Review'}</span></p>
                        <p><span className="text-navy-420 font-semibold">Estimate Cost:</span> <span className="text-emerald-400 font-medium">{selectedInquiry.estimatedCosts || 'Pending Sourcing Assessment'}</span></p>
                        <p><span className="text-navy-420 font-semibold">Port Handling:</span> <span className="text-white">Chittagong Clearance Inclusive</span></p>
                        <p><span className="text-navy-420 font-semibold">Trade Route:</span> <span className="text-white">Active Global Transit Lanes</span></p>
                      </div>
                    </div>
                  </div>

                  {/* Customer Message */}
                  <div className="bg-navy-950 p-4 rounded-xl border border-navy-850 text-xs">
                    <p className="text-[10px] font-mono text-navy-400 uppercase tracking-wider mb-2">Message Payload Recieved</p>
                    <p className="text-navy-200 leading-relaxed max-w-none italic">
                      "{selectedInquiry.message || 'No additional custom message payload provided. Technical parameters generated via procurement calculator configurations.'}"
                    </p>
                  </div>

                  {/* Simulated Terminal logs */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3.5 h-3.5 text-gold-400" />
                      <p className="text-[10px] font-mono uppercase tracking-wider text-navy-450">
                        Sumon Enterprise Active Server Diagnostics
                      </p>
                      {isProcessingLog && (
                        <span className="text-[9px] text-gold-400 font-mono animate-pulse">Calculating optimal routes...</span>
                      )}
                    </div>
                    
                    <div className="bg-black/80 font-mono text-[10px] p-4 rounded-xl border border-navy-800 text-emerald-400 space-y-1.5 overflow-x-auto select-all max-h-[120px] overflow-y-auto">
                      {simulationLogs.map((log, idx) => (
                        <p key={idx} className="leading-snug">
                          {log}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Letter preview mockup toggle */}
                  <div className="bg-gold-500/5 border border-gold-500/20 p-4 rounded-xl">
                    <div className="flex items-center gap-2 text-gold-300 font-display font-medium text-xs mb-2">
                      <Mail className="w-4 h-4 text-gold-400" /> Letter of Sourcing Receipt
                    </div>
                    <div className="text-[11px] text-navy-250 leading-relaxed space-y-2">
                      <p>
                        Dear <span className="text-white font-medium">{selectedInquiry.name}</span>, thank you for contacting Sumon Enterprise. Your bid registration number is <span className="text-gold-250 font-mono">{selectedInquiry.trackingNumber}</span>. 
                      </p>
                      <p>
                        Our desk at 19/1 North Brook Hall Road, Dhaka has received your parameters. Sourcing routes from Asia & Turkey are being coordinated. Expect direct quote verification, structural assessment, and customized legal logistics advice from our team shortly.
                      </p>
                      <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-navy-400">
                        <span>Best Regards, Sumon Enterprise</span>
                        <span>Dhaka Commercial Division</span>
                      </div>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="h-44 flex items-center justify-center text-center">
                  <p className="text-xs text-navy-400">Select a submitted inquiry card on the left to review transit telemetry, route tracking, and official intent receipts.</p>
                </div>
              )}

            </div>

          </div>
        )}
      </div>
    </div>
  );
}
