import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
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
            className="relative w-full max-w-2xl bg-bg-secondary rounded-[40px] border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-8 md:p-12 border-b border-white/5 flex justify-between items-center bg-accent/5">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter">
                  PRIVACY POLICY<span className="text-accent">.</span>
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

            <div className="p-8 md:p-12 overflow-y-auto max-h-[50vh] no-scrollbar space-y-6 text-text-secondary leading-relaxed">
              <p>
                At Addii Visuals, we respect your privacy and are committed to protecting any personal information you share with us. This Privacy Policy outlines how we collect, use, and safeguard your data.
              </p>

              <section>
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  DATA COLLECTION
                </h3>
                <p>
                  We collect information that you voluntarily provide to us through our contact forms, including your name, email address, and project details. This information is used solely for the purpose of communicating with you regarding your project inquiry.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  DATA USAGE
                </h3>
                <p>
                  Your information will never be sold, traded, or shared with third parties without your explicit consent, except as required by law. We use your data to provide our services, process payments, and improve our creative offerings.
                </p>
              </section>

              <section>
                <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  SECURITY
                </h3>
                <p>
                  We implement industry-standard security measures to protect your data from unauthorized access, alteration, disclosure, or destruction.
                </p>
              </section>
            </div>

            <div className="p-8 bg-bg-primary/50 border-t border-white/5 text-center">
              <button 
                onClick={onClose}
                className="px-8 py-4 bg-white text-bg-primary font-bold rounded-full hover:bg-accent hover:text-white transition-all"
              >
                CLOSE
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
