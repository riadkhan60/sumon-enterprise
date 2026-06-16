/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceCategory, SourcingCountryInfo, ClientStat } from './types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'contracting',
    title: 'Contracting Services',
    tagline: 'Trusted DGTB & CMTB Government Licensed Contractor',
    description: 'Since 2019, Sumon Enterprise has served as a recognized contractor carrying out demanding project mandates with precision engineering and professional standards.',
    color: 'from-navy-700 to-navy-900',
    services: [
      {
        id: 'c1',
        title: 'DGTB Contracting',
        description: 'Authorized Director General of Training Bangladesh level logistics, equipment provisioning, civil infrastructure support, and general contracting tasks.',
        features: ['Full military-grade compliance', 'Supply chain scheduling', 'Vetted crew management', 'Stringent quality clearance'],
        icon: 'Lock'
      },
      {
        id: 'c2',
        title: 'CMTB Contracting',
        description: 'Cantonment Board / Military contracting specialist handling high-security construction, rehabilitation, supply, and support frameworks.',
        features: ['Secured material storage', 'On-site perimeter support', 'Rigorous safety standards', 'Direct liaison with boards'],
        icon: 'Shield'
      },
      {
        id: 'c3',
        title: 'Project Management',
        description: 'A-to-Z lifecycle coordination of technical operations. From planning, safety logs, and quality checkups, we deliver under-budget structures.',
        features: ['Real-time status updates', 'Budget control systems', 'Subcontractor verification', 'Post-project documentation'],
        icon: 'Briefcase'
      },
      {
        id: 'c4',
        title: 'Industrial & Commercial Support',
        description: 'Broad-scope procurement of heavy industrial parts, mechanical fittings, and specialized commercial setups for complex sites.',
        features: ['Heavy equipment logistics', 'Structural steel provisions', 'Custom safety equipment', 'Licensed installation support'],
        icon: 'Factory'
      }
    ]
  },
  {
    id: 'importing',
    title: 'Global Import Solutions',
    tagline: 'Reliable International Procurement & Logistic Services',
    description: 'We demystify global sourcing, handling customs, transit networks, and quality audits at the origin to deliver directly to your port or warehouse.',
    color: 'from-gold-600 to-gold-800',
    services: [
      {
        id: 'i1',
        title: 'Product Sourcing from China',
        description: 'End-to-end direct sourcing from heavy manufacturing hubs (Guangzhou, Shenzhen, Yiwu). Direct factory inspection and container aggregation.',
        features: ['Direct factory price negotiation', 'Comprehensive QA inspections', 'LCL and FCL custom bundling', 'Guangzhou export clearance'],
        icon: 'Compass'
      },
      {
        id: 'i2',
        title: 'Product Sourcing from Turkey',
        description: 'Connecting Turkish high-quality building materials, apparel machinery, and specialty foods with Bangladeshi commercial enterprises.',
        features: ['Premium grade machinery sourcing', 'Istanbul port hub integration', 'Originality certifications', 'Fast Mediterranean shipping routes'],
        icon: 'RotateCcw'
      },
      {
        id: 'i3',
        title: 'Product Sourcing from Indonesia',
        description: 'Sourcing of Indonesian high-quality wood, coal minerals, paper, agro-commodities, and industrial raw materials with streamlined documentation.',
        features: ['Sustainable timber certifications', 'Bulk shipping handling', 'Direct mine relationships', 'Pre-shipment chemical tests'],
        icon: 'Ship'
      },
      {
        id: 'i4',
        title: 'Product Sourcing from India',
        description: 'Land border and maritime sourcing of chemicals, textiles, active ingredients (APIs), agricultural machinery, and high-quality raw materials.',
        features: ['Benapole/Petrapole land port clearance', 'Direct railway logistics options', 'Favorable customs trade rates', 'Rapid cross-border transit times'],
        icon: 'Globe'
      }
    ]
  },
  {
    id: 'technology',
    title: 'Technology Solutions & Consulting',
    tagline: 'Empowering Businesses with Digital Transformation',
    description: 'Sumon Enterprise provides modern, highly customized technology stacks, digital infrastructure, and smart technology consulting services to scale business productivity.',
    color: 'from-blue-700 to-navy-950',
    services: [
      {
        id: 't1',
        title: 'Business Tech Consulting',
        description: 'Assessing your operational workflows to recommend and design highly optimized CRM, supply chain, and data warehousing frameworks.',
        features: ['Cost-effective system design', 'Standard Operating Procedures drafting', 'Cybersecurity risk assessment', 'Scalable software stack planning'],
        icon: 'Cpu'
      },
      {
        id: 't2',
        title: 'Digital Transformation',
        description: 'Migrating manual processes, legacy spreadsheets, and outdated operational databases into high-performance, real-time web engines.',
        features: ['Custom client dashboards', 'Cloud computing integrations', 'Real-time asset tracking apps', 'Automated reporting reports'],
        icon: 'Settings'
      },
      {
        id: 't3',
        title: 'IT Infrastructure Solutions',
        description: 'Full-stack enterprise local networking, private servers, server racks assembly, cloud backup structures, and unified communications setup.',
        features: ['Secure local storage systems', 'Failover redundancy structures', 'Remote VPN configurations', 'Enterprise firewall deployments'],
        icon: 'Database'
      },
      {
        id: 't4',
        title: 'Custom Technology Services',
        description: 'From interactive consumer gateways, portal software, backend automations to IoT sensor integration for supply chains.',
        features: ['Tailored bespoke code bases', 'RESTful API integration setups', 'Scalable modern code guidelines', 'Responsive styling paradigms'],
        icon: 'Code'
      }
    ]
  }
];

