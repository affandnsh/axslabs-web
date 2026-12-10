import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight, CheckCircle2, TrendingUp, IndianRupee, ShieldAlert } from 'lucide-react';

export default function SavingsCalculator({ onOpenConsultation }) {
  const [monthlyRevenue, setMonthlyRevenue] = useState(600000); // 6 Lakh INR monthly online orders
  const aggregatorCutPercentage = 28; // Swiggy/Zomato typical average take rate (commissions + convenience + ad fees)

  const commissionLostMonthly = Math.round(monthlyRevenue * (aggregatorCutPercentage / 100));
  const commissionLostYearly = commissionLostMonthly * 12;
  const directRetainedYearly = commissionLostYearly;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative bg-[#FAF0E6]" aria-labelledby="calculator-heading">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-5xl mx-auto"
      >
        <div className="glass-card rounded-4xl p-6 sm:p-10 lg:p-12 border border-white/80 shadow-glass relative overflow-hidden bg-gradient-to-br from-white/70 via-white/50 to-[#E1C7BA]/40">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Interactive Slider */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8E4A4D]/10 text-[#8E4A4D] text-xs font-bold uppercase tracking-wider mb-3">
                <Calculator className="w-3.5 h-3.5" />
                <span>Aggregator Commission Audit</span>
              </div>

              <h2 id="calculator-heading" className="text-2xl sm:text-3xl font-extrabold text-[#2E2E2E] tracking-tight">
                How much is your restaurant losing to 28% third-party cuts?
              </h2>
              
              <p className="mt-2 text-sm text-[#4A4644] font-medium leading-relaxed">
                Aggregators mask their true cost through commissions, packaging levies, customer data withholding, and sponsored bidding wars. Move your repeat regulars to your own 0% commission direct channel.
              </p>

              {/* Slider Control */}
              <div className="mt-8 space-y-4 bg-white/80 p-5 rounded-2xl border border-white shadow-sm">
                <div className="flex justify-between items-center">
                  <label 
                    htmlFor="monthly-revenue-slider" 
                    className="text-xs font-bold uppercase tracking-wider text-[#4A4644]"
                  >
                    Your Monthly Online Delivery / Takeaway Revenue:
                  </label>
                  <span className="text-xl font-extrabold text-[#8E4A4D]">
                    ₹{monthlyRevenue.toLocaleString('en-IN')}
                  </span>
                </div>

                <input
                  id="monthly-revenue-slider"
                  type="range"
                  min="100000"
                  max="3000000"
                  step="50000"
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                  aria-label="Monthly online revenue range in Indian Rupees"
                  aria-valuemin="100000"
                  aria-valuemax="3000000"
                  aria-valuenow={monthlyRevenue}
                  aria-valuetext={`₹${monthlyRevenue.toLocaleString('en-IN')}`}
                  className="w-full h-2.5 bg-[#E1C7BA] rounded-lg appearance-none cursor-pointer accent-[#8E4A4D]"
                />

                <div className="flex justify-between text-[11px] text-[#4A4644] font-bold">
                  <span>₹1 Lakh / mo</span>
                  <span>₹15 Lakh / mo</span>
                  <span>₹30 Lakh / mo</span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-[#2E2E2E] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#AEBF97] shrink-0" />
                  <span>Direct UPI into Current A/C</span>
                </div>
                <div className="flex items-center gap-2 text-[#2E2E2E] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#AEBF97] shrink-0" />
                  <span>You own 100% of Diner Phone Numbers</span>
                </div>
              </div>
            </div>

            {/* Right Column: Calculations Breakdown Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#8E4A4D] to-[#723a3d] text-[#FAF0E6] p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C77389]/20 rounded-full blur-2xl" />

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#AEBF97] border-b border-white/15 pb-3">
                  <span>Estimated Commission Loss</span>
                  <span>~28% Aggregator Tax</span>
                </div>

                <div className="my-5">
                  <span className="text-xs uppercase tracking-wider text-[#FAF0E6]/80 font-semibold">Monthly Bleed:</span>
                  <div className="text-3xl font-black tracking-tight text-[#FAF0E6]">
                    -₹{commissionLostMonthly.toLocaleString('en-IN')}
                  </div>
                  <span className="text-[11px] text-[#FAF0E6]/75">Paid to third-party delivery platforms</span>
                </div>

                <div className="p-4 rounded-2xl bg-white/10 border border-white/15 mb-6">
                  <span className="text-xs uppercase tracking-wider text-[#AEBF97] font-bold">Annual Capital Recoverable:</span>
                  <div className="text-3xl sm:text-4xl font-black text-[#AEBF97] mt-1">
                    ₹{directRetainedYearly.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-[#FAF0E6]/85 mt-1 font-medium">
                    Pure margin retained by building your bespoke AXS Labs infrastructure.
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  onClick={onOpenConsultation}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#FAF0E6] hover:bg-white text-[#8E4A4D] font-bold text-sm transition-all duration-200 shadow-md hover:scale-[1.02] focus:ring-2 focus:ring-white"
                  aria-label="Reclaim your margins now by booking a strategy session"
                >
                  <span>Reclaim Your Margins Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/services#pricing"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#FAF0E6]/90 hover:text-white underline underline-offset-4"
                  aria-label="View transparent pricing plans"
                >
                  <span>See Implementation Investment Plans</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
