import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  ShieldCheck, 
  UtensilsCrossed,
  MessageCircle,
  Zap
} from 'lucide-react';
import { useDeviceMotion } from '../hooks/useDeviceMotion';

export default function Hero({ onOpenConsultation }) {
  const sectionRef = useRef(null);
  const { enableParallax, prefersReducedMotion } = useDeviceMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // GPU-only Y-axis parallax strictly disabled on mobile viewports & reduced-motion
  const orbTranslateY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FAF0E6]"
    >
      {/* Instant-paint Static Poster Backdrop + Autoplay Muted Loop PlaysInline Hero Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <img
          src="/hero-poster.webp"
          alt=""
          width={1280}
          height={720}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        {!prefersReducedMotion && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/hero-poster.webp"
            className="absolute inset-0 w-full h-full object-cover opacity-80"
          >
            <source src="/hero-bg.mp4" type="video/mp4" />
          </video>
        )}
        {/* Warm Soft-Luxury Cream Veil for Crisp Text Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF0E6]/70 via-[#FAF0E6]/55 to-[#FAF0E6]" />
      </div>

      {/* Subtle Ambient Orbs (Desktop GPU Parallax only; static on mobile) */}
      <motion.div
        style={enableParallax ? { y: orbTranslateY } : undefined}
        className="absolute top-[180px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-gradient-to-tr from-[#D8959B]/25 via-[#C77389]/20 to-[#FAF0E6]/10 rounded-full orb-glow z-0"
        aria-hidden="true"
      />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#AEBF97]/20 rounded-full orb-glow z-0" aria-hidden="true" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-[#E1C7BA]/40 rounded-full orb-glow z-0" aria-hidden="true" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Top Location & Category Pill — Renders immediately (no entrance opacity delay) */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs sm:text-sm font-semibold text-[#2E2E2E] shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-[#AEBF97]" />
            <span className="text-[#8E4A4D] font-bold">Kolkata Born</span>
            <span className="text-[#8F8A87]">•</span>
            <span className="text-[#2E2E2E]">Powering Elite Indian F&amp;B Infrastructure</span>
          </div>
        </div>

        {/* Main Semantic <h1> — Immediate First Paint for Instant LCP */}
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#2E2E2E] leading-[1.15] sm:leading-[1.14]">
            Restaurant Technology{' '}
            <span className="text-[#8F8A87] font-normal">|</span>{' '}
            <span className="inline-block bg-gradient-to-r from-[#8E4A4D] via-[#C77389] to-[#8E4A4D] bg-clip-text text-transparent">
              Digital Infrastructure
            </span>{' '}
            <span className="text-[#8F8A87] font-normal">|</span>{' '}
            <span className="inline-block">AI &amp; Automation</span>
          </h1>
        </div>

        {/* Subhead — Immediate Render */}
        <p className="mt-6 text-center text-base sm:text-xl text-[#2E2E2E] max-w-2xl mx-auto font-medium leading-relaxed">
          Streamline operations, reduce third-party dependency, and scale profitability with bespoke digital ecosystems.
        </p>

        {/* Primary & Secondary CTAs — Immediate Render */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-[#8E4A4D] hover:bg-[#783e41] text-[#FAF0E6] font-bold text-base shadow-soft-lift transition-transform duration-200 hover:-translate-y-0.5 group focus:ring-2 focus:ring-[#8E4A4D]/50"
            aria-label="Explore Full Services and Pricing"
          >
            <span>Explore Full Services &amp; Pricing</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>

          <button
            onClick={onOpenConsultation}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl glass-card hover:bg-white/85 border border-[#8F8A87]/40 text-[#2E2E2E] font-bold text-base transition-transform duration-200 hover:-translate-y-0.5 shadow-sm focus:ring-2 focus:ring-[#8E4A4D]/30"
            aria-label="Schedule Consultation"
          >
            <Calendar className="w-4 h-4 text-[#8E4A4D]" />
            <span>Schedule Consultation</span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-y-3 gap-x-8 text-xs sm:text-sm text-[#4A4644] font-semibold">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#AEBF97]" />
            <span>Zero Aggregator Commission (0%)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#AEBF97]" />
            <span>WhatsApp Cloud API Direct</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#AEBF97]" />
            <span>Enterprise POS Sync</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-[#AEBF97]" />
            <span>Kolkata Dedicated On-Ground Support</span>
          </div>
        </div>

        {/* Matte Glass Floating Cards Showcase in Hero — Immediate Paint */}
        <div className="mt-14 relative max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-5 sm:p-8 border border-white/75 shadow-glass relative z-10 overflow-hidden">
            {/* Top Bar with Status */}
            <div className="flex flex-wrap items-center justify-between pb-5 border-b border-[#8F8A87]/20 gap-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#AEBF97]" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#8E4A4D]">
                  AXS Ecosystem Live Engine
                </span>
              </div>
              <div className="text-xs font-semibold text-[#4A4644] bg-white/75 px-3 py-1 rounded-full border border-white/80">
                Direct Restaurant Cloud v3.4
              </div>
            </div>

            {/* Grid of Interactive Real-time Mock Previews */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
              {/* Floating Item 1: WhatsApp AI Conversational Order */}
              <div className="p-4 rounded-2xl bg-white/75 border border-white/90 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#AEBF97]/25 flex items-center justify-center text-[#8E4A4D]">
                      <MessageCircle className="w-4 h-4 text-[#8E4A4D]" />
                    </div>
                    <span className="text-xs font-extrabold text-[#2E2E2E]">AXS Lync AI</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#AEBF97]/30 text-[#2E2E2E] font-bold">
                    24/7 Active
                  </span>
                </div>
                <div className="bg-[#FAF0E6] p-2.5 rounded-xl border border-[#8F8A87]/15 text-xs text-[#2E2E2E] mb-3 space-y-1">
                  <p className="font-bold text-[#8E4A4D]">Guest: "Table for 4 at 8 PM + Gondhoraj Chicken?"</p>
                  <p className="text-[#4A4644] text-[11px] font-medium">AI Bot: "Table 7 reserved. Platter added. Payment link sent!"</p>
                </div>
                <div className="text-[11px] text-[#4A4644] flex items-center gap-1 font-semibold">
                  <Zap className="w-3 h-3 text-[#C77389]" />
                  <span>Instant 1.2s NLP dispatch</span>
                </div>
              </div>

              {/* Floating Item 2: 0% Commission Direct Revenue */}
              <div className="p-4 rounded-2xl bg-white/75 border border-white/90 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#C77389]/20 flex items-center justify-center text-[#8E4A4D]">
                      <TrendingUp className="w-4 h-4 text-[#8E4A4D]" />
                    </div>
                    <span className="text-xs font-extrabold text-[#2E2E2E]">Margin Shield</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#C77389]/20 text-[#8E4A4D] font-bold">
                    0% Commission
                  </span>
                </div>
                <div className="my-1">
                  <div className="text-2xl font-black text-[#8E4A4D] tracking-tight">₹3,48,200</div>
                  <p className="text-[11px] text-[#4A4644] font-medium">Direct takeaway &amp; dine-in billing</p>
                </div>
                <div className="text-[11px] font-bold flex items-center gap-1 bg-[#AEBF97]/25 px-2 py-1 rounded-lg">
                  <CheckCircle2 className="w-3 h-3 text-[#8E4A4D]" />
                  <span className="text-[#2E2E2E]">Saved ₹94,000+ from aggregator cut</span>
                </div>
              </div>

              {/* Floating Item 3: Smart Hardware & Menu */}
              <div className="p-4 rounded-2xl bg-white/75 border border-white/90 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#D8959B]/25 flex items-center justify-center text-[#8E4A4D]">
                      <UtensilsCrossed className="w-4 h-4 text-[#8E4A4D]" />
                    </div>
                    <span className="text-xs font-extrabold text-[#2E2E2E]">AXSessories NFC</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#4A4644] font-bold border border-white">
                    Standee Sync
                  </span>
                </div>
                <div className="text-xs text-[#2E2E2E] space-y-1 mb-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-[#4A4644] font-medium">Table Tap Rate</span>
                    <span className="font-extrabold text-[#8E4A4D]">94.2%</span>
                  </div>
                  <div className="w-full bg-[#FAF0E6] h-1.5 rounded-full overflow-hidden">
                    <div className="bg-[#8E4A4D] h-full rounded-full w-[94%]" />
                  </div>
                  <p className="text-[10px] text-[#4A4644] pt-1 font-medium">Direct Google Reviews &amp; WhatsApp repeat re-orders</p>
                </div>
                <div className="text-[11px] text-[#4A4644] font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#AEBF97]" />
                  <span>Kolkata Cloud POS compatible</span>
                </div>
              </div>
            </div>
          </div>

          {/* Soft floating decorative element behind */}
          <div className="hidden md:block absolute -bottom-4 -right-4 w-40 h-28 bg-[#C77389]/20 rounded-3xl blur-xl -z-10" aria-hidden="true" />
          <div className="hidden md:block absolute -top-4 -left-4 w-40 h-28 bg-[#AEBF97]/25 rounded-3xl blur-xl -z-10" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
