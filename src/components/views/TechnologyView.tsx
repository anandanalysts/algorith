import React, { useState } from 'react';
import {
  Globe,
  Server,
  Code2,
  BrainCircuit,
  Database,
  Workflow,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Terminal,
  Cpu
} from 'lucide-react';
import { PageView } from '../../types/navigation';

interface TechnologyViewProps {
  onNavigate: (view: PageView) => void;
}

interface TechLayer {
  order: number;
  id: string;
  name: string;
  role: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  components: string[];
  techStack: string[];
}

const TECH_LAYERS: TechLayer[] = [
  {
    order: 1,
    id: 'web-engineering',
    name: 'Frontend & Web Engineering',
    role: 'Presentation & Interface Layer',
    description: 'High-performance, accessible, and responsive user interfaces built with strict TypeScript typing, sub-second routing, and zero layout shift.',
    icon: Globe,
    components: [
      'Component-driven UI architectures with atomic modular design',
      'Accessibility compliance strictly adhering to WCAG 2.1 AA standards',
      'Optimized client bundle sizes (<150kb initial chunk)',
      'Single-page and server-side rendering pipelines'
    ],
    techStack: ['React 19', 'TypeScript', 'Vite / Next.js', 'Tailwind CSS', 'Web Vitals']
  },
  {
    order: 2,
    id: 'cloud-infrastructure',
    name: 'Digital Infrastructure & DevOps',
    role: 'Hosting & Orchestration Layer',
    description: 'Scalable containerized deployment environments with automated CI/CD pipelines, multi-region edge caching, and zero-downtime rolling releases.',
    icon: Server,
    components: [
      'Automated container builds with Docker and minimal scratch images',
      'Edge CDN routing with aggressive asset caching and automated SSL',
      'Infrastructure as code (IaC) for 100% reproducible environments',
      'Automated health checks, self-healing restarts, and telemetry logging'
    ],
    techStack: ['Docker', 'Cloud Run / AWS ECS', 'Cloudflare Edge', 'GitHub Actions', 'Terraform']
  },
  {
    order: 3,
    id: 'software-integrations',
    name: 'Software Integrations & API Gateway',
    role: 'Interoperability & Data Flow Layer',
    description: 'Secure, low-latency API gateways and webhook orchestrators bridging internal databases with third-party tools, payment processors, and SaaS providers.',
    icon: Code2,
    components: [
      'Cryptographically signed webhook endpoints with replay prevention',
      'Token bucket rate limiting and automatic circuit breaker failovers',
      'Bidirectional schema mapping and data normalization engines',
      'High-throughput message brokers and asynchronous job workers'
    ],
    techStack: ['RESTful APIs', 'GraphQL', 'Webhooks', 'OAuth 2.0 / SAML', 'Message Queues']
  },
  {
    order: 4,
    id: 'ai-agents',
    name: 'AI Solutions & Autonomous Agents',
    role: 'Cognitive Inference & Agent Loop Layer',
    description: 'Goal-oriented AI agents constrained by deterministic fallback schemas, zero-retention private inference proxies, and grounded tool-calling capabilities.',
    icon: BrainCircuit,
    components: [
      'Multi-agent task orchestration with context memory and reflection loops',
      'Hybrid dense-sparse vector RAG retrieval grounded in verified facts',
      'Server-side proxy architectures preventing client-side API key leakage',
      'Deterministic output schema validation and graceful fallback handlers'
    ],
    techStack: ['Gemini 2.5', 'Vector Embeddings', 'Function Calling', 'Strict JSON Schemas', 'RAG']
  },
  {
    order: 5,
    id: 'data-persistence',
    name: 'Data Architecture & Storage',
    role: 'Persistence & Transactional Layer',
    description: 'ACID-compliant relational databases, low-latency caching layers, and analytical stores designed for high concurrency and auditability.',
    icon: Database,
    components: [
      'Normalized relational schemas with strict foreign key constraints',
      'Sub-millisecond in-memory caching and session state stores',
      'Automated point-in-time database backups and replication',
      'Granular row-level security (RLS) and encrypted columns at rest'
    ],
    techStack: ['PostgreSQL', 'Redis', 'Drizzle ORM', 'SQLite (Client)', 'Encrypted Storage']
  },
  {
    order: 6,
    id: 'business-automation',
    name: 'Business Automation & Schedulers',
    role: 'Process Execution & Workflow Layer',
    description: 'Reliable background worker loops, cron schedulers, and event-driven automation pipelines removing repetitive human operational overhead.',
    icon: Workflow,
    components: [
      'Deterministic cron execution with distributed lock management',
      'Automated document generation (PDF invoices, contracts, receipts)',
      'Multi-channel notification dispatchers (Email, SMS, Webhooks)',
      'Immutable audit trail recording every automated state transition'
    ],
    techStack: ['Cron Schedulers', 'Background Workers', 'PDF Engines', 'Idempotency Keys']
  }
];

const ENGINEERING_PRINCIPLES = [
  {
    title: 'Engineering First',
    description: 'We prioritize durable architecture, maintainability, and clean code over fragile hype and disposable marketing templates.'
  },
  {
    title: 'Zero Vendor Lock-In',
    description: 'Clients retain 100% intellectual property ownership. We use standard open formats, clean TypeScript, and portable container configurations.'
  },
  {
    title: 'Deterministic Guardrails',
    description: 'AI and automated systems are strictly bounded by typed contracts, schema validation, and verified company knowledge matrices.'
  },
  {
    title: 'Performance Discipline',
    description: 'Sub-150ms page load benchmarks, lightweight bundle sizes, and efficient database indexing to guarantee responsive operations.'
  },
  {
    title: 'Security by Default',
    description: 'TLS 1.3 everywhere, zero client-exposed secrets, parameterized SQL queries, and principle-of-least-privilege access policies.'
  },
  {
    title: 'Measurable Business Value',
    description: 'Every technical component is engineered to solve a clear business challenge: reducing manual drag, speeding up turnaround, or enabling growth.'
  }
];

