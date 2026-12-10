import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Globe, 
  Database, 
  Megaphone, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Cpu, 
  QrCode, 
  Smartphone,
  ShieldCheck, 
  Check, 
  MessageSquareCode, 
  Users, 
  LineChart, 
  Flame, 
  BellRing, 
  CreditCard, 
  FileText, 
  Lock, 
  ChevronDown, 
  Calendar, 
  Gift, 
  Star, 
  AlertCircle,
  Clock,
  HelpCircle,
  Zap,
  Phone,
  MessageCircle,
  FileCheck2,
  Building2,
  Mail
} from 'lucide-react';

export default function ServicesPage({ onOpenConsultation }) {
  const [activePolicyTab, setActivePolicyTab] = useState('refund');
  const [activePreviewTab, setActivePreviewTab] = useState('whatsapp');

  useEffect(() => {
    document.title = 'Services, Automations & Pricing | AXS Labs Restaurant Infrastructure';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Explore AXS Labs 4-pillar restaurant infrastructure: AXS Lync WhatsApp AI ordering, AXS CRM intelligence, AXS Studio marketing, 11 core automations, and transparent setup plans starting at ₹35,000.'
      );
    }
  }, []);

  // The 4 Integrated Infrastructure Pillars
  const pillars = [
    {
      id: '01',
      code: 'AXS Lync',
      title: 'Operations & Ordering',
      tagline: 'Autonomous WhatsApp Ordering, Digital Menu & POS Ticket Dispatch',
      description: 'The front-line conversational ordering and table reservation engine. Eliminates phone order errors, manages table waitlists, and accepts direct orders with 0% third-party aggregator commissions.',
      accent: '#8E4A4D',
      icon: MessageSquareCode,
      capabilities: [
        'WhatsApp ordering automation with dynamic menu recommendations',
        'Digital menu and direct web ordering storefront with 0% commission',
        'Table reservations and conversational inquiry management',
        'Order management, kitchen notifications & POS sync (Petpooja, POSist)'
      ],
      systemBackbone: 'Routes directly into central CRM and kitchen KOT printer'
    },
    {
      id: '02',
      code: 'AXS CRM',
      title: 'Customer Intelligence',
      tagline: 'First-Party Guest Database, Retention Engine & Lifetime Value Tracking',
      description: 'Stops aggregators from hiding guest phone numbers. Automatically aggregates every dine-in, takeaway, and direct delivery patron into a centralized intelligence repository.',
      accent: '#C77389',
      icon: Database,
      capabilities: [
        'Centralized customer database and comprehensive order history',
        'Automated loyalty points, tier rewards, and instant coupons',
        'Customer segmentation by dining frequency, recency & spend',
        'Automated repeat-order win-back campaigns for inactive diners',
        'Guest retention analytics and cohort re-engagement reports'
      ],
      systemBackbone: 'Synched with WhatsApp phone numbers and table NFC taps'
    },
    {
      id: '03',
      code: 'AXS Studio',
      title: 'Marketing & Growth',
      tagline: 'High-Converting Culinary Media, Local SEO & Automated Reputation',
      description: 'Drives consistent foot traffic from Kolkata food enthusiasts. Combines cinematic multimedia content production, hyperlocal Google 3-Pack optimization, and table review funnels.',
      accent: '#8E4A4D',
      icon: Megaphone,
      capabilities: [
        'Social media management and narrative food storytelling',
        'Cinematic 4K short-form video & viral Reels content production',
        'Google Business Profile ranking optimization (Local 3-Pack dominance)',
        'Local SEO and targeted festive dining campaigns',
        'Reputation management & automated 5-star Google review funnels'
      ],
      systemBackbone: 'Pushes traffic directly to AXS Lync & Table Reservation links'
    },
    {
      id: '04',
      code: 'AXS Intelligence',
      title: 'Business Insights',
      tagline: 'Executive Sales Reports, Real-Time Alerts & Demand Forecasting',
      description: 'Empowers restaurant owners with clarity on sales volume, top-grossing menu items, staff responsiveness, and operational health without digging through raw spreadsheets.',
      accent: '#C77389',
      icon: LineChart,
      capabilities: [
        'Automated weekly and monthly sales & customer volume reports',
        'Marketing campaign ROI and voucher redemption performance',
        'Customer dining behaviour, peak hour demand & basket size analysis',
        'Operational alerts for failed orders, unread queries or kitchen delays',
        'Bespoke executive business performance dashboards'
      ],
      systemBackbone: 'Delivers morning summaries directly to founder WhatsApp'
    }
  ];

  // 11 Automations organized in exact 5 Priority levels
  const automationPriorities = [
    {
      priority: 'Priority 1',
      title: 'WhatsApp Ordering & CRM Core',
      tagline: 'Foundational operational backbone for direct diner transactions',
      accent: '#8E4A4D',
      automations: [
        {
          name: 'WhatsApp Ordering Automation',
          description: 'Handles digital menus, dish customizations, ordering, address capture, and payment links automatically via Meta Cloud API.'
        },
        {
          name: 'Instant Lead Capture',
          description: 'Captures dine-in table inquiries, banquet queries, and customer contact details seamlessly without manual paper logbooks.'
        },
        {
          name: 'Automated CRM Sync',
          description: 'Automatically logs every guest phone number, order item history, spend per visit, and dietary preferences into a secure database.'
        }
      ]
    },
    {
      priority: 'Priority 2',
      title: 'Customer Retention & Loyalty',
      tagline: 'Turn one-time diners into high-frequency weekly regulars',
      accent: '#C77389',
      automations: [
        {
          name: 'Automated Loyalty & Rewards',
          description: 'Issues dynamic cashback points and repeat-purchase coupons over WhatsApp based on individual diner visit frequency.'
        },
        {
          name: 'Customer Dynamic Segmentation',
          description: 'Algorithmic grouping into VIP Spenders, Regular Diners, Weekend Seekers, and Inactive Guests (30+ days without an order).'
        }
      ]
    },
    {
      priority: 'Priority 3',
      title: 'Review & Feedback Automation',
      tagline: 'Protect your brand reputation and outrank competitors on Google',
      accent: '#8E4A4D',
      automations: [
        {
          name: 'Google Review Automation',
          description: 'Sends polite, automated Google 5-star review invitations right after dinner bills are cleared or takeaway is delivered.'
        },
        {
          name: 'Private Feedback Collection',
          description: 'Catches unhappy diners privately via a smart 1-to-5 star rating filter, redirecting grievances to management before public posting.'
        }
      ]
    },
    {
      priority: 'Priority 4',
      title: 'Reporting & Internal Alerts',
      tagline: 'Complete visibility into kitchen bottlenecks and daily revenue',
      accent: '#C77389',
      automations: [
        {
          name: 'Automated Sales Reporting',
          description: 'Generates and delivers weekly and monthly sales, cover counts, and margin audits directly to the founder’s WhatsApp.'
        },
        {
          name: 'Real-Time Internal Staff Alerts',
          description: 'Instantly alerts floor managers and kitchen staff about unconfirmed bookings, delayed tickets, or pending inquiries.'
        }
      ]
    },
    {
      priority: 'Priority 5',
      title: 'Marketing Automation',
      tagline: 'High-conversion personalized broadcasts with 98% open rates',
      accent: '#8E4A4D',
      automations: [
        {
          name: 'Segmented Broadcast Automation',
          description: 'Sends hyper-targeted WhatsApp festive offers, lunch combo menus, and rainy-day perks strictly to relevant guest segments.'
        },
        {
          name: 'Birthday & Anniversary Campaigns',
          description: 'Dispatches personalized celebration greetings with a complimentary dessert or discount voucher 5 days before special occasions.'
        }
      ]
    }
  ];

  // Pricing Plans
  const pricingPlans = [
    {
      name: 'Basic Plan',
      price: '₹35,000',
      period: 'One-Time Implementation',
      badge: 'Direct Ordering Foundation',
      isPopular: false,
      description: 'Ideal for independent restaurants and cafes launching commission-free online ordering and automated table bookings.',
      features: [
        'AXS Lync Core (Meta WhatsApp Cloud API Ordering)',
        'Interactive Digital Menu & Direct Web Storefront',
        'Conversational Table Reservation Engine',
        'Automated Lead Capture & Contact Logging',
        'Core Centralized CRM Guest Database',
        'Direct UPI & Razorpay Payment Integration (0% Cut)',
        'Staff Onboarding & Training Session'
      ],
      idealFor: 'Cafes & single-location eateries wanting 0% delivery cuts.'
    },
    {
      name: 'Growth Plan',
      price: '₹50,000',
      period: 'One-Time Implementation',
      badge: 'Most Popular Implementation',
      isPopular: true,
      description: 'Ideal for established restaurants focused on turning first-time diners into high-frequency repeat regulars.',
      features: [
        'Everything in Basic Plan included',
        'AXS CRM Retention Engine with VIP Tagging',
        'Automated Loyalty Points & Coupon Generation',
        'Customer Segmentation (VIP, Regular, At-Risk)',
        'Google Review & Feedback Automation Funnel',
        'Targeted WhatsApp Broadcast Engine',
        'Automated Birthday & Anniversary Greeting Flows',
        'Table QR Standee Design & Routing Configuration'
      ],
      idealFor: 'Busy casual dining, bistros & cloud kitchens scaling repeat orders.'
    },
    {
      name: 'Business Plan',
      price: '₹65,000',
      period: 'One-Time Implementation',
      badge: 'Complete 4-Pillar Stack',
      isPopular: false,
      description: 'The definitive autonomous restaurant infrastructure combining ordering, customer intelligence, marketing, and predictive analytics.',
      features: [
        'Everything in Growth Plan included',
        'AXS Intelligence Automated Weekly & Monthly Reporting',
        'Real-Time Internal Staff Alert Dispatch (Failed/Pending Orders)',
        'AXS Studio Launch Setup (Google Business Profile 3-Pack SEO)',
        'Local Restaurant Hyperlocal SEO Optimization',
        'Reputation & Review Management Protocol',
        'Multi-Outlet or Kitchen Department Routing',
        'Dedicated Priority Engineering Support Window'
      ],
      idealFor: 'Premium dining, multi-outlet restaurant chains & legacy hospitality groups.'
    }
  ];

  return (
    <div className="pt-28 pb-20 overflow-x-hidden min-h-screen bg-[#FAF0E6] text-[#2E2E2E]">
      
      {/* ========================================================
          A. PAGE HERO SECTION (Instant LCP — No initial opacity delay)
      ======================================================== */}
      <section className="relative px-4 sm:px-6 lg:px-8 pb-20 overflow-hidden">
        {/* Instant-paint Static Poster Backdrop */}
        <div className="absolute inset-0 -z-20 pointer-events-none" aria-hidden="true">
          <img
            src="/hero-poster.webp"
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="sync"
            className="w-full h-full object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF0E6]/65 via-[#FAF0E6]/80 to-[#FAF0E6]" />
        </div>

        {/* Ambient Glow Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gradient-to-tr from-[#D8959B]/25 via-[#C77389]/20 to-[#FAF0E6]/10 rounded-full orb-glow -z-10" aria-hidden="true" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#AEBF97]/25 rounded-full orb-glow -z-10" aria-hidden="true" />

        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs sm:text-sm font-bold text-[#8E4A4D] uppercase tracking-wider mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C77389]" />
            <span>Restaurant Technology | Digital Infrastructure | AI &amp; Automation</span>
          </div>

          {/* Single Semantic <h1> — Immediate First Paint */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#2E2E2E] leading-tight max-w-4xl mx-auto">
            One Integrated Restaurant{' '}
            <span className="bg-gradient-to-r from-[#8E4A4D] via-[#C77389] to-[#8E4A4D] bg-clip-text text-transparent">
              Growth Infrastructure
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-base sm:text-xl text-[#4A4644] max-w-3xl mx-auto font-medium leading-relaxed">
            We don't sell fragmented tools. AXS Labs unifies your ordering, customer intelligence, automation, and marketing into a single revenue engine—eliminating 20%–30% aggregator commission losses.
          </p>

          {/* Quick CTA Actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-[#8E4A4D] hover:bg-[#723a3d] text-[#FAF0E6] font-bold text-sm sm:text-base shadow-soft-lift transition-transform duration-200 hover:-translate-y-0.5 focus:ring-2 focus:ring-[#8E4A4D]/50"
              aria-label="Start your restaurant infrastructure deployment"
            >
              <span>Deploy Infrastructure</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl glass-card hover:bg-white/80 border border-[#8F8A87]/30 text-[#2E2E2E] font-bold text-sm sm:text-base transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>View Pricing Plans</span>
              <ChevronDown className="w-4 h-4 text-[#8E4A4D]" />
            </a>
          </div>

          {/* Custom Architectural UI Mockups (Interactive Matte Glass Previews) */}
          <div className="mt-14 max-w-5xl mx-auto glass-card rounded-4xl p-6 sm:p-8 border border-white/90 shadow-glass text-left overflow-hidden bg-white/75">
            {/* Visual Header with Tab Switcher */}
            <div className="flex flex-wrap items-center justify-between pb-5 border-b border-[#8F8A87]/20 gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full bg-[#AEBF97]" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#8E4A4D]">
                  Live System Interface Architecture
                </span>
              </div>

              {/* View Selector */}
              <div className="flex rounded-2xl bg-[#FAF0E6] p-1 border border-[#8F8A87]/20 text-xs font-bold" role="tablist">
                <button
                  onClick={() => setActivePreviewTab('whatsapp')}
                  role="tab"
                  aria-selected={activePreviewTab === 'whatsapp'}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    activePreviewTab === 'whatsapp' 
                      ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm' 
                      : 'text-[#4A4644] hover:text-[#2E2E2E]'
                  }`}
                >
                  01. WhatsApp Ordering Flow
                </button>
                <button
                  onClick={() => setActivePreviewTab('crm')}
                  role="tab"
                  aria-selected={activePreviewTab === 'crm'}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    activePreviewTab === 'crm' 
                      ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm' 
                      : 'text-[#4A4644] hover:text-[#2E2E2E]'
                  }`}
                >
                  02. Real-Time CRM Dashboard
                </button>
                <button
                  onClick={() => setActivePreviewTab('hardware')}
                  role="tab"
                  aria-selected={activePreviewTab === 'hardware'}
                  className={`px-3 py-1.5 rounded-xl transition-all ${
                    activePreviewTab === 'hardware' 
                      ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm' 
                      : 'text-[#4A4644] hover:text-[#2E2E2E]'
                  }`}
                >
                  03. Smart NFC Standee Sync
                </button>
              </div>
            </div>

            {/* Interactive Mockup Body */}
            <div className="pt-6">
              {activePreviewTab === 'whatsapp' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 bg-[#FAF0E6] p-4 rounded-3xl border border-[#8F8A87]/20 shadow-inner space-y-3 text-xs">
                    <div className="flex items-center justify-between border-b border-[#8F8A87]/20 pb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#8E4A4D] text-[#FAF0E6] flex items-center justify-center font-bold text-[11px]">
                          AXS
                        </div>
                        <div>
                          <p className="font-extrabold text-[#2E2E2E]">The Park Street Bistro</p>
                          <p className="text-[10px] text-[#AEBF97] font-bold">Verified Meta Business API</p>
                        </div>
                      </div>
                      <span className="text-[10px] bg-white px-2 py-0.5 rounded-full font-bold text-[#8E4A4D]">0% Fee</span>
                    </div>

                    <div className="space-y-2 pt-1 font-sans">
                      <div className="bg-white p-2.5 rounded-2xl rounded-tl-none max-w-[85%] border border-[#8F8A87]/15">
                        <p className="font-bold text-[#8E4A4D]">AI Concierge:</p>
                        <p className="text-[11px] text-[#2E2E2E]">Welcome to The Park Street Bistro! Would you like to reserve Table for tonight, or order our signature Gondhoraj Bhetki takeaway?</p>
                      </div>
                      <div className="bg-[#8E4A4D] text-[#FAF0E6] p-2.5 rounded-2xl rounded-tr-none max-w-[80%] ml-auto text-right">
                        <p className="text-[11px]">Table for 4 at 8:00 PM tonight under Danish.</p>
                      </div>
                      <div className="bg-white p-2.5 rounded-2xl rounded-tl-none max-w-[90%] border border-[#8F8A87]/15">
                        <p className="font-bold text-[#AEBF97] flex items-center gap-1">
                          <Check className="w-3 h-3 text-[#AEBF97]" /> Reservation Confirmed #PSB-419
                        </p>
                        <p className="text-[11px] text-[#4A4644] mt-1">Seating allocated on Main Floor. KOT pre-brief generated. UPI link generated for confirmation.</p>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold text-[#8E4A4D] uppercase tracking-wider">
                      Conversational Operations Architecture
                    </span>
                    <h2 className="text-2xl font-black text-[#2E2E2E]">
                      Direct WhatsApp Ordering &amp; Table Booking
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4644] font-medium leading-relaxed">
                      Every patron interacts through natural language on WhatsApp. Menu selections, modifier add-ons, allergy notices, and table preferences are parsed by our NLP engine in 1.2 seconds, directly firing KOT tickets to your kitchen POS.
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                      <div className="p-3 rounded-2xl bg-white border border-[#8F8A87]/20">
                        <p className="font-bold text-[#8E4A4D]">100% Direct UPI Settlement</p>
                        <p className="text-[#4A4644] text-[11px] mt-0.5">Funds land straight into restaurant Current Account with zero commission.</p>
                      </div>
                      <div className="p-3 rounded-2xl bg-white border border-[#8F8A87]/20">
                        <p className="font-bold text-[#8E4A4D]">Zero App Downloads</p>
                        <p className="text-[#4A4644] text-[11px] mt-0.5">Works on every phone through the WhatsApp client diners already use.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'crm' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-6 bg-[#FAF0E6] p-4 rounded-3xl border border-[#8F8A87]/20 space-y-3 text-xs">
                    <div className="flex justify-between items-center border-b border-[#8F8A87]/20 pb-2">
                      <span className="font-bold text-[#2E2E2E]">AXS CRM Guest Repository</span>
                      <span className="text-[10px] bg-[#AEBF97]/30 text-[#2E2E2E] font-bold px-2 py-0.5 rounded-full">3,842 Active Diners</span>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-white p-3 rounded-xl border border-white flex justify-between items-center shadow-sm">
                        <div>
                          <p className="font-bold text-[#2E2E2E]">Dr. A. Banerjee</p>
                          <p className="text-[10px] text-[#4A4644]">Park Street regular • 14 orders • Avg: ₹2,400</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-[#8E4A4D]/10 text-[#8E4A4D] rounded-lg">VIP Tier</span>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-white flex justify-between items-center shadow-sm">
                        <div>
                          <p className="font-bold text-[#2E2E2E]">Priya Sengupta</p>
                          <p className="text-[10px] text-[#4A4644]">Last visit 34 days ago • Inactive trigger sent</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-[#C77389]/20 text-[#8E4A4D] rounded-lg">Re-engaged</span>
                      </div>

                      <div className="bg-white p-3 rounded-xl border border-white flex justify-between items-center shadow-sm">
                        <div>
                          <p className="font-bold text-[#2E2E2E]">Anirban Roy</p>
                          <p className="text-[10px] text-[#4A4644]">Birthday: 12 Nov • Anniversary dessert voucher active</p>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 bg-[#AEBF97]/30 text-[#2E2E2E] rounded-lg">Perk Active</span>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-3">
                    <span className="text-xs font-bold text-[#8E4A4D] uppercase tracking-wider">
                      First-Party Intelligence Engine
                    </span>
                    <h2 className="text-2xl font-black text-[#2E2E2E]">
                      Own 100% of Your Diner Relationships
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4644] font-medium leading-relaxed">
                      Unlike aggregators that mask phone numbers, AXS CRM logs every diner profile with lifetime spend, visit frequency, and favorite dishes. Automated triggers engage customers on birthdays, slow Tuesday lunches, and when they haven’t ordered in 30 days.
                    </p>
                    <div className="p-3 rounded-2xl bg-white border border-[#8F8A87]/20 text-xs">
                      <span className="font-bold text-[#8E4A4D]">Revenue Retention:</span>
                      <p className="text-[#4A4644] text-[11px] mt-0.5 font-medium">Increases repeat dining frequency by 3.2x without paying extra advertising commissions.</p>
                    </div>
                  </div>
                </div>
              )}

              {activePreviewTab === 'hardware' && (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-5 bg-[#FAF0E6] p-6 rounded-3xl border border-[#8F8A87]/20 text-center space-y-3">
                    <img
                      src="/axs-nfc-standee.svg"
                      alt="AXSessories Smart Matte NFC and Dynamic QR Restaurant Table Standee"
                      width={320}
                      height={140}
                      loading="lazy"
                      decoding="async"
                      className="mx-auto w-full max-w-[260px] h-auto rounded-2xl object-contain"
                    />
                    <h3 className="font-black text-sm text-[#2E2E2E]">Smart Matte NFC / Dynamic QR Standee</h3>
                    <p className="text-xs text-[#4A4644]">Positioned on Dining Table 04</p>
                    <div className="flex justify-center gap-2 pt-1">
                      <span className="text-[10px] bg-white px-3 py-1 rounded-full font-bold text-[#8E4A4D] border border-white">Tap NFC (Apple / Android)</span>
                      <span className="text-[10px] bg-white px-3 py-1 rounded-full font-bold text-[#8E4A4D] border border-white">Scan 4K QR</span>
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <span className="text-xs font-bold text-[#8E4A4D] uppercase tracking-wider">
                      On-Premise Physical Integration
                    </span>
                    <h2 className="text-2xl font-black text-[#2E2E2E]">
                      Table Standees That Onboard Diners in 3 Seconds
                    </h2>
                    <p className="text-xs sm:text-sm text-[#4A4644] font-medium leading-relaxed">
                      Custom branded wooden and matte acrylic hardware connects the physical table to your digital database. Diners tap with their smartphone to open the direct menu, claim table loyalty discounts, and leave automated 5-star Google reviews.
                    </p>
                    <div className="p-3 rounded-2xl bg-white border border-[#8F8A87]/20 text-xs">
                      <span className="font-bold text-[#8E4A4D]">Review Funnel Filter:</span>
                      <p className="text-[#4A4644] text-[11px] mt-0.5 font-medium">Diners rating 4-5 stars are routed directly to Google Maps; low ratings are redirected to internal management privately.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          B. THE 4 INTEGRATED INFRASTRUCTURE PILLARS
      ======================================================== */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#E1C7BA]/30 border-y border-[#8F8A87]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-bold text-[#8E4A4D] uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5 text-[#C77389]" />
              <span>Unified System Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2E2E2E] tracking-tight">
              The 4 Integrated Infrastructure Pillars
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A4644] font-medium leading-relaxed">
              Every component works synchronously across a single shared database backbone, eliminating disjointed software and lost data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div 
                  key={pillar.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2, ease: 'easeOut' } }}
                  className="glass-card rounded-3xl p-8 border border-white/90 shadow-glass flex flex-col justify-between hover:shadow-glass-hover relative group bg-white/75 will-change-transform"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-black tracking-widest text-[#8E4A4D] bg-[#8E4A4D]/10 px-3 py-1 rounded-full">
                          PILLAR {pillar.id}
                        </span>
                        <span className="text-xs font-bold text-[#4A4644]">
                          {pillar.code}
                        </span>
                      </div>
                      <div className="w-12 h-12 rounded-2xl bg-[#8E4A4D]/10 text-[#8E4A4D] flex items-center justify-center group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6 text-[#8E4A4D]" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-black text-[#2E2E2E] mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-xs font-bold text-[#8E4A4D] mb-3">
                      {pillar.tagline}
                    </p>
                    <p className="text-sm text-[#4A4644] font-medium leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-[#8F8A87]/20">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#4A4644] block mb-2">
                        Included Modular Capabilities:
                      </span>
                      {pillar.capabilities.map((cap, cIdx) => (
                        <div key={cIdx} className="flex items-start gap-2.5 text-xs text-[#2E2E2E] font-medium">
                          <CheckCircle2 className="w-4 h-4 text-[#AEBF97] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#8F8A87]/20 text-[11px] text-[#4A4644] font-semibold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C77389] shrink-0" />
                    <span>Backbone: {pillar.systemBackbone}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          C. UNIFIED AUTOMATION ENGINE (11 AUTOMATIONS IN 5 PRIORITIES)
      ======================================================== */}
      <section id="automations" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#FAF0E6]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-bold text-[#8E4A4D] uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5 text-[#C77389]" />
              <span>Full Automation Blueprint</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2E2E2E] tracking-tight">
              Unified Automation Engine
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A4644] font-medium leading-relaxed">
              All 11 automations run continuously on a single shared WhatsApp, CRM, and cloud database backbone—structured in our strict priority sequence.
            </p>
          </div>

          <div className="space-y-8">
            {automationPriorities.map((group, gIdx) => (
              <motion.div 
                key={group.priority}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.25, delay: gIdx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-glass bg-white/75 relative overflow-hidden"
              >
                {/* Priority Label Header */}
                <div className="flex flex-wrap items-center justify-between pb-4 border-b border-[#8F8A87]/20 gap-3">
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1 rounded-full bg-[#8E4A4D] text-[#FAF0E6] text-xs font-extrabold tracking-wider uppercase">
                      {group.priority}
                    </span>
                    <h3 className="text-xl font-black text-[#2E2E2E]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="text-xs text-[#4A4644] font-bold">
                    {group.tagline}
                  </span>
                </div>

                {/* Automation Cards in this Priority */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-5">
                  {group.automations.map((auto, aIdx) => (
                    <div 
                      key={auto.name}
                      className="p-4 rounded-2xl bg-[#FAF0E6]/90 border border-white shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-6 h-6 rounded-lg bg-[#8E4A4D]/10 text-[#8E4A4D] flex items-center justify-center font-bold text-xs">
                            {aIdx + 1}
                          </div>
                          <h4 className="text-sm font-extrabold text-[#2E2E2E]">
                            {auto.name}
                          </h4>
                        </div>
                        <p className="text-xs text-[#4A4644] font-medium leading-relaxed">
                          {auto.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-[#8F8A87]/15 flex items-center justify-between text-[10px] text-[#8E4A4D] font-bold">
                        <span>Autonomous Trigger</span>
                        <Zap className="w-3 h-3 text-[#C77389]" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          D. TRANSPARENT INVESTMENT PLANS (/services#pricing)
      ======================================================== */}
      <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#E1C7BA]/35 border-y border-[#8F8A87]/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-bold text-[#8E4A4D] uppercase tracking-wider mb-3">
              <CreditCard className="w-3.5 h-3.5 text-[#C77389]" />
              <span>Predictable Architecture Investment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2E2E2E] tracking-tight">
              Transparent Implementation Plans
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#4A4644] font-medium leading-relaxed">
              No hidden percentage cuts on your dining sales. Clean one-time setup pricing with zero commission on your orders.
            </p>
          </div>

          {/* 3 Pricing Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {pricingPlans.map((plan, pIdx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.25, delay: pIdx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.2, ease: 'easeOut' } }}
                className={`glass-card rounded-4xl p-8 flex flex-col justify-between border relative will-change-transform ${
                  plan.isPopular
                    ? 'border-[#C77389] bg-white/90 shadow-2xl ring-2 ring-[#C77389]/30'
                    : 'border-white/90 bg-white/75 shadow-glass'
                }`}
              >
                {/* Popular Badge */}
                {plan.isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C77389] text-[#FAF0E6] text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E4A4D]">
                        {plan.badge}
                      </span>
                      <h3 className="text-2xl font-black text-[#2E2E2E] mt-1">
                        {plan.name}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-[#4A4644] font-medium leading-relaxed mb-6">
                    {plan.description}
                  </p>

                  <div className="my-6 p-4 rounded-2xl bg-[#FAF0E6] border border-[#8F8A87]/20">
                    <span className="text-xs uppercase font-bold text-[#4A4644]">One-Time Implementation Fee</span>
                    <div className="text-4xl font-black text-[#8E4A4D] mt-1">
                      {plan.price}
                    </div>
                    <span className="text-[11px] text-[#4A4644] font-medium block mt-0.5">
                      Turnkey Setup, Configuration &amp; Go-Live Handover
                    </span>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2E2E2E] block">
                      Everything Included:
                    </span>
                    {plan.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-[#2E2E2E] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#AEBF97] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#8F8A87]/20">
                  <p className="text-[11px] text-[#4A4644] italic mb-4 font-medium">
                    <strong className="text-[#2E2E2E]">Best suited for: </strong>{plan.idealFor}
                  </p>

                  <button
                    onClick={onOpenConsultation}
                    aria-label={`Select ${plan.name} and book onboarding consultation`}
                    className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm transition-colors duration-200 shadow-md ${
                      plan.isPopular
                        ? 'bg-[#8E4A4D] hover:bg-[#783e41] text-[#FAF0E6]'
                        : 'bg-white hover:bg-[#8E4A4D] text-[#8E4A4D] hover:text-[#FAF0E6] border border-[#8E4A4D]/30'
                    }`}
                  >
                    <span>Deploy {plan.name}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Clean Retainers Footnote */}
          <div className="mt-10 p-4 rounded-2xl glass-card text-center text-xs text-[#4A4644] font-semibold max-w-3xl mx-auto border border-white/80">
            * Custom monthly cloud, LLM API, and active maintenance retainers are tailored to message volume and active modules.
          </div>
        </div>
      </section>

      {/* ========================================================
          E. CTA BLOCK WITH INTEGRATED POLICIES (/services#policies)
      ======================================================== */}
      <section id="policies" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#FAF0E6]">
        <div className="max-w-5xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-xs font-bold text-[#8E4A4D] uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-[#AEBF97]" />
              <span>Razorpay &amp; MSME Compliance Verified</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2E2E2E] tracking-tight">
              Start Your Deployment &amp; Policies
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4A4644] font-medium leading-relaxed">
              Transparent onboarding protocols, payment policies, and data handling standards for verified enterprise compliance.
            </p>
          </div>

          {/* Main Action Box */}
          <div className="p-8 sm:p-10 rounded-4xl bg-gradient-to-br from-[#8E4A4D] to-[#723a3d] text-[#FAF0E6] shadow-2xl relative overflow-hidden mb-12">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#C77389]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#AEBF97] block">
                  Next Step: Zero-Obligation Strategy Session
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#FAF0E6]">
                  Ready to eliminate 30% delivery commission cuts?
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF0E6]/90 font-medium leading-relaxed">
                  Connect with Affan Danish and our engineering team. We will audit your current aggregator commission statements and architect your custom digital ecosystem.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  onClick={onOpenConsultation}
                  aria-label="Start Your Deployment with AXS Labs"
                  className="w-full py-4 px-6 rounded-2xl bg-[#FAF0E6] hover:bg-white text-[#8E4A4D] font-bold text-sm shadow-md transition-all duration-200 text-center"
                >
                  Start Your Deployment
                </button>

                <a
                  href="https://wa.me/917003951988?text=Hello%20AXS%20Labs%2C%20I%20am%20ready%20to%20deploy%20restaurant%20digital%20infrastructure."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-[#FAF0E6] text-xs font-bold border border-white/20 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#AEBF97]" />
                  <span>WhatsApp +91 70039 51988</span>
                </a>

                <a
                  href="mailto:contact.axslabs@gmail.com"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/20 text-[#FAF0E6] text-xs font-bold border border-white/20 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#FAF0E6]" />
                  <span>contact.axslabs@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Payment & Policy Summary Box */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-glass mb-8 bg-white/70">
            <h3 className="text-lg font-black text-[#2E2E2E] mb-4 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-[#8E4A4D]" />
              <span>Official Payment &amp; Operational Policy Summary</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-2xl bg-[#FAF0E6] border border-[#8F8A87]/20">
                <span className="font-extrabold text-[#8E4A4D] block uppercase tracking-wide mb-1">
                  1. Advance &amp; Refund Policy
                </span>
                <p className="text-[#2E2E2E] font-medium leading-relaxed">
                  A <strong>50% advance payment</strong> is required to commence architecture and development. This 50% advance is <strong>strictly non-refundable</strong> once project onboarding/deployment begins due to immediate resource and API credential allocations.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF0E6] border border-[#8F8A87]/20">
                <span className="font-extrabold text-[#8E4A4D] block uppercase tracking-wide mb-1">
                  2. Project Handover &amp; Go-Live
                </span>
                <p className="text-[#2E2E2E] font-medium leading-relaxed">
                  Final production handover, custom domain connection, and go-live occur strictly upon clearing <strong>100% of the setup/implementation fee</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF0E6] border border-[#8F8A87]/20">
                <span className="font-extrabold text-[#8E4A4D] block uppercase tracking-wide mb-1">
                  3. Monthly Retainers &amp; Uptime
                </span>
                <p className="text-[#2E2E2E] font-medium leading-relaxed">
                  Applicable monthly server, database, and AI licensing fees must be cleared within the <strong>first 10 days of each billing month</strong> to prevent automated service suspension or downtime.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF0E6] border border-[#8F8A87]/20">
                <span className="font-extrabold text-[#8E4A4D] block uppercase tracking-wide mb-1">
                  4. Privacy &amp; Data Ownership
                </span>
                <p className="text-[#2E2E2E] font-medium leading-relaxed">
                  Restaurants retain <strong>100% ownership of their first-party customer database</strong>; all WhatsApp API communications follow end-to-end encrypted Meta Cloud standards with zero third-party cross-selling.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Expandable/Tabbed Legal Viewer for Full Regulatory Compliance */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/90 shadow-glass bg-white/70">
            <div className="flex flex-wrap gap-2 justify-center mb-6" role="tablist">
              <button
                onClick={() => setActivePolicyTab('refund')}
                role="tab"
                aria-selected={activePolicyTab === 'refund'}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                  activePolicyTab === 'refund'
                    ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm'
                    : 'bg-white/80 text-[#2E2E2E] hover:bg-white'
                }`}
              >
                Full Refund &amp; Payment Policy
              </button>
              <button
                onClick={() => setActivePolicyTab('terms')}
                role="tab"
                aria-selected={activePolicyTab === 'terms'}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                  activePolicyTab === 'terms'
                    ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm'
                    : 'bg-white/80 text-[#2E2E2E] hover:bg-white'
                }`}
              >
                Terms &amp; Conditions
              </button>
              <button
                onClick={() => setActivePolicyTab('privacy')}
                role="tab"
                aria-selected={activePolicyTab === 'privacy'}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                  activePolicyTab === 'privacy'
                    ? 'bg-[#8E4A4D] text-[#FAF0E6] shadow-sm'
                    : 'bg-white/80 text-[#2E2E2E] hover:bg-white'
                }`}
              >
                Privacy &amp; Data Governance
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activePolicyTab === 'refund' && (
                <motion.div
                  key="refund-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-xs sm:text-sm text-[#2E2E2E] leading-relaxed"
                >
                  <h4 className="font-extrabold text-[#8E4A4D] text-base border-b border-[#8F8A87]/20 pb-2">
                    Comprehensive Refund &amp; Cancellation Terms (Razorpay / MSME Standard)
                  </h4>
                  <p>
                    <strong>1. Non-Refundability of Implementation Advance:</strong> The 50% advance implementation fee is strictly non-refundable once project deployment commences. Upon receiving the advance, our engineering team allocates cloud infrastructure, configures Meta WhatsApp Cloud API access, provisions databases, and begins custom menu architecture.
                  </p>
                  <p>
                    <strong>2. Final Settlement Requirement:</strong> Final project handover, administrative credential release, custom domain DNS cutover, and production go-live will only occur upon clearing the remaining 100% of setup fees.
                  </p>
                  <p>
                    <strong>3. Monthly Cloud Retainers:</strong> Monthly maintenance and server fees must be cleared within the first 10 days of each billing month. Failure to remit payment within this window will result in automated system downtime, server suspension, and chatbot deactivation. Reconnection occurs within 60 minutes of invoice clearance.
                  </p>
                </motion.div>
              )}

              {activePolicyTab === 'terms' && (
                <motion.div
                  key="terms-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-xs sm:text-sm text-[#2E2E2E] leading-relaxed"
                >
                  <h4 className="font-extrabold text-[#8E4A4D] text-base border-b border-[#8F8A87]/20 pb-2">
                    Client Service Agreement &amp; SaaS Delivery Terms
                  </h4>
                  <p>
                    <strong>1. Delivery Timelines:</strong> Implementation cycles typically conclude within 7 to 21 business days upon receipt of initial setup fees and client collateral (menu lists, pricing, POS credentials, and branding assets).
                  </p>
                  <p>
                    <strong>2. System License:</strong> Clients are granted a non-exclusive license to use the AXS Lync chatbot, CRM dashboards, and hardware integration. Clients shall not reverse-engineer or re-license proprietary workflow logic.
                  </p>
                  <p>
                    <strong>3. Target Uptime SLA:</strong> AXS Labs maintains a target 99.9% uptime SLA across all cloud webhooks and message endpoints, with routine scheduled maintenance announced in advance.
                  </p>
                </motion.div>
              )}

              {activePolicyTab === 'privacy' && (
                <motion.div
                  key="privacy-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 text-xs sm:text-sm text-[#2E2E2E] leading-relaxed"
                >
                  <h4 className="font-extrabold text-[#8E4A4D] text-base border-b border-[#8F8A87]/20 pb-2">
                    Data Privacy, Encryption &amp; CRM Governance Policy
                  </h4>
                  <p>
                    <strong>1. 100% Customer Data Ownership:</strong> The restaurant owns all first-party customer records, telephone numbers, and order histories collected. AXS Labs will never sell, monetize, or share this data with competing eateries.
                  </p>
                  <p>
                    <strong>2. WhatsApp End-to-End Encryption:</strong> All conversational ordering messages follow Meta WhatsApp Cloud API TLS 1.3 encryption protocols.
                  </p>
                  <p>
                    <strong>3. Database Isolation:</strong> Customer records are stored in secure Virtual Private Clouds (VPC) with AES-256 encryption-at-rest and strict Role-Based Access Control (RBAC).
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Legal Compliance Contact Desk */}
          <div className="mt-8 text-center text-xs text-[#4A4644] font-medium">
            For compliance, merchant audit inquiries, or enterprise agreements, reach our legal desk at{' '}
            <a href="mailto:contact.axslabs@gmail.com" className="text-[#8E4A4D] font-bold hover:underline">
              contact.axslabs@gmail.com
            </a>{' '}
            or call our enterprise governance line at{' '}
            <a href="tel:+917003951988" className="text-[#8E4A4D] font-bold hover:underline">
              +91 7003951988
            </a>.
          </div>

        </div>
      </section>

    </div>
  );
}
