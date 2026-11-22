import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  MessageCircle, 
  CheckCircle, 
  Sparkles, 
  Building2, 
  User, 
  Phone, 
  MapPin, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export default function ConsultationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    phone: '',
    location: 'Kolkata (Park Street / Central)',
    primaryInterest: 'All Solutions (Full Ecosystem)'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const message = `*New Restaurant Infrastructure Consultation Request*%0A%0A` +
      `*Restaurant Name:* ${encodeURIComponent(formData.restaurantName || 'Not specified')}%0A` +
      `*Owner/Manager:* ${encodeURIComponent(formData.ownerName || 'Not specified')}%0A` +
      `*Contact:* ${encodeURIComponent(formData.phone || 'Not specified')}%0A` +
      `*Location:* ${encodeURIComponent(formData.location)}%0A` +
      `*Primary Interest:* ${encodeURIComponent(formData.primaryInterest)}%0A%0A` +
      `Requested via AXS Labs Web Portal`;

    // Open WhatsApp after brief delay
    setTimeout(() => {
      window.open(`https://wa.me/917003951988?text=${message}`, '_blank');
    }, 900);
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="consultation-modal-title"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#2E2E2E]/45 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-lg glass-card bg-[#FAF0E6]/95 backdrop-blur-2xl rounded-4xl p-6 sm:p-8 border border-white/90 shadow-2xl z-10 my-8 overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-[#2E2E2E] transition-colors focus:ring-2 focus:ring-[#8E4A4D]/40"
            aria-label="Close consultation modal"
          >
            <X className="w-4 h-4" />
          </button>

          {!submitted ? (
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8E4A4D]/10 text-[#8E4A4D] text-[11px] font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-[#C77389]" />
                <span>Private 1-on-1 Strategy Session</span>
              </div>

              <h2 id="consultation-modal-title" className="text-2xl font-black text-[#2E2E2E] tracking-tight">
                Schedule Architecture Consultation
              </h2>
              <p className="mt-1 text-xs text-[#4A4644] font-medium leading-relaxed">
                Connect directly with AXS Labs founders to assess your aggregator commissions and design your restaurant's digital infrastructure.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label 
                    htmlFor="modal-restaurant-name" 
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4644] mb-1"
                  >
                    Restaurant / Cafe Brand Name
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-[#8E4A4D] absolute left-3.5 top-3.5" />
                    <input
                      id="modal-restaurant-name"
                      type="text"
                      required
                      placeholder="e.g. Mocambo, Peter Cat, Cafe Drifter"
                      value={formData.restaurantName}
                      onChange={(e) => setFormData({ ...formData, restaurantName: e.target.value })}
                      aria-label="Restaurant or Cafe Brand Name"
                      className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-white/90 text-xs sm:text-sm text-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#8E4A4D]/40 font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label 
                      htmlFor="modal-owner-name" 
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4644] mb-1"
                    >
                      Founder / Manager Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8E4A4D] absolute left-3.5 top-3.5" />
                      <input
                        id="modal-owner-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.ownerName}
                        onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                        aria-label="Founder or Manager Full Name"
                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-white/90 text-xs sm:text-sm text-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#8E4A4D]/40 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label 
                      htmlFor="modal-phone" 
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4644] mb-1"
                    >
                      WhatsApp Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8E4A4D] absolute left-3.5 top-3.5" />
                      <input
                        id="modal-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        aria-label="WhatsApp Phone Number"
                        className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/80 border border-white/90 text-xs sm:text-sm text-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#8E4A4D]/40 font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label 
                      htmlFor="modal-location" 
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4644] mb-1"
                    >
                      Location / Neighborhood
                    </label>
                    <select
                      id="modal-location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      aria-label="Restaurant Location or Neighborhood"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-white/90 text-xs text-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#8E4A4D]/40 font-medium"
                    >
                      <option>Kolkata (Park Street / Central)</option>
                      <option>Kolkata (Salt Lake / New Town)</option>
                      <option>Kolkata (Hindustan Park / South)</option>
                      <option>Kolkata (Ballygunge / Alipore)</option>
                      <option>Howrah & Greater Kolkata</option>
                      <option>Other Indian Culinary Hub</option>
                    </select>
                  </div>

                  <div>
                    <label 
                      htmlFor="modal-interest" 
                      className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4644] mb-1"
                    >
                      Priority Focus
                    </label>
                    <select
                      id="modal-interest"
                      value={formData.primaryInterest}
                      onChange={(e) => setFormData({ ...formData, primaryInterest: e.target.value })}
                      aria-label="Priority Focus Area"
                      className="w-full px-3.5 py-2.5 rounded-2xl bg-white/80 border border-white/90 text-xs text-[#2E2E2E] focus:outline-none focus:ring-2 focus:ring-[#8E4A4D]/40 font-medium"
                    >
                      <option>All Solutions (Full Ecosystem)</option>
                      <option>AXS Lync (WhatsApp AI Bot)</option>
                      <option>0% Commission Direct Website</option>
                      <option>AXS Studio (Viral Reels & UGC)</option>
                      <option>AXSessories (NFC Smart Standees)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    aria-label="Submit consultation request and open WhatsApp"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-[#8E4A4D] hover:bg-[#723a3d] text-[#FAF0E6] font-bold text-sm shadow-md transition-all duration-200 focus:ring-2 focus:ring-[#8E4A4D]/50"
                  >
                    <MessageCircle className="w-4 h-4 text-[#AEBF97]" />
                    <span>Proceed to Direct WhatsApp Brief</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-center text-[#4A4644] mt-2 font-medium">
                    Direct line with Affan Danish &amp; AXS Labs Core Technical Team. Prefer email? Reach us at{' '}
                    <a href="mailto:contact.axslabs@gmail.com" className="text-[#8E4A4D] font-bold hover:underline">
                      contact.axslabs@gmail.com
                    </a>
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#AEBF97]/30 text-[#8E4A4D] flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-[#8E4A4D]" />
              </div>
              <h3 className="text-xl font-bold text-[#2E2E2E]">
                Connecting to AXS Labs WhatsApp
              </h3>
              <p className="text-xs text-[#4A4644] max-w-xs mx-auto font-medium">
                Opening verified WhatsApp chat with Founder Affan Danish (+91 7003951988) with your restaurant dossier... You can also email us directly at{' '}
                <a href="mailto:contact.axslabs@gmail.com" className="text-[#8E4A4D] font-bold underline">
                  contact.axslabs@gmail.com
                </a>
              </p>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="px-6 py-2 rounded-xl bg-white/90 text-xs font-bold text-[#8E4A4D] border border-[#8E4A4D]/20 hover:bg-white"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
