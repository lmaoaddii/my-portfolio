import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsModal({ isOpen, onClose }: TermsModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-bg-primary/95 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-3xl bg-bg-secondary rounded-[40px] border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 md:p-12 border-b border-white/5 flex justify-between items-center bg-accent/5">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter">
                  TERMS OF SERVICE<span className="text-accent">.</span>
                </h2>
                <p className="text-text-secondary mt-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                  Last Updated: April 2026
                </p>
              </div>
              <button 
                onClick={onClose}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-accent text-white flex items-center justify-center transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 md:p-12 overflow-y-auto max-h-[60vh] no-scrollbar space-y-8 text-text-secondary leading-relaxed">
              <section>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  1. PROJECT COMMENCEMENT & PAYMENTS
                </h3>
                <p>
                  A non-refundable deposit of 50% is required before any work begins. The remaining 50% is due upon project completion, prior to the delivery of final high-resolution assets. For long-term contracts, billing will occur on a bi-weekly or monthly basis as agreed upon.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  2. REVISIONS & FEEDBACK
                </h3>
                <p>
                  Each project includes up to 3 rounds of revisions. Additional revisions beyond this scope will be billed at an hourly rate of $75/hour. Feedback must be provided within 48 hours of asset delivery to maintain project timelines.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  3. DELIVERY & TIMELINES
                </h3>
                <p>
                  Estimated delivery dates are provided at the start of the project. Delays in feedback or payment will result in corresponding shifts in delivery dates. Final assets will be delivered via a secure cloud link once the final payment is cleared.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  4. INTELLECTUAL PROPERTY
                </h3>
                <p>
                  Upon full payment, the client receives full ownership of the final delivered assets for their intended use. Addii Visuals retains the right to showcase the work in portfolios, social media, and marketing materials unless a Non-Disclosure Agreement (NDA) is signed.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  5. CANCELLATION POLICY
                </h3>
                <p>
                  If a project is cancelled by the client after work has commenced, the initial deposit will be retained. If the work completed exceeds the value of the deposit, the client will be billed for the additional hours worked.
                </p>
              </section>
            </div>

            <div className="p-8 bg-bg-primary/50 border-t border-white/5 text-center">
              <button 
                onClick={onClose}
                className="px-8 py-4 bg-white text-bg-primary font-bold rounded-full hover:bg-accent hover:text-white transition-all"
              >
                I UNDERSTAND
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
