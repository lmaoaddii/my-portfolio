import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, DollarSign, Clock } from 'lucide-react';

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HireMeModal({ isOpen, onClose }: HireMeModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectDetails: '',
    budget: '',
    contractBasis: 'Part-time'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd send this to an API or email service
    console.log('Form submitted:', formData);
    
    // Show success state (simplified for now)
    alert('Thank you! Your inquiry has been sent. I will get back to you shortly.');
    onClose();
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      projectDetails: '',
      budget: '',
      contractBasis: 'Part-time'
    });
  };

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
            className="relative w-full max-w-2xl bg-bg-secondary rounded-[40px] border border-white/10 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="p-8 md:p-12 border-b border-white/5 flex justify-between items-center bg-accent/5">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tighter">
                  START A PROJECT<span className="text-accent">.</span>
                </h2>
                <p className="text-text-secondary mt-2 font-mono text-[10px] uppercase tracking-[0.2em]">
                  Let's build something extraordinary together
                </p>
              </div>
              <button 
                onClick={onClose}
                className="w-12 h-12 rounded-full bg-white/5 hover:bg-accent text-white flex items-center justify-center transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-8 md:p-12 flex flex-col gap-6 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Your Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Email Address</label>
                  <input 
                    required
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@example.com"
                    className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-mono uppercase tracking-widest text-text-secondary">Project Details</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.projectDetails}
                  onChange={(e) => setFormData({...formData, projectDetails: e.target.value})}
                  placeholder="Tell me about your vision, goals, and what you're looking to achieve..."
                  className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none placeholder:text-white/20"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <DollarSign size={12} className="text-accent" />
                    Estimated Budget
                  </label>
                  <input 
                    required
                    type="text" 
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    placeholder="$5,000 - $10,000"
                    className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors placeholder:text-white/20"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-text-secondary flex items-center gap-2">
                    <Clock size={12} className="text-accent" />
                    Contract Basis
                  </label>
                  <div className="relative">
                    <select 
                      value={formData.contractBasis}
                      onChange={(e) => setFormData({...formData, contractBasis: e.target.value})}
                      className="w-full bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors appearance-none cursor-pointer"
                    >
                      <option value="Part-time">Part-time</option>
                      <option value="Full-time">Full-time</option>
                      <option value="Long-term">Long-term</option>
                      <option value="Project-based">Project-based</option>
                      <option value="Retainer">Retainer</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-6 bg-accent text-white font-black text-lg rounded-2xl mt-4 transition-all flex items-center justify-center gap-3 shadow-xl shadow-accent/20"
              >
                SUBMIT INQUIRY
                <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
