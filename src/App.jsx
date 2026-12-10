import React, { useState, lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import { MessageCircle } from 'lucide-react';

// Modal is only mounted on interaction, so lazy-load it off the critical path
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const handleOpenConsultation = () => {
    setIsConsultationOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsConsultationOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF0E6] text-[#2E2E2E] font-sans selection:bg-[#C77389] selection:text-white relative">
        {/* Route change scroll-to-top & hash resolver */}
        <ScrollToTop />

        {/* Sticky Glassmorphism Navigation Bar */}
        <Navbar onOpenConsultation={handleOpenConsultation} />

        {/* Main Content Routed Pages */}
        <main>
          <Routes>
            <Route path="/" element={<HomePage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="/services" element={<ServicesPage onOpenConsultation={handleOpenConsultation} />} />
            <Route path="*" element={<HomePage onOpenConsultation={handleOpenConsultation} />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Lazy-loaded Interactive Consultation Modal */}
        {isConsultationOpen && (
          <Suspense fallback={null}>
            <ConsultationModal
              isOpen={isConsultationOpen}
              onClose={handleCloseConsultation}
            />
          </Suspense>
        )}

        {/* Floating WhatsApp Quick Action Button for Mobile / Quick Inquiries */}
        <aside aria-label="Quick WhatsApp Contact" className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
          <a
            href="https://wa.me/917003951988?text=Hello%20AXS%20Labs%2C%20I%20am%20interested%20in%20your%20digital%20infrastructure%20services%20for%20my%20restaurant."
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#8E4A4D] hover:bg-[#723a3d] text-[#FAF0E6] shadow-xl transition-transform duration-200 hover:scale-105 border border-white/50 focus:ring-2 focus:ring-[#8E4A4D]/50"
            aria-label="Direct WhatsApp Chat with AXS Labs (+91 70039 51988)"
          >
            <span className="relative flex h-3 w-3" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#AEBF97] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#AEBF97]"></span>
            </span>
            <MessageCircle className="w-5 h-5 text-[#FAF0E6]" aria-hidden="true" />
            <span className="text-xs font-bold hidden sm:inline-block pr-1">
              WhatsApp Us
            </span>
          </a>
        </aside>
      </div>
    </MotionConfig>
  );
}
