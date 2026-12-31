import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  Lock,
  Mail,
  Phone,
  Globe
} from 'lucide-react';

import { COMPANY, trackEvent } from './config';
import { PageView, MAIN_NAV_ITEMS } from './types/navigation';
import { AlgorithBrandLockup } from './components/Logo';
import { ThemeToggle } from './components/common/ThemeToggle';

// 6 Core Pages as specified in the Master Prompt Architecture
import { HomeLandingView } from './components/views/HomeLandingView';
import { ServicesView } from './components/views/ServicesView';
import { PackagesView } from './components/views/PackagesView';
import { AboutView } from './components/views/AboutView';
import { ContactView } from './components/views/ContactView';
import { LegalView } from './components/views/LegalView';
import { TechnologyView } from './components/views/TechnologyView';

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>();
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parseHashToView = (hash: string): PageView => {
    const clean = hash.replace(/^#\/?/, '').toLowerCase().split('?')[0];
    switch (clean) {
      case 'services':
      case 'solutions':
      case 'consulting':
      case 'offerings':
      case 'website-development':
      case 'digital-infrastructure':
      case 'software-integrations':
      case 'ai-automation':
      case 'business-systems':
        return 'services';
      case 'packages':
      case 'products':
      case 'pricing':
      case 'plans':
        return 'packages';
      case 'about':
      case 'philosophy':
        return 'about';
      case 'contact':
      case 'start-your-project':
      case 'start-a-project':
      case 'enquiry':
      case 'project':
        return 'contact';
      case 'legal':
      case 'privacy':
      case 'terms':
        return 'legal';
      case 'technology':
      case 'stack':
        return 'technology';
      case 'home':
      default:
        return 'home';
    }
  };

  const [currentView, setCurrentView] = useState<PageView>('home');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      if (window.history.replaceState) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } else {
        window.location.hash = '';
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const SERVICE_ANCHORS = [
      'website-development',
      'digital-infrastructure',
      'software-integrations',
      'ai-automation',
      'business-systems'
    ];

    const handleHashChange = () => {
      const cleanHash = window.location.hash.replace(/^#\/?/, '').toLowerCase().split('?')[0];
      const targetView = parseHashToView(window.location.hash);
      setCurrentView(targetView);

      if (SERVICE_ANCHORS.includes(cleanHash)) {
        setSelectedService(cleanHash);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: PageView, extra?: { service?: string; package?: string }) => {
    if (extra?.service) {
      setSelectedService(extra.service);
    } else if (view !== 'services') {
      setSelectedService(undefined);
    }
    if (extra?.package) {
      setSelectedPackage(extra.package);
    } else if (view !== 'contact') {
      setSelectedPackage(undefined);
    }

    setCurrentView(view);
    setMobileMenuOpen(false);
    trackEvent('page_navigation', { from: currentView, to: view });

    if (view === 'home') {
      window.location.hash = '';
      if (window.history.pushState) {
        window.history.pushState(null, '', window.location.pathname);
      }
    } else {
      window.location.hash = `#${view}`;
    }

    if (!extra?.service) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252525] font-sans selection:bg-[#D26938]/15 selection:text-[#171717] flex flex-col justify-between">
      
      {/* Global Header & Navigation */}
      <header className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled 
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DFDFDA] shadow-xs' 
          : 'bg-[#FAF9F6]/80 backdrop-blur-xs border-b border-[#DFDFDA]/60'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          
          {/* Brand Lockup Wordmark */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center text-left shrink-0 hover:opacity-85 transition-opacity"
            aria-label="ALGorith Technologies Home"
          >
            <AlgorithBrandLockup
              showIcon={true}
              showSlogan={true}
              wordmarkClassName="text-xl sm:text-2xl font-bold"
              sloganClassName="text-[8px] sm:text-[9px] tracking-[0.2em] text-[#6B6B6B]"
              techBadgeClassName="text-[9px] px-1.5 py-0.5 rounded bg-[#F0EFEB] text-[#D26938] border border-[#DFDFDA]"
            />
          </button>

          {/* Exactly 5 Main Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigateTo(item.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-mono font-medium transition-colors relative whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#171717] bg-[#F0EFEB] font-semibold'
                      : 'text-[#6B6B6B] hover:text-[#171717] hover:bg-[#F0EFEB]/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#D26938] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action Elements: Light/Dark Animated Toggle + "Start Your Project" */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* One button light/dark toggle with animation */}
            <ThemeToggle />

            <button
              onClick={() => navigateTo('contact')}
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-xs px-4 py-2 rounded-md bg-[#171717] hover:bg-[#292929] text-white transition-colors shadow-xs whitespace-nowrap group"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D26938] group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-md bg-[#F0EFEB] text-[#252525] hover:bg-[#DFDFDA] border border-[#DFDFDA] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-[#FAF9F6] border-b border-[#DFDFDA] px-4 py-6 space-y-3 overflow-hidden"
            >
              <div className="text-[10px] font-mono text-[#6B6B6B] uppercase px-3 font-semibold">
                Main Navigation
              </div>

              <div className="space-y-1">
                {MAIN_NAV_ITEMS.map((item) => {
                  const isActive = currentView === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-md text-xs font-mono flex items-center justify-between ${
                        isActive
                          ? 'bg-[#171717] text-white font-medium'
                          : 'text-[#252525] hover:bg-[#F0EFEB]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Drawer Theme Row */}
              <div className="pt-3 border-t border-[#DFDFDA] flex items-center justify-between px-2">
                <span className="text-xs font-mono text-[#6B6B6B]">Appearance</span>
                <ThemeToggle showLabel={true} />
              </div>

              <div className="pt-2">
                <button
                  onClick={() => navigateTo('contact')}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#171717] hover:bg-[#292929] text-white text-xs font-medium py-2.5 rounded-md shadow-xs transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D26938]" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main View Switcher — 6 Pages */}
      <main className="flex-1">
        {currentView === 'home' && <HomeLandingView onNavigate={navigateTo} />}
        {(currentView === 'services' || currentView === 'solutions') && (
          <ServicesView onNavigate={navigateTo} initialServiceId={selectedService} />
        )}
        {(currentView === 'packages' || currentView === 'products') && <PackagesView onNavigate={navigateTo} />}
        {currentView === 'about' && <AboutView onNavigate={navigateTo} />}
        {currentView === 'contact' && (
          <ContactView
            onNavigate={navigateTo}
            initialServiceCategory={selectedService}
            initialPackage={selectedPackage}
          />
        )}
        {currentView === 'legal' && <LegalView onNavigate={navigateTo} />}
        {currentView === 'technology' && <TechnologyView onNavigate={navigateTo} />}
      </main>

      {/* Global Footer */}
      <footer className="bg-[#171717] text-white border-t border-[#292929] pt-16 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
            
            {/* Column 1: Brand Wordmark & Company Description */}
            <div className="lg:col-span-2 space-y-4">
              <button
                onClick={() => navigateTo('home')}
                className="group text-left"
              >
                <AlgorithBrandLockup
                  showIcon={true}
                  showSlogan={true}
                  wordmarkClassName="text-2xl font-bold"
                  sloganClassName="text-[9px] tracking-[0.2em] text-neutral-400 group-hover:text-white transition-colors"
                  techBadgeClassName="text-[10px] px-2 py-0.5"
                  dark={true}
                />
              </button>

              <p className="text-neutral-400 text-xs sm:text-sm max-w-sm leading-relaxed">
                We design and develop websites, connect digital systems, and implement intelligent solutions that help businesses work better.
              </p>

              <div className="pt-2 text-xs font-mono text-neutral-400 space-y-1">
                <div>Email: <a href={`mailto:${COMPANY.email}`} className="text-neutral-300 hover:text-[#D26938] transition-colors">{COMPANY.email}</a></div>
                <div>Phone: <a href={`tel:${COMPANY.phoneRaw}`} className="text-neutral-300 hover:text-[#D26938] transition-colors">{COMPANY.phone}</a></div>
                <div>Website: <a href={`https://${COMPANY.domain}`} className="text-neutral-300 hover:text-[#D26938] transition-colors">{COMPANY.domain}</a></div>
              </div>
            </div>

            {/* Column 2: 5 Service Categories */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Services
              </div>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors text-left">
                    Website Development
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors text-left">
                    Digital Infrastructure
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors text-left">
                    Software &amp; Integrations
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors text-left">
                    AI &amp; Automation
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors text-left">
                    Business Systems
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Service Packages */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Packages
              </div>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors text-left">
                    Web Starter (₹4,999)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors text-left">
                    Business Website (₹12,999)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors text-left">
                    Business Automation (₹19,999+)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors text-left">
                    AI &amp; Advanced Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors text-left">
                    Infrastructure Care (₹999/mo)
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Primary Navigation & Legal */}
            <div className="space-y-3">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                Company &amp; Legal
              </div>
              <ul className="space-y-2 text-xs font-mono text-neutral-400">
                <li>
                  <button onClick={() => navigateTo('home')} className="hover:text-[#D26938] transition-colors">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('services')} className="hover:text-[#D26938] transition-colors">
                    Services
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('packages')} className="hover:text-[#D26938] transition-colors">
                    Packages
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('about')} className="hover:text-[#D26938] transition-colors">
                    About ALGorith
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('contact')} className="hover:text-[#D26938] transition-colors">
                    Contact Us
                  </button>
                </li>
                <li className="pt-2 border-t border-white/10">
                  <button
                    onClick={() => navigateTo('legal')}
                    className="hover:text-[#D26938] transition-colors text-neutral-300 font-semibold flex items-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5 text-[#D26938]" />
                    <span>Legal &amp; Privacy</span>
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Footer Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-400">
            <div>
              &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved. &bull; www.algorith.in
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => navigateTo('legal')}
                className="hover:text-[#D26938] transition-colors"
              >
                Privacy Policy &amp; Terms
              </button>
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[#D26938] transition-colors"
              >
                Back to Top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
