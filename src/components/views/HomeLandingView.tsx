import React from 'react';
import {
  ArrowRight,
  Globe,
  Server,
  Code2,
  BrainCircuit,
  Bot,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Layers,
  Terminal,
  Cpu,
  Workflow,
  Search,
  FileCode,
  Rocket,
  Lock,
  Database
} from 'lucide-react';
import { PageView } from '../../types/navigation';
import { AIAgentChat } from '../common/AIAgentChat';

interface HomeLandingViewProps {
  onNavigate: (view: PageView, extra?: { service?: string; package?: string }) => void;
}

const CORE_SERVICES = [
  {
    id: 'website-development',
    order: '01',
    letter: 'A',
    title: 'Website Development',
    categoryTag: 'Web Development & Modern Frontends',
    headline: 'High-performance, accessible, and responsive websites engineered for speed and conversion.',
    description: 'Bespoke React and TypeScript websites, from static landing pages to complex dynamic database-driven applications and interactive 3D experiences.',
    icon: Globe,
    deliverables: [
      'Basic business websites & static landing pages',
      'Dynamic & database-driven web applications',
      'Interactive & 3D WebGL experiences',
      'Website redesign, modernization & mobile responsiveness',
      'Website maintenance and performance optimization'
    ],
    inquiryScope: 'Website Development'
  },
  {
    id: 'digital-infrastructure',
    order: '02',
    letter: 'B',
    title: 'Digital Infrastructure',
    categoryTag: 'Cloud Systems, Security & DevOps',
    headline: 'Resilient cloud deployment, DNS configuration, and secure foundational services.',
    description: 'We handle critical technical plumbing: domain registration assistance, authoritative DNS configuration, web hosting, business email, SSL, and automated backups.',
    icon: Server,
    deliverables: [
      'Domain registration assistance & DNS configuration',
      'Web hosting and zero-downtime deployment',
      'Business email setup (SPF / DKIM / DMARC)',
      'SSL certificate provisioning and security configuration',
      'Website backups and migration with zero data loss'
    ],
    inquiryScope: 'Digital Infrastructure'
  },
  {
    id: 'software-integrations',
    order: '03',
    letter: 'C',
    title: 'Software & Integrations',
    categoryTag: 'API Development, Databases & Interoperability',
    headline: 'Unified API gateways, database architecture, and frictionless tool connectivity.',
    description: 'Eliminate disconnected systems. We build database architectures, custom API gateways, CRM connectors, operational dashboards, and next-generation MCP integrations.',
    icon: Code2,
    deliverables: [
      'Database design and management (PostgreSQL / Redis)',
      'Custom API development and third-party integrations',
      'CRM and business tool synchronization',
      'Custom dashboards and internal web applications',
      'MCP (Model Context Protocol) integration & development'
    ],
    inquiryScope: 'Software & Integrations'
  },
  {
    id: 'ai-automation',
    order: '04',
    letter: 'D',
    title: 'AI & Automation',
    categoryTag: 'Intelligent Systems & Workflow Automation',
    headline: 'Deterministic AI agents, website chatbots, and autonomous operational workflows.',
    description: 'Deploy context-aware website chatbots, task-executing AI assistants, automated data processing pipelines, and autonomous support workflows with business guardrails.',
    icon: BrainCircuit,
    deliverables: [
      'Website chatbot development & AI assistant integration',
      'Autonomous AI agent development with guardrails',
      'Business workflow automation & event pipelines',
      'Automated notifications and data processing (Email/Slack/PDF)',
      'AI-powered customer support & tool integrations'
    ],
    inquiryScope: 'AI & Automation'
  },
  {
    id: 'business-systems',
    order: '05',
    letter: 'E',
    title: 'Business Systems',
    categoryTag: 'Commercial Platforms, Bookings & Workflows',
    headline: 'Online booking, seamless payment gateways, CRM integrations, and client portal workflows.',
    description: 'Connect your front-facing business with mission-critical operational systems. We build frictionless online booking tools, payment gateways, synchronized CRM lead forms, and secure customer self-service portals.',
    icon: Workflow,
    deliverables: [
      'Online booking and appointment systems',
      'Payment gateway integration',
      'Lead forms and CRM integrations',
      'Customer portals and workflow systems'
    ],
    inquiryScope: 'Business Systems'
  }
];

