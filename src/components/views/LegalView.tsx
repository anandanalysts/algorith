import React, { useState } from 'react';
import { ShieldCheck, FileText, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { COMPANY } from '../../config';
import { PageView } from '../../types/navigation';

interface LegalViewProps {
  onNavigate: (view: PageView) => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>('privacy');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Legal Documentation &amp; Governance</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Legal &amp; Privacy
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
            Transparent policies governing project scoping, data protection, technical service delivery, and terms of engagement.
          </p>

          {/* Legal Notice Banner */}
          <div className="mt-6 inline-flex items-center gap-2 text-xs font-mono text-[#6B6B6B] bg-white border border-[#DFDFDA] px-4 py-2 rounded-md max-w-2xl mx-auto shadow-2xs">
            <AlertCircle className="w-4 h-4 text-[#D26938] shrink-0" />
            <span>
              Starter template content. Business-specific placeholders marked with brackets [like this] must be reviewed by legal counsel prior to formal publication.
            </span>
          </div>

          {/* Navigation Toggle */}
          <div className="mt-8 flex justify-center gap-3">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-5 py-2.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-2 ${
                activeTab === 'privacy'
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#D26938]" />
              <span>Privacy Policy</span>
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`px-5 py-2.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-2 ${
                activeTab === 'terms'
                  ? 'bg-[#171717] text-white shadow-xs'
                  : 'bg-white border border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
              }`}
            >
              <FileText className="w-4 h-4 text-[#D26938]" />
              <span>Terms &amp; Conditions</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-xl bg-white border border-[#DFDFDA] shadow-xs space-y-10">
          
          {/* Section 1: Privacy Policy */}
          {activeTab === 'privacy' && (
            <div className="space-y-8">
              <div className="border-b border-[#DFDFDA] pb-6">
                <span className="text-xs font-mono text-[#D26938] uppercase font-bold tracking-wider">
                  Data Governance
                </span>
                <h2 className="font-display text-3xl font-bold text-[#171717] mt-1">
                  Privacy Policy
                </h2>
                <p className="text-xs font-mono text-[#6B6B6B] mt-1">
                  Last updated: [To be completed: Current Date, e.g. January 2026] &bull; Version 1.0
                </p>
              </div>

              {/* 1. Information Collected */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  1. Information Collected Through Enquiry Forms
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  When you submit a project enquiry through the ALGorith Technologies website (www.algorith.in), we collect information that you voluntarily provide to evaluate technical requirements. This includes:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li><strong>Contact Details:</strong> Your full name, email address, optional phone number, and optional business name.</li>
                  <li><strong>Project Specifications:</strong> Selected service category, estimated budget range, desired timeline, and project description.</li>
                  <li><strong>Technical Logs:</strong> Minimal operational telemetry such as timestamp, user agent, and anonymous browser metadata strictly used to prevent spam and abuse.</li>
                </ul>
              </div>

              {/* 2. Intended Use */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  2. Intended Use of Submitted Information
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  The data collected is utilized solely for legitimate business operations and project discovery:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li>Assessing technical feasibility, architecture requirements, and milestone scoping.</li>
                  <li>Communicating directly regarding your project enquiry via your preferred contact channel (Email, Phone, WhatsApp).</li>
                  <li>Generating formal project proposals, scope documentation, and service quotes.</li>
                  <li>We do not sell, rent, monetize, or trade your personal or business data to third-party advertisers or brokers.</li>
                </ul>
              </div>

              {/* 3. Third-Party Services */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  3. Third-Party Services and Integrations
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  Our website and internal tools may utilize vetted third-party service providers to securely handle operations:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li><strong>Cloud Infrastructure &amp; CDN:</strong> [To be completed: e.g. Cloudflare, Vercel, or Google Cloud Platform] for hosting and edge caching.</li>
                  <li><strong>Analytics:</strong> Minimal, privacy-respecting telemetry to monitor page performance and uptime without intrusive tracking cookies.</li>
                  <li><strong>Client Communications:</strong> Secure email delivery infrastructure ([To be completed: e.g. Google Workspace / Amazon SES]).</li>
                </ul>
              </div>

              {/* 4. Data Protection Practices */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  4. Data Protection Practices
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  We implement industry-standard administrative, physical, and technical safeguards to protect your personal and proprietary business information:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li>All traffic between your browser and our servers is encrypted in transit using Transport Layer Security (TLS 1.3 / HTTPS).</li>
                  <li>Access to submitted enquiries is restricted exclusively to authorized engineering and project management leads.</li>
                  <li>Project submissions are retained only as long as necessary to fulfill project evaluation or comply with applicable legal records obligations.</li>
                </ul>
              </div>

              {/* 5. Contact for Privacy Inquiries */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2 text-xs font-mono">
                <div className="font-bold text-[#171717]">Privacy Inquiries &amp; Data Rights:</div>
                <p className="text-[#6B6B6B]">
                  To request access, correction, or deletion of information submitted through this website, contact: <a href={`mailto:${COMPANY.email}`} className="text-[#D26938] underline font-semibold">{COMPANY.email}</a>.
                </p>
                <p className="text-[#6B6B6B]">
                  [To be completed: Legal entity registration details, registered address, and jurisdiction: {COMPANY.legalName}, India].
                </p>
              </div>
            </div>
          )}

          {/* Section 2: Terms & Conditions */}
          {activeTab === 'terms' && (
            <div className="space-y-8">
              <div className="border-b border-[#DFDFDA] pb-6">
                <span className="text-xs font-mono text-[#D26938] uppercase font-bold tracking-wider">
                  Service Engagement Agreement
                </span>
                <h2 className="font-display text-3xl font-bold text-[#171717] mt-1">
                  Terms &amp; Conditions
                </h2>
                <p className="text-xs font-mono text-[#6B6B6B] mt-1">
                  Last updated: [To be completed: Current Date, e.g. January 2026] &bull; Version 1.0
                </p>
              </div>

              {/* 1. Service Scope and Project Changes */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  1. Service Scope, Payment Terms and Project Changes
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  All engineering engagements, whether fixed-scope packages or bespoke implementations, are executed pursuant to a written Project Scope of Work (SOW):
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li><strong>Scope Definition:</strong> Deliverables, technical boundaries, and milestones are explicitly defined in the SOW before kickoff.</li>
                  <li><strong>Payment Terms:</strong> Milestone-based invoicing (typically 50% mobilization advance and 50% upon deployment/handover, unless otherwise agreed in writing).</li>
                  <li><strong>Project Scope Changes:</strong> Any request for features, revisions, or third-party integrations outside the agreed SOW will be scoped as a separate Change Order with revised timeline and fee estimates.</li>
                  <li><strong>Indicative Pricing:</strong> Prices displayed on the Service Packages page are proposed starting price indicators in INR and do not constitute a binding legal contract until formalized in a signed SOW.</li>
                </ul>
              </div>

              {/* 2. Third-Party Fees and Subscriptions */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  2. Third-Party Fees and Subscription Costs
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  Client is solely responsible for accounts and fees charged by third-party providers required for project operation:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li>Domain registration, DNS hosting, and renewal fees.</li>
                  <li>Cloud server hosting infrastructure (e.g. AWS, GCP, Vercel, Supabase, Cloudflare).</li>
                  <li>Third-party SaaS software subscriptions (e.g. CRM licenses, payment gateway transaction fees, SMS/WhatsApp API gateway charges).</li>
                  <li>AI model inference token usage costs billed by LLM providers (e.g. Google Gemini, Anthropic, OpenAI).</li>
                </ul>
              </div>

              {/* 3. Maintenance and Support Limitations */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  3. Website Maintenance and Support Limitations
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  Upon completion of standard project delivery, ALGorith Technologies provides a 14-day warranty period covering bug fixes for issues directly related to the delivered scope of work. Ongoing support requires an active Digital Infrastructure Care plan or retainer agreement.
                </p>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  Maintenance plans cover agreed uptime checks, routine security patches, and minor updates within defined hourly limits. Maintenance plans do not cover major structural redesigns, deep database rewrites, or resolving outages caused by client modifications or third-party provider failures.
                </p>
              </div>

              {/* 4. Intellectual Property and Acceptable Use */}
              <div className="space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171717]">
                  4. Intellectual Property and Acceptable Use
                </h3>
                <p className="text-sm text-[#6B6B6B] leading-relaxed">
                  We believe in total intellectual property freedom for our clients:
                </p>
                <ul className="list-disc pl-5 text-sm text-[#6B6B6B] space-y-1.5">
                  <li><strong>Client Ownership:</strong> Upon receipt of full payment, all custom source code, proprietary algorithms, design assets, and database schemas developed for the project become 100% the property of the client.</li>
                  <li><strong>Pre-Existing Tools:</strong> Standard open-source libraries (e.g. React, Tailwind CSS, Lucide icons) remain licensed under their respective MIT/Apache licenses.</li>
                  <li><strong>Acceptable Use:</strong> Clients warrant that all content, copy, trademarks, and media provided to ALGorith Technologies for inclusion do not infringe upon any third-party intellectual property or violate applicable laws.</li>
                </ul>
              </div>

              {/* 5. Limitation of Liability */}
              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] space-y-2 text-xs font-mono">
                <div className="font-bold text-[#171717]">Limitation of Liability &amp; Governing Law:</div>
                <p className="text-[#6B6B6B]">
                  To the maximum extent permitted by applicable law, ALGorith Technologies shall not be liable for indirect, incidental, or consequential damages arising from service usage or third-party downtime.
                </p>
                <p className="text-[#6B6B6B]">
                  [To be completed: Governing law and dispute resolution jurisdiction, e.g., Courts of India].
                </p>
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 text-center border-t border-[#DFDFDA] bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display text-2xl font-bold text-[#171717] mb-2">
            Have questions regarding scope or policies?
          </h3>
          <p className="text-[#6B6B6B] text-sm mb-6">
            Our engineering and project team is available to discuss specifics for your engagement.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-2.5 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors inline-flex items-center gap-2 shadow-xs"
          >
            <span>Contact Our Team</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
          </button>
        </div>
      </section>

    </div>
  );
};

export default LegalView;
