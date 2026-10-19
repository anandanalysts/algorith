/**
 * Verified ALGorith Company Knowledge Base
 */

export interface VerifiedCompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  positioning: string;
  corePhilosophy: string[];
  summary: string;
  fourPillars: { title: string; description: string }[];
  headquarters: string;
  channels: { email: string; phone: string; website: string };
}

export const VERIFIED_COMPANY_KNOWLEDGE: VerifiedCompanyInfo = {
  name: "ALGorith Technologies",
  legalName: "ALGorith Technologies",
  tagline: "Build Smarter. Go Digital. Scale Better.",
  positioning: "Website Development • Digital Infrastructure • Software Integrations • AI Solutions • Business Automation",
  corePhilosophy: ["THINK", "BUILD", "AUTOMATE", "GROW"],
  summary: "ALGorith Technologies is a technology partner specializing in website development, digital infrastructure, software integrations, AI solutions, and business automation. We design and develop websites, connect digital systems, and implement intelligent solutions that help businesses work better.",
  fourPillars: [
    {
      title: "Business-First Engineering",
      description: "Technology engineered to directly solve operational bottlenecks, streamline digital workflows, and deliver measurable business value."
    },
    {
      title: "Intelligent Systems & Automation",
      description: "Modern websites and software connected seamlessly with intelligent workflows, reliable data pipelines, and automated processes."
    },
    {
      title: "Total IP & System Ownership",
      description: "Clients retain 100% ownership of source code, platforms, schemas, and digital assets with zero vendor lock-in."
    },
    {
      title: "Built for Resilient Scale",
      description: "Strict engineering standards, modern responsive architecture, and dependable system integrations designed to grow with your business."
    }
  ],
  headquarters: "Official Digital Engineering Partner — Serving Global Clients Online",
  channels: {
    email: "contact@algorith.in",
    phone: "+91 9899877478",
    website: "https://www.algorith.in"
  }
};