const FEATURED_PACKAGES = [
  {
    id: 'pkg-web-starter',
    letter: 'A',
    name: 'Web Starter',
    price: '₹4,999 – ₹9,999',
    billing: 'per project',
    description: 'Responsive informational website or landing page up to five pages with contact form, WhatsApp link, and basic on-page SEO.',
    tag: 'Starter Tier'
  },
  {
    id: 'pkg-business-website',
    letter: 'B',
    name: 'Business Website',
    price: '₹12,999 – ₹29,999',
    billing: 'per project',
    description: 'Custom responsive website (5–10 pages) with lead capture forms, WhatsApp, analytics, and agreed basic integrations.',
    tag: 'Popular'
  },
  {
    id: 'pkg-business-automation',
    letter: 'C',
    name: 'Business Automation',
    price: '₹19,999 – ₹59,999+',
    billing: 'per project',
    description: 'Booking or enquiry workflow, database/CRM integration, automated notifications, API bridges, and reporting dashboard.',
    tag: 'Automation'
  },
  {
    id: 'pkg-ai-advanced',
    letter: 'D',
    name: 'AI & Advanced Solutions',
    price: 'Custom Quotation',
    billing: 'scope based',
    description: 'Chatbots, autonomous AI agents, MCP integrations, custom databases/APIs, and interactive 3D web applications.',
    tag: 'Advanced AI'
  },
  {
    id: 'pkg-infrastructure-care',
    letter: 'E',
    name: 'Infrastructure Care',
    price: '₹999 – ₹4,999',
    billing: 'per month',
    description: 'Scheduled maintenance, performance checks, automated backups, uptime checks, and ongoing technical assistance.',
    tag: 'Ongoing Care'
  }
];

const WHY_CHOOSE_US = [
  {
    title: 'Practical, Business-Focused Solutions',
    description: 'We solve real operational bottlenecks. We do not over-engineer or add unnecessary complexity where clean, maintainable architecture delivers better results.'
  },
  {
    title: '100% Intellectual Property Ownership',
    description: 'You retain full ownership of all custom code, schemas, and configurations. Zero proprietary vendor lock-in or licensing traps.'
  },
  {
    title: 'Transparent Indicative Pricing & Clear Scope',
    description: 'Every project starts with documented boundaries, agreed milestones, and clear pricing in INR. No hidden fees or unexpected costs.'
  },
  {
    title: 'Engineering Rigor & Strict Standards',
    description: 'Built with TypeScript type-safety, WCAG AA accessibility, sub-second routing, edge security, and deterministic AI guardrails.'
  }
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    name: 'Discover',
    icon: Search,
    description: 'Evaluate business requirements, review current workflows, and define the core problem.'
  },
  {
    step: '02',
    name: 'Plan',
    icon: FileCode,
    description: 'Architect the technical blueprint, data schemas, API contracts, milestones, and deliverable commitments.'
  },
  {
    step: '03',
    name: 'Build',
    icon: Terminal,
    description: 'Develop clean, accessible frontends, resilient backend APIs, and deterministic automation pipelines.'
  },
  {
    step: '04',
    name: 'Launch & Support',
    icon: Rocket,
    description: 'Deploy with zero downtime, configure automated backups, and provide reliable technical care.'
  }
];

