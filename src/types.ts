/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  avatar: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export interface ServiceCategory {
  id: 'contracting' | 'importing' | 'technology';
  title: string;
  tagline: string;
  description: string;
  services: ServiceDetail[];
  color: string;
}

export interface SourcingCountryInfo {
  id: string;
  name: string;
  flag: string;
  commonImports: string[];
  transitTime: string;
  partnerCount: number;
  ports: string[];
  coordinates: { x: number; y: number }; // Percentage coordinate on a responsive custom SVG map container
  description: string;
}

export interface Inquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceCategory: 'contracting' | 'importing' | 'technology' | 'general';
  serviceRequired: string;
  message: string;
  timestamp: string;
  status: 'Received' | 'Assessing Sourcing Route' | 'Formulating Estimate' | 'Quotes Generated' | 'Proposal Issued';
  trackingNumber: string;
  estimatedCosts?: string;
  estimatedTime?: string;
}

export interface ClientStat {
  id: string;
  value: string;
  numericVal: number;
  label: string;
  description: string;
  icon: string;
}
