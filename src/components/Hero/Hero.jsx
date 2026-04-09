import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Play, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { ContainerScroll } from '../ui/container-scroll-animation';
import { InfiniteGrid } from '../ui/the-infinite-grid';
import DashboardMockup from '../ui/DashboardMockup';
import { content } from '../../data/content';
import flagKH from '../../assets/KH.png';

export default function Hero() {
  const { badge, headline, cta } = content.hero;
  const [showDemo, setShowDemo] = useState(false);

  return (
    <>
    <InfiniteGrid className="min-h-screen">
      {/* Gradient Blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-20 -right-16 w-[400px] h-[400px] bg-gradient-to-br from-accent-orange to-yellow-400 rounded-full blur-[100px] opacity-40 animate-blob" />
        <div className="absolute -top-10 left-[10%] w-[350px] h-[350px] bg-gradient-to-br from-accent-purple to-violet-400 rounded-full blur-[100px] opacity-30 animate-blob [animation-delay:2s]" />
        <div className="absolute top-1/2 -left-24 w-[300px] h-[300px] bg-gradient-to-br from-accent-blue to-blue-400 rounded-full blur-[100px] opacity-25 animate-blob [animation-delay:4s]" />
        <div className="absolute -bottom-16 right-[20%] w-[250px] h-[250px] bg-gradient-to-br from-accent-pink to-pink-400 rounded-full blur-[100px] opacity-30 animate-blob [animation-delay:6s]" />
      </div>

      <ContainerScroll
        titleComponent={
          <div className="flex flex-col items-center gap-5 animate-slide-up px-4">
            <Badge variant="default">{badge}</Badge>

            <h1 className="text-4xl md:text-5xl lg:text-[4.5rem] font-bold leading-[1.1] text-text-heading text-center tracking-tight">
              Perfect solution <br />
              for billing & collection
            </h1>

            <p className="text-text-body text-base md:text-lg max-w-xl text-center leading-relaxed">
              Assign virtual accounts, create and send bills, then track payments from any bank — all in one place.
            </p>

            <div className="flex gap-4 flex-wrap justify-center pt-2">
              <button
                onClick={() => setShowDemo(true)}
                className="inline-flex items-center justify-center gap-2 font-semibold border-2 rounded-lg cursor-pointer transition-all duration-250 whitespace-nowrap bg-primary text-white border-primary hover:bg-primary-hover hover:border-primary-hover hover:-translate-y-0.5 hover:shadow-lg px-8 py-3 text-lg"
              >
                {cta.primary} <ArrowRight size={18} />
              </button>
              <Button variant="secondary" size="large" href="/signup">
                <Play size={16} /> {cta.secondary}
              </Button>
            </div>
          </div>
        }
      >
        <DashboardMockup />
      </ContainerScroll>

    </InfiniteGrid>

    {/* ═══ Book a Demo Popup — portaled to body ═══ */}
      {createPortal(
        <AnimatePresence>
          {showDemo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4"
              onClick={() => setShowDemo(false)}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', duration: 0.4 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[90%] md:max-w-[40%] max-h-[90vh] overflow-y-auto z-10"
              >
                <button
                  onClick={() => setShowDemo(false)}
                  className="absolute top-4 right-4 text-text-muted hover:text-text-heading transition-colors cursor-pointer z-10"
                >
                  <X size={20} />
                </button>

                <div className="p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-text-heading text-center">
                    Let's get you scheduled!
                  </h2>
                  <p className="text-text-muted text-sm text-center mt-2">
                    First enter your email so we know where to send your invite and confirmation.
                  </p>

                  <form
                    className="mt-8 space-y-5"
                    onSubmit={(e) => { e.preventDefault(); setShowDemo(false); }}
                  >
                    <div>
                      <label className="block text-sm font-semibold text-text-heading mb-1.5">Full Name <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Enter the value" required className="w-full px-4 py-3 border border-border rounded-lg text-sm text-text-heading placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-text-heading mb-1.5">Address <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="Enter the value" required className="w-full px-4 py-3 border border-border rounded-lg text-sm text-text-heading placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-text-heading mb-1.5">Telephone Number <span className="text-red-500">*</span></label>
                      <div className="flex gap-2">
                        <div className="flex items-center gap-1 px-2 sm:px-3 py-3 border border-border rounded-lg text-sm text-text-heading shrink-0 cursor-pointer hover:border-primary/40 transition-colors">
                          <img src={flagKH} alt="KH" className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover" />
                          <span className="font-medium text-xs sm:text-sm">+855</span>
                          <ChevronDown size={12} className="text-text-muted" />
                        </div>
                        <input type="tel" placeholder="Telephone Number" required className="min-w-0 flex-1 px-3 sm:px-4 py-3 border border-border rounded-lg text-sm text-text-heading placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-text-heading mb-1.5">Email <span className="text-red-500">*</span></label>
                      <input type="email" placeholder="Enter the value" required className="w-full px-4 py-3 border border-border rounded-lg text-sm text-text-heading placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" />
                    </div>

                    <div className="border-t border-border" />

                    <button type="submit" className="w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover transition-colors cursor-pointer text-sm">
                      Submit
                    </button>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
