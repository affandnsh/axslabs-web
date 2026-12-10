import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ArrowUpRight, 
  MessageCircle, 
  ShieldCheck, 
  Building2, 
  ChevronRight
} from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;
  const navigate = useNavigate();
  const location = useLocation();

  const handleLinkClick = (e, path, hash) => {
    e.preventDefault();
    if (hash) {
      if (location.pathname === path) {
        const el = document.querySelector(hash);
        if (el) {
          const yOffset = -90;
          const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      } else {
        navigate(path + hash);
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) {
            const yOffset = -90;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 150);
      }
    } else {
      if (location.pathname === path) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate(path);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'Home', path: '/', hash: '' },
    { name: 'Core Services & Pillars', path: '/services', hash: '' },
    { name: '11-Step Automation Engine', path: '/services', hash: '#automations' },
    { name: 'Implementation Pricing', path: '/services', hash: '#pricing' },
    { name: 'Commission Calculator', path: '/', hash: '#calculator-heading' },
  ];

  const policyLinks = [
    { name: 'Refund & Payment Policy', path: '/services', hash: '#policies' },
    { name: 'Terms & Conditions', path: '/services', hash: '#policies' },
    { name: 'Privacy & Data Governance', path: '/services', hash: '#policies' },
    { name: 'Razorpay / MSME Standards', path: '/services', hash: '#policies' },
  ];

  return (
    <footer className="bg-[#E1C7BA] text-[#2E2E2E] pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-t border-[#8F8A87]/30 relative overflow-hidden" aria-label="Footer">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#8F8A87]/30">
          
          {/* Brand Info & Mission (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#8E4A4D] flex items-center justify-center text-[#FAF0E6] shadow-md font-extrabold text-base">
                AXS
              </div>
              <span className="text-2xl font-black tracking-tight text-[#2E2E2E]">
                AXS Labs
              </span>
            </div>

            <p className="text-xs sm:text-sm font-semibold text-[#8E4A4D] uppercase tracking-wider">
              Founded by Affan Danish
            </p>

            <p className="text-sm text-[#4A4644] font-medium leading-relaxed max-w-sm">
              Kolkata-based digital infrastructure and growth agency for restaurants. Unifying ordering, guest intelligence, AI automation, and marketing to eliminate aggregator dependency and scale net profitability.
            </p>

            {/* Direct Connect Buttons */}
            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href="https://wa.me/917003951988?text=Hello%20AXS%20Labs%2C%20I%20would%20like%20to%20discuss%20solutions%20for%20my%20restaurant."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact Enterprise WhatsApp"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#8E4A4D] hover:bg-[#723a3d] text-[#FAF0E6] text-xs font-bold shadow-sm transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 text-[#AEBF97]" />
                <span>Enterprise WhatsApp</span>
              </a>

              <a
                href="mailto:contact.axslabs@gmail.com"
                aria-label="Email AXS Labs"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/80 hover:bg-white text-[#2E2E2E] text-xs font-bold border border-white/90 transition-all duration-200"
              >
                <Mail className="w-3.5 h-3.5 text-[#8E4A4D]" />
                <span>contact.axslabs@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#8E4A4D] mb-4">
              Infrastructure &amp; Plans
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {navLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={`${item.path}${item.hash}`}
                    onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                    className="text-[#2E2E2E] hover:text-[#8E4A4D] font-medium transition-colors flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-[#8E4A4D]" />
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance & Contact (Col 9-12) */}
          <div className="lg:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#8E4A4D] mb-4">
              Registered Office &amp; Contact
            </h2>
            
            <div className="space-y-3.5 text-xs text-[#2E2E2E]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#8E4A4D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#2E2E2E]">Registered Office:</span>
                  <p className="text-[#4A4644] font-medium leading-relaxed">
                    14/1, Mofidul Islam Lane, Kolkata 700014,<br />
                    West Bengal, India.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Building2 className="w-4 h-4 text-[#8E4A4D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#2E2E2E]">Enterprise Line:</span>
                  <a href="tel:+917003951988" className="hover:text-[#8E4A4D] font-bold text-[#8E4A4D]">
                    +91 7003951988
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-[#8E4A4D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#2E2E2E]">Founder Direct Line:</span>
                  <a href="tel:+919123004152" className="hover:text-[#8E4A4D] font-bold text-[#8E4A4D]">
                    +91 9123004152 (Affan Danish)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-[#8E4A4D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#2E2E2E]">Official Inquiries:</span>
                  <a href="mailto:contact.axslabs@gmail.com" className="hover:text-[#8E4A4D] font-bold text-[#2E2E2E]">
                    contact.axslabs@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#8E4A4D] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-[#2E2E2E]">Merchant Verification:</span>
                  <span className="text-[#4A4644] font-medium">Razorpay Verified Policy Standard &amp; MSME Aligned</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#4A4644] gap-4 font-medium">
          <div className="flex items-center gap-2">
            <span>© {currentYear} <strong className="text-[#2E2E2E]">AXS Labs</strong>. Founded by Affan Danish. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {policyLinks.map((p, idx) => (
              <React.Fragment key={p.name}>
                {idx > 0 && <span className="text-[#8F8A87]">•</span>}
                <a
                  href={`${p.path}${p.hash}`}
                  onClick={(e) => handleLinkClick(e, p.path, p.hash)}
                  className="hover:text-[#8E4A4D] font-semibold transition-colors"
                >
                  {p.name}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