export const SOURCING_COUNTRIES: SourcingCountryInfo[] = [
  {
    id: 'china',
    name: 'China',
    flag: '🇨🇳',
    commonImports: ['Construction Machinery', 'Electronics', 'Raw Materials', 'Industrial Fittings', 'HVAC Systems'],
    transitTime: '12 - 18 Days (Ocean Route)',
    partnerCount: 18,
    ports: ['Shanghai Port', 'Shenzhen Port', 'Guangzhou Port'],
    coordinates: { x: 74, y: 44 },
    description: 'Our primary sourcing hub. We have built strong relations with top certified ISO manufacturers in Guangdong, Zhejiang, and Jiangsu provinces.'
  },
  {
    id: 'turkey',
    name: 'Turkey',
    flag: '🇹🇷',
    commonImports: ['Specialized Hardware', 'Textile Machinery', 'High-end Marble/Stone', 'Food Processing Units'],
    transitTime: '22 - 28 Days (Ocean Route)',
    partnerCount: 8,
    ports: ['Ambarli Port (Istanbul)', 'Port of Mersin', 'Port of Izmir'],
    coordinates: { x: 57, y: 40 },
    description: 'European standard quality products sourced directly from Istanbul or Izmir. Highly specialized in manufacturing and advanced hardware setups.'
  },
  {
    id: 'indonesia',
    name: 'Indonesia',
    flag: '🇮🇩',
    commonImports: ['Timber & Plywood', 'Minerals', 'Agro-products', 'Crude Palm Derivatives', 'Paper Stock'],
    transitTime: '10 - 14 Days (Direct Maritime Route)',
    partnerCount: 6,
    ports: ['Port of Tanjung Priok (Jakarta)', 'Port of Belawan', 'Surabaya Port'],
    coordinates: { x: 78, y: 64 },
    description: 'Rich agricultural and raw material supply chain connections, supporting Bangladeshi physical infrastructure and manufacturing sectors.'
  },
  {
    id: 'india',
    name: 'India',
    flag: '🇮🇳',
    commonImports: ['Chemical Formulations', 'Textile Raw Materials', 'Agricultural Machinery', 'Auto Components'],
    transitTime: '2 - 5 Days (Land/Railway Route)',
    partnerCount: 12,
    ports: ['Nhava Sheva (Mumbai)', 'Kolkata Port', 'Haldia Port', 'Haridaspur Land Customs'],
    coordinates: { x: 69, y: 49 },
    description: 'Providing extremely cost-effective and hyper-fast land-border import solutions. Excellent for chemical raw goods and component manufacturing.'
  }
];

export const COMPANY_STATS: ClientStat[] = [
  {
    id: 's1',
    value: '7+',
    numericVal: 7,
    label: 'Years of Excellence',
    description: 'Trusted operations since 2019',
    icon: 'Calendar'
  },
  {
    id: 's2',
    value: '42+',
    numericVal: 42,
    label: 'International Partners',
    description: 'Active supplier relationships global-wide',
    icon: 'Handshake'
  },
  {
    id: 's3',
    value: '120+',
    numericVal: 120,
    label: 'Projects Completed',
    description: 'Successful military, commercial & industrial runs',
    icon: 'CheckCircle'
  },
  {
    id: 's4',
    value: '98%',
    numericVal: 98,
    label: 'Client Satisfaction',
    description: 'Repeat business and robust reviews',
    icon: 'Award'
  }
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote: 'Sumon Enterprise has been our go-to contractor for Cantonment Board (CMTB) sourcing over the last four years. Their integrity, adherence to timelines, and material quality are premium.',
    author: 'Maj. Gen. (Retd.) K. Rahman',
    role: 'Infrastructure Director, Elite Builders Ltd',
    location: 'Dhaka'
  },
  {
    id: 't2',
    quote: 'Importing precision HVAC pumps from Turkey seemed complex with our short timeline, but the team at Sumon Enterprise took care of origin audits, maritime freight, and custom clearances perfectly.',
    author: 'Engr. M. S. Alam',
    role: 'Sourcing Coordinator, Agrani Industrial Corp',
    location: 'Chittagong'
  },
  {
    id: 't3',
    quote: 'Their technology consulting and custom app integration modernized our inventory tracking between Benapole and Dhaka. True professional partners combining local business reality with modern standards.',
    author: 'Sayed Mohammad',
    role: 'Managing Director, Dhaka Trade Hub',
    location: 'Sutrapur, Dhaka'
  }
];