export const HomeLandingView: React.FC<HomeLandingViewProps> = ({ onNavigate }) => {
  const scrollToAgent = () => {
    const el = document.getElementById('ai-agent-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="w-full bg-[#FAF9F6] text-[#252525]">

      {/* SECTION 2: HERO SECTION */}
      <section className="relative border-b border-[#DFDFDA] bg-tech-grid py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          {/* Top Discipline Tagline */}
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold inline-flex items-center gap-2 bg-[#F0EFEB] border border-[#DFDFDA] px-3.5 py-1 rounded-full">
            <span>Web Development &bull; Infrastructure &bull; Software &bull; AI &amp; Automation &bull; Business Systems</span>
          </div>

          {/* Hero Headline */}
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#171717] max-w-4xl leading-[1.08] mb-6">
            Build Smarter. Go Digital. <br className="hidden sm:inline" />
            <span className="text-[#D26938]">Scale Better.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg md:text-xl text-[#6B6B6B] max-w-2xl leading-relaxed mb-10 font-normal">
            From professional websites to AI-powered automation, we help businesses build reliable digital experiences and connected systems.
          </p>

          {/* Hero Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-[#171717] hover:bg-[#292929] text-white font-medium text-xs sm:text-sm font-mono transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 text-[#D26938]" />
            </button>

            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-md bg-white hover:bg-[#F0EFEB] text-[#171717] border border-[#DFDFDA] font-medium text-xs sm:text-sm font-mono transition-colors flex items-center justify-center gap-2"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4 text-[#D26938]" />
            </button>
          </div>

          {/* Professional Connected Systems Visual Diagram */}
          <div className="mt-14 w-full max-w-5xl p-6 sm:p-8 rounded-xl bg-white border border-[#DFDFDA] shadow-xs text-left">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#DFDFDA] text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-[#171717] font-semibold">Connected Digital Architecture</span>
              </div>
              <span className="text-[#6B6B6B]">ALGorith System Topology &bull; 5 Integrated Layers</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              
              {/* Node 1: Website Interface */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717]">
                  <Globe className="w-4 h-4 text-[#D26938]" />
                  <span>Web Interfaces</span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  Sub-150ms React frontends, responsive mobile layouts, and WCAG AA accessibility.
                </p>
                <div className="text-[10px] font-mono text-[#D26938] font-semibold pt-1">
                  &bull; User Touchpoint
                </div>
              </div>

              {/* Node 2: Digital Infrastructure */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717]">
                  <Server className="w-4 h-4 text-[#D26938]" />
                  <span>Cloud &amp; Hosting</span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  Edge CDN distribution, automated TLS certificates, and daily database backups.
                </p>
                <div className="text-[10px] font-mono text-emerald-700 font-semibold pt-1">
                  &bull; 99.99% Uptime
                </div>
              </div>

              {/* Node 3: Software & APIs */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717]">
                  <Code2 className="w-4 h-4 text-[#D26938]" />
                  <span>APIs &amp; MCP</span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  Bespoke API gateways, webhook pipelines, and CRM/ERP data synchronization.
                </p>
                <div className="text-[10px] font-mono text-[#171717] font-semibold pt-1">
                  &bull; Zero Data Silos
                </div>
              </div>

              {/* Node 4: AI & Automation */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717]">
                  <BrainCircuit className="w-4 h-4 text-[#D26938]" />
                  <span>AI &amp; Automation</span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  Contextual chatbots, goal-oriented AI agents, and automated notification loops.
                </p>
                <div className="text-[10px] font-mono text-[#D26938] font-semibold pt-1">
                  &bull; 24/7 Autonomy
                </div>
              </div>

              {/* Node 5: Business Systems */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#171717]">
                  <Workflow className="w-4 h-4 text-[#D26938]" />
                  <span>Business Systems</span>
                </div>
                <p className="text-xs text-[#6B6B6B]">
                  Online booking, payment gateways, CRM lead forms, and customer portals.
                </p>
                <div className="text-[10px] font-mono text-[#D26938] font-semibold pt-1">
                  &bull; Commercial Flows
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: CORE SERVICE OVERVIEW (Five Categories) */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-[#DFDFDA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-2 font-semibold">
              Core Service Overview
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight mb-2">
              Five Core Service Categories
            </h2>
            <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed">
              We focus our engineering capabilities into five clear, practical categories that build and elevate your digital operations.
            </p>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="text-xs font-mono font-medium text-[#171717] hover:text-[#D26938] transition-colors flex items-center gap-1.5 self-start sm:self-auto shrink-0 pb-1"
          >
            <span>View Full Services Catalogue</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
          </button>
        </div>

        {/* 5 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isFifth = index === 4;

            return (
              <div
                key={service.id}
                onClick={() => onNavigate('services', { service: service.id })}
                className={`p-8 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all cursor-pointer flex flex-col justify-between group shadow-xs ${
                  isFifth ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-md bg-[#F0EFEB] flex items-center justify-center text-[#171717] group-hover:bg-[#171717] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5 text-[#D26938]" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#D26938]">
                      Category {service.letter}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#171717] mb-2 group-hover:text-[#D26938] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#171717] font-medium mb-2 leading-snug">
                    {service.headline}
                  </p>

                  <p className="text-xs text-[#6B6B6B] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2 border-t border-[#DFDFDA] pt-4 mb-6">
                    <div className="text-[11px] font-mono text-[#171717] uppercase tracking-wider font-semibold">
                      Key Capabilities:
                    </div>
                    <div className={isFifth ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2' : 'space-y-2'}>
                      {service.deliverables.map((del, dIdx) => (
                        <div key={dIdx} className="flex items-center gap-2 text-xs text-[#6B6B6B]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D26938] shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono font-medium text-[#171717] pt-2 border-t border-[#DFDFDA]">
                  <span>Explore {service.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D26938] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE ALGORITH TECHNOLOGIES */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-[#DFDFDA]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider font-semibold">
            Technical Credibility &amp; Focus
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight">
            Why Choose ALGorith Technologies
          </h2>
          <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed">
            We partner with businesses to build maintainable, high-performance digital foundations with transparent commitments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => (
            <div
              key={idx}
              className="p-8 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all space-y-3 shadow-xs"
            >
              <div className="text-xs font-mono font-bold text-[#D26938]">
                0{idx + 1}.
              </div>
              <h3 className="font-display text-xl font-bold text-[#171717]">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B6B6B] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: HOW WE WORK (Discover -> Plan -> Build -> Launch & Support) */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-[#DFDFDA]">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider font-semibold">
            Proven Delivery Process
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight">
            How We Work
          </h2>
          <p className="text-[#6B6B6B] text-sm sm:text-base leading-relaxed">
            A disciplined, four-step development approach designed to deliver predictable timelines and transparent outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WORKFLOW_STEPS.map((step) => {
            const StepIcon = step.icon;
            return (
              <div
                key={step.step}
                className="p-6 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all space-y-3 shadow-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#D26938]">
                    Step {step.step}
                  </span>
                  <div className="w-8 h-8 rounded-md bg-[#F0EFEB] flex items-center justify-center text-[#171717]">
                    <StepIcon className="w-4 h-4 text-[#D26938]" />
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[#171717]">
                  {step.name}
                </h3>

                <p className="text-xs text-[#6B6B6B] leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: FEATURED SERVICE PACKAGES */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-[#DFDFDA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-2 font-semibold">
              Structured Engagement
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight mb-2">
              Featured Service Packages
            </h2>
            <p className="text-[#6B6B6B] text-sm">
              Proposed starting price indicators in INR. Fixed scopes designed for rapid implementation.
            </p>
          </div>

          <button
            onClick={() => onNavigate('packages')}
            className="text-xs font-mono font-medium text-[#171717] hover:text-[#D26938] transition-colors flex items-center gap-1.5 self-start sm:self-auto"
          >
            <span>View All 5 Packages</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => onNavigate('packages')}
              className="p-6 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all cursor-pointer flex flex-col justify-between group shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#D26938] uppercase tracking-wider mb-2">
                  <span>Package {pkg.letter}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-[#F0EFEB] text-[#171717] font-semibold">
                    {pkg.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#171717] mb-1 group-hover:text-[#D26938] transition-colors">
                  {pkg.name}
                </h3>
                <div className="text-sm font-bold text-[#171717] font-mono mb-3">
                  {pkg.price} <span className="text-xs text-[#6B6B6B] font-normal">/ {pkg.billing}</span>
                </div>
                <p className="text-xs text-[#6B6B6B] leading-relaxed mb-6">
                  {pkg.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DFDFDA] flex items-center justify-between text-xs font-mono">
                <span className="text-[#171717] font-medium">Discuss Package</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D26938] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE ASSISTANT (Preserving signature feature) */}
      <section id="ai-agent-section" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-b border-[#DFDFDA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1 font-semibold">
                Interactive Scoping
              </div>
              <h2 className="font-display text-3xl font-bold text-[#171717]">
                Meet ALGorith Assistant
              </h2>
            </div>
            <p className="text-[#6B6B6B] text-sm leading-relaxed">
              Explore capabilities, understand technology options, and describe what you are trying to build, automate, or improve.
            </p>
            <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] text-xs font-mono text-[#6B6B6B] space-y-2">
              <div className="font-bold text-[#171717] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D26938]" />
                <span>Deterministic Fallback Engine</span>
              </div>
              <p>
                Grounded strictly in verified ALGorith services, technology stacks, and package specifications.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AIAgentChat onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* SECTION 7: PROJECT ENQUIRY CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-10 sm:p-14 rounded-2xl bg-[#171717] text-white space-y-6 shadow-sm">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider font-semibold">
            Start Your Project
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Have a Digital Project in Mind?
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Tell us about your requirements. We will help identify an appropriate technical solution.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-[#D26938] hover:bg-[#B8582B] text-white font-medium text-xs font-mono transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <span>Submit Project Enquiry</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => onNavigate('services')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-white/10 hover:bg-white/15 text-white border border-white/20 font-medium text-xs font-mono transition-colors flex items-center justify-center gap-2"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4 text-[#D26938]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomeLandingView;
