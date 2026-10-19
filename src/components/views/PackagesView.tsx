import React, { useState } from 'react';
import {
  Globe,
  Server,
  Code2,
  BrainCircuit,
  Workflow,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { PageView } from '../../types/navigation';

interface PackagesViewProps {
  onNavigate: (view: PageView, extra?: { package?: string }) => void;
}

export interface ServicePackage {
  id: string;
  letter: string;
  name: string;
  category: string;
  priceRange: string;
  billingType: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  isPopular?: boolean;
  inclusions: string[];
  exclusions: string[];
  idealFor: string;
}

export const PACKAGES_LIST: ServicePackage[] = [
  {
    id: 'pkg-web-starter',
    letter: 'A',
    name: 'Web Starter',
    category: 'Website Development',
    priceRange: '₹4,999 – ₹9,999',
    billingType: 'per project',
    description: 'An essential, polished digital presence built for small businesses, independent practitioners, and rapid campaign launches.',
    icon: Globe,
    inclusions: [
      'Responsive informational website or landing page',
      'Up to five (5) structured pages',
      'Contact form & direct WhatsApp chat link',
      'Basic on-page SEO setup (meta tags, titles, alt tags)',
      'Deployment assistance & live testing'
    ],
    exclusions: [
      'Domain registration and web hosting fees are extra',
      'Third-party software subscription charges are extra',
      'Advanced custom database modeling or backend user logins'
    ],
    idealFor: 'Small local businesses, consultants, or founders launching their first professional web presence.'
  },
  {
    id: 'pkg-business-website',
    letter: 'B',
    name: 'Business Website',
    category: 'Website Development & Digital Infrastructure',
    priceRange: '₹12,999 – ₹29,999',
    billingType: 'per project',
    isPopular: true,
    description: 'A tailored, high-converting business website engineered for growing companies requiring custom pages, integrations, and analytics.',
    icon: Server,
    inclusions: [
      'Custom responsive design & branding implementation',
      'Approximately five to ten (5–10) structured pages',
      'Lead capture forms and WhatsApp integration',
      'Basic analytics integration (Google Analytics / Plausible)',
      'Technical foundations appropriate to the project (clean semantic HTML, accessibility, fast CDN distribution)',
      'Agreed basic integrations (newsletter, map, social embeds)'
    ],
    exclusions: [
      'Ongoing domain, hosting, or third-party service costs',
      'Deep ERP synchronization or complex custom SaaS functionality'
    ],
    idealFor: 'Established businesses, professional service agencies, and organizations ready to expand their digital authority.'
  },
  {
    id: 'pkg-business-automation',
    letter: 'C',
    name: 'Business Automation',
    category: 'Software & Integrations',
    priceRange: '₹19,999 – ₹59,999+',
    billingType: 'per project',
    description: 'Connecting software systems to eliminate manual administrative double-entry and accelerate customer response times.',
    icon: Workflow,
    inclusions: [
      'Interactive booking or inquiry processing workflow',
      'Database or CRM integration (e.g. HubSpot, Zoho, Google Sheets, PostgreSQL)',
      'Automated email, WhatsApp, or Slack notifications',
      'Custom API integrations and webhook bridges',
      'Basic reporting dashboard where specified in project scope'
    ],
    exclusions: [
      'Third-party API credits, SMS gateway fees, or SaaS tool subscription costs',
      'Final pricing depends on integration complexity and workflow scope'
    ],
    idealFor: 'Operations managers and service businesses losing hours each week to repetitive manual data entry and disconnected software.'
  },
  {
    id: 'pkg-ai-advanced',
    letter: 'D',
    name: 'AI & Advanced Web Solutions',
    category: 'AI & Automation',
    priceRange: 'Custom Quotation',
    billingType: 'scope based',
    description: 'Tailored artificial intelligence agents, proprietary Model Context Protocol (MCP) integrations, and next-generation web applications.',
    icon: BrainCircuit,
    inclusions: [
      'Custom website chatbots and autonomous AI agents with business guardrails',
      'MCP (Model Context Protocol) integration & development',
      'Custom databases, server architecture, and secure backend APIs',
      'Interactive and 3D websites with spatial interactions',
      'Advanced automation pipelines and bespoke web applications'
    ],
    exclusions: [
      'AI model inference token costs (billed directly by LLM provider)',
      'Proprietary external third-party API usage limits'
    ],
    idealFor: 'Forward-looking enterprises, innovative products, and teams implementing competitive AI capabilities.'
  },
  {
    id: 'pkg-infrastructure-care',
    letter: 'E',
    name: 'Digital Infrastructure Care',
    category: 'Digital Infrastructure',
    priceRange: '₹999 – ₹4,999',
    billingType: 'per month',
    description: 'Continuous technical peace of mind with routine maintenance, security checks, and reliable technical assistance.',
    icon: Code2,
    inclusions: [
      'Scheduled website maintenance and software updates',
      'Regular core updates and performance/speed checks',
      'Automated backup schedules and uptime monitoring (according to plan)',
      'Prompt technical assistance and issue triage within agreed limits'
    ],
    exclusions: [
      'Web hosting infrastructure and domain renewal fees',
      'Third-party software licenses and external subscriptions',
      'Major feature development and significant scope additions (billed separately)'
    ],
    idealFor: 'Business owners who want their digital assets maintained, secure, and monitored without hiring a full-time in-house webmaster.'
  }
];

export const PackagesView: React.FC<PackagesViewProps> = ({ onNavigate }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'one-time' | 'recurring'>('all');

  const filteredPackages = PACKAGES_LIST.filter((pkg) => {
    if (selectedFilter === 'one-time') return pkg.billingType.includes('project') || pkg.billingType.includes('scope');
    if (selectedFilter === 'recurring') return pkg.billingType.includes('month');
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Indicative Pricing</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Service Packages
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
            Predictable, structured engagement packages tailored to launch your digital presence, automate workflows, or maintain mission-critical infrastructure.
          </p>

          {/* Pricing Disclaimer Note as required */}
          <div className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-[#6B6B6B] bg-white border border-[#DFDFDA] px-4 py-2 rounded-md max-w-xl mx-auto shadow-2xs">
            <Info className="w-4 h-4 text-[#D26938] shrink-0" />
            <span>
              All prices shown in INR. Prices are proposed starting indicators and reflect baseline project scopes. Final quotation depends on exact specifications.
            </span>
          </div>

          {/* Filter Pills */}
          <div className="mt-8 flex justify-center gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-all ${
                selectedFilter === 'all'
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
              }`}
            >
              All Packages (5)
            </button>
            <button
              onClick={() => setSelectedFilter('one-time')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-all ${
                selectedFilter === 'one-time'
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
              }`}
            >
              Project Based (4)
            </button>
            <button
              onClick={() => setSelectedFilter('recurring')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-mono transition-all ${
                selectedFilter === 'recurring'
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
              }`}
            >
              Monthly Care (1)
            </button>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {filteredPackages.map((pkg) => {
            const Icon = pkg.icon;

            return (
              <div
                key={pkg.id}
                id={pkg.id}
                className={`p-8 sm:p-10 rounded-xl bg-white border transition-all flex flex-col justify-between shadow-xs ${
                  pkg.isPopular
                    ? 'border-[#171717] ring-1 ring-[#171717]'
                    : 'border-[#DFDFDA] hover:border-[#171717]/40'
                }`}
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#DFDFDA]">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-[#D26938] uppercase font-bold tracking-wider mb-1">
                        <span>Package {pkg.letter}</span>
                        <span>&bull;</span>
                        <span>{pkg.category}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-md bg-[#F0EFEB] flex items-center justify-center text-[#171717] shrink-0">
                          <Icon className="w-4 h-4 text-[#D26938]" />
                        </div>
                        <h2 className="font-display text-2xl font-bold text-[#171717]">
                          {pkg.name}
                        </h2>
                      </div>
                    </div>

                    {pkg.isPopular && (
                      <span className="text-[10px] font-mono uppercase tracking-wider font-bold bg-[#D26938] text-white px-2.5 py-1 rounded">
                        Most Requested
                      </span>
                    )}
                  </div>

                  {/* Pricing Box */}
                  <div className="py-6 border-b border-[#DFDFDA]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight">
                        {pkg.priceRange}
                      </span>
                      <span className="text-xs font-mono text-[#6B6B6B]">
                        / {pkg.billingType}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] mt-2 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Ideal For */}
                  <div className="py-4 border-b border-[#DFDFDA] text-xs">
                    <span className="font-mono text-[#171717] font-bold block mb-1">
                      Ideal For:
                    </span>
                    <p className="text-[#6B6B6B] leading-relaxed">
                      {pkg.idealFor}
                    </p>
                  </div>

                  {/* Inclusions */}
                  <div className="pt-6 pb-4 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-[#171717] font-bold">
                      Key Inclusions:
                    </div>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((inc, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-2.5 text-xs text-[#252525] leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="pt-2 pb-6 space-y-2 border-b border-[#DFDFDA]">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B6B6B] font-semibold">
                      Transparent Exclusions:
                    </div>
                    <ul className="space-y-1.5">
                      {pkg.exclusions.map((exc, eIdx) => (
                        <li key={eIdx} className="flex items-start gap-2 text-[11px] text-[#6B6B6B] leading-relaxed">
                          <span className="text-neutral-400 font-bold">&ndash;</span>
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6">
                  <button
                    onClick={() => onNavigate('contact', { package: `Package ${pkg.letter} — ${pkg.name}` })}
                    className={`w-full py-3 rounded-md text-xs font-mono font-medium transition-all flex items-center justify-center gap-2 group ${
                      pkg.isPopular
                        ? 'bg-[#171717] hover:bg-[#292929] text-white shadow-xs'
                        : 'bg-[#F0EFEB] hover:bg-[#171717] text-[#171717] hover:text-white'
                    }`}
                  >
                    <span>Discuss This Package</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D26938] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <p className="text-[10px] font-mono text-[#6B6B6B] text-center mt-2">
                    Direct enquiry &bull; No automated charge or obligation
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Package Enquiry Note & Custom Scope Section */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#DFDFDA]">
        <div className="p-8 sm:p-10 rounded-xl bg-white border border-[#DFDFDA] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-[#D26938] uppercase font-bold tracking-wider">
              Need A Custom Technical Scope?
            </div>
            <h3 className="font-display text-2xl font-bold text-[#171717]">
              Have requirements outside these standard packages?
            </h3>
            <p className="text-sm text-[#6B6B6B] leading-relaxed">
              We frequently architect bespoke solutions tailored to unique enterprise workflows, custom database models, hybrid cloud infrastructure, and proprietary automation systems.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Request Custom Scoping</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="px-6 py-3 rounded-md bg-[#F0EFEB] hover:bg-[#DFDFDA] text-[#171717] text-xs font-mono font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default PackagesView;
