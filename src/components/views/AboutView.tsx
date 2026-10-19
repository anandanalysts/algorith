import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Code2,
  BrainCircuit,
  Workflow,
  Globe,
  Terminal,
  Server,
  Layers,
  Search,
  FileCode,
  Rocket
} from 'lucide-react';
import { COMPANY } from '../../config';
import { PageView } from '../../types/navigation';

interface AboutViewProps {
  onNavigate: (view: PageView) => void;
}

const FOUR_STEP_WORKFLOW = [
  {
    step: '01',
    name: 'Discover',
    tagline: 'Technical Discovery & Problem Definition',
    description: 'We evaluate your business problem, review existing tools and workflows, and identify true bottlenecks before writing any code.',
    icon: Search
  },
  {
    step: '02',
    name: 'Plan',
    tagline: 'Clear Scope & Architecture Blueprint',
    description: 'We define the technical blueprint, data schemas, API contracts, milestones, and deliverable commitments with complete transparency.',
    icon: FileCode
  },
  {
    step: '03',
    name: 'Build',
    tagline: 'Disciplined Implementation',
    description: 'We engineer with strict TypeScript strictness, accessible frontend components, reliable API endpoints, and clean modular boundaries.',
    icon: Terminal
  },
  {
    step: '04',
    name: 'Launch & Support',
    tagline: 'Deployment & Ongoing Reliability',
    description: 'We test across environments, deploy to production with zero downtime, configure automated backups, and provide reliable support.',
    icon: Rocket
  }
];

const PHILOSOPHY_PRINCIPLES = [
  {
    number: '01',
    title: 'Practical Solutions Over Hype',
    description: 'We build technology to solve tangible business friction. We never implement complex tools or ungrounded AI where a fast, clean, well-tested workflow delivers better results.'
  },
  {
    number: '02',
    title: 'Commitment to Clear Project Scope',
    description: 'Every project begins with transparent boundaries, documented deliverables, and agreed milestones. No hidden fees, ambiguous timelines, or scope creep.'
  },
  {
    number: '03',
    title: 'Total Code & Asset Ownership',
    description: 'Clients retain 100% intellectual property ownership of their source code, database schemas, credentials, and digital assets. Zero proprietary vendor lock-in.'
  },
  {
    number: '04',
    title: 'Built to Scale Seamlessly',
    description: 'We adhere to clean architecture principles and modern engineering standards so your digital systems remain maintainable and adapt as your business grows.'
  }
];

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold">
            <span>Brand &amp; Engineering Philosophy</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Technology Should Solve Real Business Problems.
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-3xl mx-auto leading-relaxed">
            We design and develop websites, connect digital systems, and implement intelligent solutions that help businesses work better.
          </p>
        </div>
      </section>

      {/* Main Narrative & Philosophy */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Brand Introduction */}
        <div className="p-8 sm:p-12 rounded-xl bg-white border border-[#DFDFDA] space-y-5 shadow-xs">
          <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider font-semibold">
            Brand Introduction
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
            Establishing and improving digital foundations for modern businesses.
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed">
            <p>
              <strong className="text-[#171717]">ALGorith Technologies</strong> is a technology services brand dedicated to helping businesses establish, modernize, and scale their digital foundations. We operate at the intersection of modern web development, resilient digital infrastructure, seamless software integrations, and practical AI automation.
            </p>
            <p>
              In a digital landscape filled with bloated software suites and over-engineered promises, we focus on engineering that directly moves the needle for business operations. Whether launching a new web portal, automating customer intake, or connecting disparate business tools, we engineer clean, reliable technical systems tailored to your specific requirements.
            </p>
          </div>
        </div>

        {/* 4-Step Workflow: Discover -> Plan -> Build -> Launch & Support */}
        <div className="space-y-8">
          <div>
            <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1 font-semibold">
              Our Methodology
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
              A Four-Step Workflow: Discover &rarr; Plan &rarr; Build &rarr; Launch &amp; Support
            </h3>
            <p className="text-[#6B6B6B] text-sm mt-1">
              A structured implementation approach that eliminates guesswork and delivers predictable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_STEP_WORKFLOW.map((wf) => {
              const StepIcon = wf.icon;
              return (
                <div
                  key={wf.step}
                  className="p-6 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#D26938]">
                        Step {wf.step}
                      </span>
                      <div className="w-8 h-8 rounded-md bg-[#F0EFEB] flex items-center justify-center text-[#171717]">
                        <StepIcon className="w-4 h-4 text-[#D26938]" />
                      </div>
                    </div>

                    <h4 className="font-display text-xl font-bold text-[#171717]">
                      {wf.name}
                    </h4>

                    <div className="text-xs font-mono text-[#171717] font-semibold">
                      {wf.tagline}
                    </div>

                    <p className="text-xs text-[#6B6B6B] leading-relaxed pt-1">
                      {wf.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Principles & Practical Approach */}
        <div className="space-y-8">
          <div>
            <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1 font-semibold">
              Core Principles
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
              Our Technology and Service Philosophy
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PHILOSOPHY_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="p-6 rounded-xl bg-white border border-[#DFDFDA] hover:border-[#171717] transition-all space-y-3 shadow-xs"
              >
                <div className="text-xs font-mono font-bold text-[#D26938]">
                  {principle.number}.
                </div>
                <h4 className="font-display text-lg font-bold text-[#171717]">
                  {principle.title}
                </h4>
                <p className="text-[#6B6B6B] text-xs sm:text-sm leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center border-t border-[#DFDFDA] bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] mb-3">
            Have a Digital Project in Mind?
          </h2>
          <p className="text-[#6B6B6B] text-sm mb-6">
            Tell us about your requirements. We will help identify an appropriate technical solution.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors inline-flex items-center gap-2 shadow-xs"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="px-6 py-2.5 rounded-md bg-[#F0EFEB] hover:bg-[#DFDFDA] text-[#171717] text-xs font-mono font-medium transition-colors inline-flex items-center gap-2"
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

export default AboutView;
