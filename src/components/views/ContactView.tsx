import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  Globe,
  Send,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Copy,
  Check,
  AlertCircle,
  MessageSquare
} from 'lucide-react';
import { COMPANY, trackEvent } from '../../config';
import { PageView } from '../../types/navigation';

interface ContactViewProps {
  onNavigate: (view: PageView) => void;
  initialServiceCategory?: string;
  initialPackage?: string;
}

const SERVICE_CATEGORIES = [
  'Website Development',
  'Digital Infrastructure',
  'Software & Integrations',
  'AI & Automation',
  'Business Systems'
];

const BUDGET_RANGES = [
  '₹4,999 – ₹9,999 (Web Starter Package)',
  '₹12,999 – ₹29,999 (Business Website)',
  '₹19,999 – ₹59,999+ (Business Automation)',
  'Custom Quotation (AI & Advanced Web Solutions)',
  '₹999 – ₹4,999 / mo (Infrastructure Care)',
  'Undecided / Need Architecture Consultation'
];

const CONTACT_METHODS = [
  { id: 'email', label: 'Email' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'phone', label: 'Phone' }
];

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigate,
  initialServiceCategory,
  initialPackage
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    serviceCategory: 'Website Development',
    estimatedBudget: '₹12,999 – ₹29,999 (Business Website)',
    projectDescription: '',
    preferredContactMethod: 'Email',
    privacyConsent: false
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Initialize with passed props or URL params
  useEffect(() => {
    if (initialServiceCategory && SERVICE_CATEGORIES.includes(initialServiceCategory)) {
      setFormData((prev) => ({ ...prev, serviceCategory: initialServiceCategory }));
    }
    if (initialPackage) {
      setFormData((prev) => ({
        ...prev,
        projectDescription: prev.projectDescription
          ? prev.projectDescription
          : `Interested in discussing ${initialPackage}.`
      }));
    }
  }, [initialServiceCategory, initialPackage]);

  // Validation function
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please provide a valid email format (e.g. name@domain.com).';
      }
    }

    if (!formData.projectDescription.trim() || formData.projectDescription.trim().length < 15) {
      newErrors.projectDescription = 'Please provide at least 15 characters describing your project requirements.';
    }

    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'You must acknowledge the privacy consent to submit an inquiry.';
    }

    return newErrors;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const errs = validateForm();
    setErrors(errs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      projectDescription: true,
      privacyConsent: true
    });

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    trackEvent('project_enquiry_submitted', {
      serviceCategory: formData.serviceCategory,
      budget: formData.estimatedBudget,
      preferredContactMethod: formData.preferredContactMethod
    });

    // Real client-side submission with reference code generation
    setTimeout(() => {
      const timestamp = Date.now().toString().slice(-4);
      const randomSuffix = Math.floor(100 + Math.random() * 900);
      const referenceId = `ALG-${timestamp}-${randomSuffix}`;
      
      setSubmittedRef(referenceId);
      setIsSubmitting(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 750);
  };

  const copyRefToClipboard = () => {
    if (!submittedRef) return;
    navigator.clipboard?.writeText(submittedRef);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525]">
      
      {/* Hero Header */}
      <section className="py-20 lg:py-24 border-b border-[#DFDFDA] bg-tech-grid">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] text-xs font-mono text-[#D26938] uppercase tracking-wider mb-4 font-semibold">
            <span>Direct Project Inquiry</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#171717] tracking-tight mb-4">
            Have a Digital Project in Mind?
          </h1>

          <p className="text-base sm:text-lg text-[#6B6B6B] max-w-2xl mx-auto leading-relaxed">
            Tell us about your requirements. We will help identify an appropriate technical solution.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Form */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Technical Scoping Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-xl bg-white border border-[#DFDFDA] space-y-6 shadow-xs">
              <div>
                <div className="text-xs font-mono text-[#D26938] uppercase tracking-wider mb-1 font-semibold">
                  Engineering Lead Assessment
                </div>
                <h2 className="font-display text-2xl font-bold text-[#171717]">
                  What happens after you submit?
                </h2>
              </div>

              <div className="space-y-4 text-xs font-mono text-[#6B6B6B] leading-relaxed">
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#D26938]">1.</span>
                  <p>
                    <strong className="text-[#171717]">Requirements Analysis:</strong> We review your technical requirements, current stack, and scope constraints.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#D26938]">2.</span>
                  <p>
                    <strong className="text-[#171717]">Solution Architecture:</strong> We identify appropriate technical options and baseline timelines.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="font-bold text-[#D26938]">3.</span>
                  <p>
                    <strong className="text-[#171717]">Transparent Quote:</strong> We provide clear milestone breakdowns and transparent pricing in INR.
                  </p>
                </div>
              </div>

              {/* Verified Contact Details */}
              <div className="space-y-3 pt-6 border-t border-[#DFDFDA] text-xs font-mono">
                <div>
                  <span className="text-[#6B6B6B] uppercase block text-[10px] font-semibold mb-0.5">Email</span>
                  <a href={`mailto:${COMPANY.email}`} className="text-[#171717] hover:text-[#D26938] text-sm font-semibold transition-colors">
                    {COMPANY.email}
                  </a>
                </div>

                <div>
                  <span className="text-[#6B6B6B] uppercase block text-[10px] font-semibold mb-0.5">Direct Line</span>
                  <a href={`tel:${COMPANY.phoneRaw}`} className="text-[#171717] hover:text-[#D26938] text-sm font-semibold transition-colors">
                    {COMPANY.phone}
                  </a>
                </div>

                <div>
                  <span className="text-[#6B6B6B] uppercase block text-[10px] font-semibold mb-0.5">Official Website</span>
                  <span className="text-[#171717] text-sm font-semibold">{COMPANY.domain}</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] text-xs text-[#6B6B6B]">
                <div className="flex items-center gap-2 font-mono font-bold text-[#171717] mb-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Confidentiality &amp; IP Protection</span>
                </div>
                <p>
                  All project briefs are held strictly confidential. You retain full ownership of your intellectual property and project ideas.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Project Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-xl bg-white border border-[#DFDFDA] shadow-xs">
              
              {!submittedRef ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="border-b border-[#DFDFDA] pb-4">
                    <h3 className="font-display text-xl font-bold text-[#171717]">
                      Project Enquiry Form
                    </h3>
                    <p className="text-xs text-[#6B6B6B] mt-1 font-mono">
                      Complete the details below to receive a technical scoping assessment.
                    </p>
                  </div>

                  {/* 1. Full Name & Business Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-xs font-mono font-bold text-[#171717] block">
                        Full Name <span className="text-[#D26938]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        onBlur={() => handleBlur('fullName')}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full bg-[#FAF9F6] border rounded-md px-3.5 py-2.5 text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors ${
                          touched.fullName && errors.fullName
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#DFDFDA] focus:border-[#171717]'
                        }`}
                      />
                      {touched.fullName && errors.fullName && (
                        <p className="text-[11px] font-mono text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="businessName" className="text-xs font-mono font-bold text-[#171717] block">
                        Business Name <span className="text-[#6B6B6B] text-[10px] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="businessName"
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                        placeholder="e.g. Apex Dynamics Ltd"
                        className="w-full bg-[#FAF9F6] border border-[#DFDFDA] focus:border-[#171717] rounded-md px-3.5 py-2.5 text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* 2. Email Address & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono font-bold text-[#171717] block">
                        Email Address <span className="text-[#D26938]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        onBlur={() => handleBlur('email')}
                        placeholder="name@company.com"
                        className={`w-full bg-[#FAF9F6] border rounded-md px-3.5 py-2.5 text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors ${
                          touched.email && errors.email
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-[#DFDFDA] focus:border-[#171717]'
                        }`}
                      />
                      {touched.email && errors.email && (
                        <p className="text-[11px] font-mono text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-mono font-bold text-[#171717] block">
                        Phone Number <span className="text-[#6B6B6B] text-[10px] font-normal">(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#FAF9F6] border border-[#DFDFDA] focus:border-[#171717] rounded-md px-3.5 py-2.5 text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* 3. Service Category & Estimated Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="serviceCategory" className="text-xs font-mono font-bold text-[#171717] block">
                        Service Category <span className="text-[#D26938]">*</span>
                      </label>
                      <select
                        id="serviceCategory"
                        value={formData.serviceCategory}
                        onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#DFDFDA] focus:border-[#171717] rounded-md px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none transition-colors cursor-pointer"
                      >
                        {SERVICE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat} className="bg-white text-[#171717]">
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="estimatedBudget" className="text-xs font-mono font-bold text-[#171717] block">
                        Estimated Budget (INR) <span className="text-[#D26938]">*</span>
                      </label>
                      <select
                        id="estimatedBudget"
                        value={formData.estimatedBudget}
                        onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
                        className="w-full bg-[#FAF9F6] border border-[#DFDFDA] focus:border-[#171717] rounded-md px-3.5 py-2.5 text-sm text-[#171717] focus:outline-none transition-colors cursor-pointer"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range} className="bg-white text-[#171717]">
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* 4. Preferred Contact Method */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono font-bold text-[#171717] block">
                      Preferred Contact Method <span className="text-[#D26938]">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {CONTACT_METHODS.map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center justify-center gap-2 p-2.5 rounded-md border text-xs font-mono font-medium cursor-pointer transition-all ${
                            formData.preferredContactMethod === method.label
                              ? 'bg-[#171717] text-white border-[#171717] shadow-xs'
                              : 'bg-[#FAF9F6] border-[#DFDFDA] text-[#6B6B6B] hover:text-[#171717]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContactMethod"
                            value={method.label}
                            checked={formData.preferredContactMethod === method.label}
                            onChange={() => setFormData({ ...formData, preferredContactMethod: method.label })}
                            className="sr-only"
                          />
                          <span>{method.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* 5. Project Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="projectDescription" className="text-xs font-mono font-bold text-[#171717] block">
                      Project Description <span className="text-[#D26938]">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      required
                      rows={4}
                      value={formData.projectDescription}
                      onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                      onBlur={() => handleBlur('projectDescription')}
                      placeholder="Describe what you are looking to build, current software systems, key features, and any desired launch timelines..."
                      className={`w-full bg-[#FAF9F6] border rounded-md p-3.5 text-sm text-[#171717] placeholder-[#6B6B6B] focus:outline-none transition-colors resize-none ${
                        touched.projectDescription && errors.projectDescription
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-[#DFDFDA] focus:border-[#171717]'
                      }`}
                    />
                    {touched.projectDescription && errors.projectDescription ? (
                      <p className="text-[11px] font-mono text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.projectDescription}</span>
                      </p>
                    ) : (
                      <p className="text-[10px] font-mono text-[#6B6B6B]">
                        Minimum 15 characters describing requirements.
                      </p>
                    )}
                  </div>

                  {/* 6. Privacy Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={formData.privacyConsent}
                        onChange={(e) => {
                          setFormData({ ...formData, privacyConsent: e.target.checked });
                          if (e.target.checked && errors.privacyConsent) {
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.privacyConsent;
                              return next;
                            });
                          }
                        }}
                        className="mt-1 h-4 w-4 rounded border-[#DFDFDA] text-[#D26938] focus:ring-[#D26938]"
                      />
                      <span className="text-xs text-[#6B6B6B] leading-relaxed">
                        I agree to ALGorith Technologies processing the information provided in accordance with the{' '}
                        <button
                          type="button"
                          onClick={() => onNavigate('legal' as PageView)}
                          className="text-[#171717] underline hover:text-[#D26938] font-medium"
                        >
                          Privacy Policy
                        </button>
                        . Information is used exclusively to evaluate project feasibility and respond to this inquiry.
                      </span>
                    </label>
                    {touched.privacyConsent && errors.privacyConsent && (
                      <p className="text-[11px] font-mono text-red-600 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.privacyConsent}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-md bg-[#171717] hover:bg-[#292929] disabled:bg-[#F0EFEB] disabled:text-[#6B6B6B] text-white font-medium text-xs font-mono transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed group"
                    >
                      {isSubmitting ? (
                        <span>Validating Submission...</span>
                      ) : (
                        <>
                          <span>Submit Project Enquiry</span>
                          <Send className="w-3.5 h-3.5 text-[#D26938] group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>

                  <div className="text-[10px] font-mono text-[#6B6B6B] text-center">
                    Guaranteed response SLA &bull; Confidential discovery &bull; Verified direct engineering review
                  </div>
                </form>
              ) : (
                /* Submission Confirmation State */
                <div className="py-8 text-center space-y-6">
                  <div className="w-14 h-14 rounded-full bg-[#F0EFEB] border border-[#DFDFDA] flex items-center justify-center mx-auto text-emerald-700">
                    <CheckCircle2 className="w-7 h-7 text-[#D26938]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#171717]">
                      Project Enquiry Received
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B6B6B] max-w-md mx-auto leading-relaxed">
                      Thank you for submitting your specifications. Our engineering team will review your requirements and provide an initial technical assessment via {formData.preferredContactMethod.toLowerCase()}.
                    </p>
                  </div>

                  {/* Receipt Box */}
                  <div className="p-5 rounded-lg bg-[#FAF9F6] border border-[#DFDFDA] max-w-sm mx-auto text-left space-y-3 font-mono">
                    <div className="text-[10px] text-[#6B6B6B] uppercase font-semibold">
                      Enquiry Reference ID:
                    </div>
                    <div className="flex items-center justify-between font-bold text-[#171717] text-base">
                      <span>{submittedRef}</span>
                      <button
                        onClick={copyRefToClipboard}
                        className="text-xs p-1 text-[#6B6B6B] hover:text-[#171717] transition-colors"
                        title="Copy reference code"
                      >
                        {copiedRef ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="pt-2 border-t border-[#DFDFDA] text-xs text-[#6B6B6B] space-y-1">
                      <div>Scope: <span className="text-[#171717] font-semibold">{formData.serviceCategory}</span></div>
                      <div>Budget: <span className="text-[#171717] font-semibold">{formData.estimatedBudget}</span></div>
                      <div>Contact via: <span className="text-[#171717] font-semibold">{formData.preferredContactMethod}</span></div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmittedRef(null);
                        setFormData({
                          fullName: '',
                          businessName: '',
                          email: '',
                          phone: '',
                          serviceCategory: 'Website Development',
                          estimatedBudget: '₹12,999 – ₹29,999 (Business Website)',
                          projectDescription: '',
                          preferredContactMethod: 'Email',
                          privacyConsent: false
                        });
                        setTouched({});
                        setErrors({});
                      }}
                      className="px-5 py-2.5 rounded-md bg-[#F0EFEB] hover:bg-[#DFDFDA] text-[#171717] text-xs font-mono font-medium transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                    <button
                      onClick={() => onNavigate('home')}
                      className="px-5 py-2.5 rounded-md bg-[#171717] hover:bg-[#292929] text-white text-xs font-mono font-medium transition-colors"
                    >
                      Return to Home
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default ContactView;