export const TechnologyView: React.FC<TechnologyViewProps> = ({ onNavigate }) => {
  const [activeTierIndex, setActiveTierIndex] = useState<number>(0);
  const activeLayer = TECH_LAYERS[activeTierIndex];
  const ActiveIcon = activeLayer.icon;

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-2">
            Engineering Standards &amp; Architecture
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Technology Architecture
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
            The foundational engineering stack behind ALGorith&apos;s websites, digital infrastructure, software integrations, AI systems, and automation.
          </p>
        </div>
      </section>

      {/* 6-Layer Architecture Stack */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#DFDFDA]">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1">
            System Stack
          </div>
          <h2 className="font-display text-3xl font-bold text-[#171717] tracking-tight mb-2">
            Six Structural Architecture Layers
          </h2>
          <p className="text-[#6B6B6B] text-sm">
            Select a layer to inspect its components, design patterns, and engineering technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Layer Selector Column */}
          <div className="lg:col-span-5 space-y-2">
            {TECH_LAYERS.map((layer, idx) => {
              const isSelected = activeTierIndex === idx;
              const Icon = layer.icon;

              return (
                <div
                  key={layer.id}
                  onClick={() => setActiveTierIndex(idx)}
                  className={`p-4 rounded-xl cursor-pointer border transition-all flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-[#171717] shadow-xs'
                      : 'bg-[#F0EFEB] border-[#DFDFDA] hover:bg-white hover:border-[#171717]/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded font-mono text-xs font-bold flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#171717] text-white'
                        : 'bg-white text-[#6B6B6B] border border-[#DFDFDA]'
                    }`}>
                      0{layer.order}
                    </span>
                    <div>
                      <div className="font-display font-bold text-sm text-[#171717]">
                        {layer.name}
                      </div>
                      <div className="text-xs font-mono text-[#6B6B6B]">
                        {layer.role}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className={`w-4 h-4 transition-transform ${
                    isSelected ? 'text-[#D26938] translate-x-1' : 'text-[#6B6B6B]'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Layer Inspector Detail */}
          <div className="lg:col-span-7 bg-white border border-[#DFDFDA] rounded-xl p-7 sm:p-9 space-y-6 shadow-xs">
            <div className="border-b border-[#DFDFDA] pb-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono text-[#D26938] uppercase tracking-wider font-semibold">
                  Layer 0{activeLayer.order} Specifications
                </div>
                <h3 className="font-display text-2xl font-bold text-[#171717] mt-1">
                  {activeLayer.name}
                </h3>
              </div>
              <span className="text-xs font-mono text-[#171717] bg-[#F0EFEB] px-2.5 py-1 rounded border border-[#DFDFDA] font-medium whitespace-nowrap">
                {activeLayer.role}
              </span>
            </div>

            <p className="text-[#252525] text-sm leading-relaxed">
              {activeLayer.description}
            </p>

            <div className="space-y-2">
              <div className="text-xs font-mono text-[#171717] font-bold uppercase tracking-wider">
                Internal Modules &amp; Subsystems:
              </div>
              <div className="space-y-2">
                {activeLayer.components.map((comp, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#252525]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#D26938] shrink-0 mt-0.5" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-[#DFDFDA]">
              <div className="text-xs font-mono text-[#6B6B6B] uppercase tracking-wider mb-2 font-semibold">
                Technologies &amp; Protocols:
              </div>
              <div className="flex flex-wrap gap-2">
                {activeLayer.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[#F0EFEB] text-[#171717] border border-[#DFDFDA] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-[#DFDFDA]">
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1">
            Engineering Constitution
          </div>
          <h2 className="font-display text-3xl font-bold text-[#171717] tracking-tight mb-2">
            Engineering Principles
          </h2>
          <p className="text-[#6B6B6B] text-sm">
            The fundamental design constraints governing every system and line of code we engineer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENGINEERING_PRINCIPLES.map((p, idx) => (
            <div key={idx} className="p-6 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all space-y-3 shadow-xs">
              <div className="text-xs font-mono text-[#D26938] font-bold">
                0{idx + 1}.
              </div>
              <h3 className="font-display text-lg font-bold text-[#171717]">
                {p.title}
              </h3>
              <p className="text-[#6B6B6B] text-xs sm:text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Security & Private VPC Deployment */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-10 sm:p-12 rounded-xl bg-white border border-[#DFDFDA] space-y-6 shadow-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#171717] font-semibold">
            <Lock className="w-3.5 h-3.5 text-[#D26938]" />
            <span>ENTERPRISE SECURITY &amp; COMPLIANCE</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
            Zero Data Retention &amp; Private VPC Deployment
          </h2>

          <p className="text-[#6B6B6B] text-sm max-w-xl mx-auto leading-relaxed">
            All AI agents, databases, and custom software platforms can be deployed inside your own private cloud account (AWS, GCP, Azure) with zero third-party data retention and end-to-end encryption.
          </p>

          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors shadow-xs inline-flex items-center gap-2"
            >
              <span>Discuss Technical Requirements</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
