import React, { useEffect } from 'react';
import {
  Globe,
  Server,
  Code2,
  BrainCircuit,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Terminal,
  Cpu,
  Layers,
  ExternalLink,
  Workflow
} from 'lucide-react';
import { PageView } from '../../types/navigation';

interface ServicesViewProps {
  onNavigate: (view: PageView, extra?: { service?: string }) => void;
  initialServiceId?: string;
}

export interface ServiceCategory {
  id: string;
  order: string;
  letter: string;
  title: string;
  categoryTag: string;
  headline: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  serviceItems: {
    name: string;
    description: string;
  }[];
  architectureHighlights: string[];
  inquiryScope: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'website-development',
    order: '01',
    letter: 'A',
    title: 'Website Development',
    categoryTag: 'Web Development & Modern Frontends',
    headline: 'High-performance, accessible, and responsive websites engineered for speed and conversion.',
    description: 'From static landing pages to complex dynamic web applications and interactive 3D digital experiences, we build modern websites using clean code, robust architectures, and uncompromising design standards.',
    icon: Globe,
    accentColor: '#D26938',
    serviceItems: [
      {
        name: 'Basic business websites',
        description: 'Clean, professional informational websites that establish authority and credibility for companies.'
      },
      {
        name: 'Static websites and landing pages',
        description: 'Blazing-fast, SEO-optimized landing pages engineered for lead generation, campaigns, and high conversion.'
      },
      {
        name: 'Dynamic and database-driven websites',
        description: 'Full-stack web applications with authenticated user flows, interactive portals, and real-time database backends.'
      },
      {
        name: 'Interactive and 3D websites',
        description: 'Immersive visual storytelling utilizing WebGL, Three.js, spatial interactions, and interactive canvas components.'
      },
      {
        name: 'Website redesign and modernization',
        description: 'Upgrading legacy, slow, or outdated web codebases into modern, performant, mobile-first architectures.'
      },
      {
        name: 'Responsive website development',
        description: 'Flawless presentation and touch-optimized navigation across desktop, laptop, tablet, and mobile displays.'
      },
      {
        name: 'Website maintenance and optimization',
        description: 'Ongoing speed tuning, Core Web Vitals audits, security patches, accessibility reviews, and content updates.'
      }
    ],
    architectureHighlights: [
      'React 19 & TypeScript typing',
      'Sub-150ms First Contentful Paint',
      'WCAG AA accessibility adherence',
      'Zero layout shift (CLS < 0.05)',
      '100% intellectual property ownership'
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
    description: 'We handle the critical technical plumbing that powers modern digital operations: from secure domain registration and custom business emails to managed cloud hosting, SSL certificates, and automated backup routines.',
    icon: Server,
    accentColor: '#D26938',
    serviceItems: [
      {
        name: 'Domain registration assistance',
        description: 'Strategic registry consultation, ownership verification, registrar locking, and brand domain management.'
      },
      {
        name: 'DNS configuration',
        description: 'Authoritative nameserver routing, record configuration (A, CNAME, ALIAS, CAA, TXT), and global propagation.'
      },
      {
        name: 'Web hosting and deployment',
        description: 'Zero-downtime hosting environments, containerized setups, edge CDN caching, and automated deployment pipelines.'
      },
      {
        name: 'Business email setup',
        description: 'Professional domain email configuration with strict SPF, DKIM, and DMARC authentication to prevent spoofing.'
      },
      {
        name: 'SSL configuration',
        description: 'End-to-end TLS/SSL certificate provisioning, automated auto-renewal, and strict HTTPS redirection.'
      },
      {
        name: 'Website backups and security configuration',
        description: 'Automated periodic database snapshots, off-site redundancy, firewall rules, and DDoS protection layers.'
      },
      {
        name: 'Website migration and technical maintenance',
        description: 'Seamless server-to-server migrations with zero downtime, data parity verification, and ongoing health checks.'
      }
    ],
    architectureHighlights: [
      'Automated SSL & TLS 1.3 encryption',
      'Hardened SPF / DKIM / DMARC records',
      'Automated multi-region backup schedules',
      'Edge CDN caching & DDoS mitigation',
      'High availability target 99.99%'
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
    description: 'Eliminate disconnected data silos and manual double-entry. We build custom API bridges, database architectures, CRM connectors, operational dashboards, and next-generation Model Context Protocol (MCP) integrations.',
    icon: Code2,
    accentColor: '#D26938',
    serviceItems: [
      {
        name: 'Database design and management',
        description: 'Relational (PostgreSQL) and document database modeling, index optimization, migration scripts, and ACID integrity.'
      },
      {
        name: 'API development and integration',
        description: 'Bespoke RESTful and GraphQL APIs engineered with cryptographic token authentication, rate limiting, and docs.'
      },
      {
        name: 'Third-party software integrations',
        description: 'Connecting external SaaS tools, payment gateways, messaging services, and analytics endpoints via verified webhooks.'
      },
      {
        name: 'CRM and business tool integrations',
        description: 'Two-way synchronization between customer relationship platforms, ERPs, accounting systems, and marketing stacks.'
      },
      {
        name: 'Custom dashboards and web applications',
        description: 'Internal operations portals, business metric visualizations, role-based admin panels, and workflow trackers.'
      },
      {
        name: 'MCP (Model Context Protocol) integration and development',
        description: 'Architecting standardized MCP servers and clients to connect LLMs directly to your business databases and tools.'
      }
    ],
    architectureHighlights: [
      'Model Context Protocol (MCP) compliance',
      'HMAC webhook signature validation',
      'Token bucket rate limiting & retries',
      'Type-safe database schemas with Drizzle/ORM',
      'Audit logging & payload tracing'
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
    description: 'Harness the power of practical artificial intelligence without reckless hallucinations. We integrate intelligent website chatbots, task-executing AI assistants, automated data processing pipelines, and autonomous support workflows.',
    icon: BrainCircuit,
    accentColor: '#D26938',
    serviceItems: [
      {
        name: 'Website chatbot development',
        description: 'Context-aware interactive chatbots that answer customer questions, qualify leads, and guide visitors 24/7.'
      },
      {
        name: 'AI assistant integration',
        description: 'Embedding tailored generative AI assistants into company software to assist staff with queries and synthesis.'
      },
      {
        name: 'AI agent development',
        description: 'Autonomous goal-seeking agents with tool-calling capabilities, strict guardrails, and deterministic fallbacks.'
      },
      {
        name: 'Business workflow automation',
        description: 'Connecting software events to trigger multi-step background actions without manual human intervention.'
      },
      {
        name: 'Automated notifications and data processing',
        description: 'Automated Slack/Email/WhatsApp alerts, PDF document generation, scheduled reporting, and data transformations.'
      },
      {
        name: 'AI-powered customer support workflows',
        description: 'Automated ticket triaging, semantic FAQ retrieval, sentiment analysis, and intelligent routing to human staff.'
      },
      {
        name: 'Integration of AI tools into existing systems',
        description: 'Embedding modern LLMs (Gemini, Claude, OpenAI) into your existing workflows, CRMs, and proprietary backends.'
      }
    ],
    architectureHighlights: [
      'Grounded RAG on company documentation',
      'Strict JSON schema validation on outputs',
      'Secure server inference (no client API keys)',
      'Deterministic fallback rule engines',
      'Human-in-the-loop escalation paths'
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
    accentColor: '#D26938',
    serviceItems: [
      {
        name: 'Online booking and appointment systems',
        description: 'Interactive scheduling calendars, automated appointment confirmations, timezone handling, and calendar synchronization (Google / Outlook).'
      },
      {
        name: 'Payment gateway integration',
        description: 'Secure checkout flows, recurring billing subscriptions, invoice reconciliation, and domestic and international gateway integrations (Stripe, Razorpay, UPI).'
      },
      {
        name: 'Lead forms and CRM integrations',
        description: 'High-conversion interactive lead capture forms with instant validation, spam protection, and two-way CRM record creation (HubSpot, Zoho, Salesforce).'
      },
      {
        name: 'Customer portals and workflow systems',
        description: 'Secure authenticated client dashboards, project progress tracking, document management, and custom business workflow engines.'
      }
    ],
    architectureHighlights: [
      'PCI-DSS compliant payment processing',
      'Two-way calendar & CRM event synchronization',
      'Role-based client portal access (RBAC)',
      'Real-time webhook handlers & retries',
      'Sub-second form validation & response'
    ],
    inquiryScope: 'Business Systems'
  }
];

export const ServicesView: React.FC<ServicesViewProps> = ({ onNavigate, initialServiceId }) => {
  const scrollToCategory = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (!initialServiceId) return;
    const timer = window.setTimeout(() => {
      scrollToCategory(initialServiceId);
    }, 60);
    return () => window.clearTimeout(timer);
  }, [initialServiceId]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Comprehensive Service Catalogue</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Services
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
            We design and develop websites, connect digital systems, and implement intelligent solutions that help businesses work better.
          </p>

          {/* Quick Category Anchors */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => scrollToCategory(cat.id)}
                className="text-xs font-mono px-3.5 py-1.5 rounded-md bg-white border border-[#DFDFDA] hover:border-[#171717] text-[#171717] hover:text-[#D26938] transition-all shadow-2xs cursor-pointer"
              >
                <span className="text-[#D26938] font-bold mr-1.5">{cat.letter}.</span>
                {cat.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5 Core Categories Catalogue */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {SERVICE_CATEGORIES.map((category) => {
          const Icon = category.icon;

          return (
            <div
              key={category.id}
              id={category.id}
              className="scroll-mt-24 p-8 sm:p-12 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717]/40 transition-all shadow-xs"
            >
              {/* Category Header */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-[#DFDFDA]">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D26938] uppercase font-bold tracking-wider">
                    <span>Category {category.letter}</span>
                    <span>&bull;</span>
                    <span>{category.categoryTag}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#F0EFEB] flex items-center justify-center text-[#171717] shrink-0">
                      <Icon className="w-5 h-5 text-[#D26938]" />
                    </div>
                    <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#171717] tracking-tight">
                      {category.letter}. {category.title}
                    </h2>
                  </div>

                  <p className="text-base sm:text-lg font-medium text-[#171717] pt-1 leading-snug">
                    {category.headline}
                  </p>

                  <p className="text-sm text-[#6B6B6B] leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Direct Enquiry Button */}
                <div className="shrink-0 pt-2 lg:pt-0">
                  <button
                    onClick={() => onNavigate('contact', { service: category.inquiryScope })}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-all shadow-xs group"
                  >
                    <span>Enquire About {category.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#D26938] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Service Items Grid (The full specific catalogue list) */}
              <div className="pt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#171717] font-bold">
                    Included Service Offerings ({category.serviceItems.length} Specialties):
                  </h3>
                  <span className="text-[11px] font-mono text-[#6B6B6B]">
                    Customized to your project scope
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.serviceItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] hover:border-[#171717]/30 transition-colors flex items-start gap-3.5"
                    >
                      <div className="w-5 h-5 rounded-full bg-white border border-[#DFDFDA] flex items-center justify-center text-[#D26938] shrink-0 mt-0.5 shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-sm font-semibold text-[#171717]">
                          {item.name}
                        </div>
                        <p className="text-xs text-[#6B6B6B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Architecture & Rigor Highlights */}
              <div className="mt-8 pt-6 border-t border-[#DFDFDA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-[#6B6B6B] uppercase font-semibold mr-1">
                    Standards:
                  </span>
                  {category.architectureHighlights.map((hl, hIdx) => (
                    <span
                      key={hIdx}
                      className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#F0EFEB] text-[#252525] border border-[#DFDFDA]"
                    >
                      {hl}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => onNavigate('contact', { service: category.inquiryScope })}
                  className="text-xs font-mono text-[#D26938] hover:text-[#171717] font-semibold inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <span>Request Scoping &rarr;</span>
                </button>
              </div>

            </div>
          );
        })}
      </section>

      {/* Comparison with Packages CTA */}
      <section className="py-20 text-center border-t border-[#DFDFDA] bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-2 font-semibold">
            Ready to Scope Your Requirements?
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] mb-3">
            Looking for structured, fixed-scope engagement options?
          </h2>
          <p className="text-[#6B6B6B] text-sm mb-8 leading-relaxed">
            In addition to custom bespoke engineering, we offer structured service packages with transparent starting price ranges in INR.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors inline-flex items-center justify-center gap-2 shadow-xs"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
            <button
              onClick={() => onNavigate('packages')}
              className="w-full sm:w-auto px-6 py-3 rounded-md bg-[#F0EFEB] hover:bg-[#DFDFDA] text-[#171717] text-xs font-mono font-medium transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Explore Service Packages</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesView;
