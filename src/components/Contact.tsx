import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Instagram, ArrowUpRight } from 'lucide-react';
import HireMeModal from './HireMeModal';
import TermsModal from './TermsModal';
import PrivacyModal from './PrivacyModal';

const BehanceIcon = ({ size = 24 }: { size?: number }) => (
  <img 
    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAABs0lEQVR4nO2WyytEURzHP6RMVqNBEgvPhSgLIpIwee1G2diwsbBhiWIlUVYiWxb+Aclm7Dx25LFQ5LGSzIIoK4+rmzN1nM59nCvZ3G99N7/f9577OXfOYyBUqFDfinu4E6gDivgjWQa+BiaB7P8CsIS3gAyH8QaABQdX+QF4Ah4lvzhA9DoArLmA9/gBiGoytcCNkpt1AMgHyhycExTA1piSW8JdlUC7cKlb0PIJMKrkbCCdBoFzzbhHQFtQgBLgQsqkgFxNbs5j8b4D/V4Ax8Ch5FPgTerfA82al3dLmU9gFegAEsC21HsGYm4AXt4Uv6+qAymzqPSygDOpP/UbAEtsTfuETCtPzDrd79PsgGWpv2uyBuwDp0J8Ujl3B0REpslwAg8mADLIiZK1Z2qryxDgNQiArXUlOy7qNUq9HANZBgD7SnZY1CPiCE/XRzTPVgMTwglTgJg4etVsvZRZUbZqi9RrBG6l/pAbgHoZ2f7Q5PYUyKi4rtXFllJqO0CmG4AfXwLFmi9VCCRdnkuKLftDloGvgGmnW01SAzAjFu0GMA+0Bv1LFhcDFni8NFSoUJjqCySWM91qE4q4AAAAAElFTkSuQmCC" 
    alt="Behance"
    width={size}
    height={size}
    referrerPolicy="no-referrer"
    className="brightness-0 invert"
  />
);

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-6 block">
              Get in Touch
            </span>
            <h2 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-12">
              LET'S CREATE <br />
              SOMETHING <br />
              BOLD<span className="text-accent">.</span>
            </h2>
            
            <div className="flex flex-col gap-8">
              <a 
                href="mailto:work.adityashukla7@gmail.com" 
                className="text-2xl md:text-4xl font-display font-medium hover:text-accent transition-colors flex items-center gap-4 group"
              >
                work.adityashukla7@gmail.com
                <ArrowUpRight size={32} className="opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
              </a>
              
              <div className="flex gap-6 mt-8">
                {[
                  { icon: Instagram, href: 'https://www.instagram.com/madebyaddii/', label: 'Instagram' },
                  { icon: BehanceIcon, href: 'https://www.behance.net/addiiviz', label: 'Behance' },
                  { icon: Mail, href: 'mailto:work.adityashukla7@gmail.com', label: 'Email' },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target={social.href.startsWith('http') ? "_blank" : undefined}
                    rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                    whileHover={{ y: -5, color: '#FF4D00' }}
                    className="w-14 h-14 rounded-2xl bg-bg-secondary border border-white/5 flex items-center justify-center text-text-secondary transition-all"
                    title={social.label}
                  >
                    <social.icon size={24} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-bg-secondary p-10 rounded-[40px] border border-white/5"
          >
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-text-secondary">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono uppercase tracking-widest text-text-secondary">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-widest text-text-secondary">Subject</label>
                <input 
                  type="text" 
                  placeholder="New Project Inquiry"
                  className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono uppercase tracking-widest text-text-secondary">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="bg-bg-primary border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-accent text-white font-bold rounded-2xl mt-4 transition-all"
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 p-12 md:p-20 bg-accent rounded-[40px] text-center flex flex-col items-center gap-8"
        >
          <h3 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-3xl">
            READY TO START YOUR NEXT PROJECT?
          </h3>
          <motion.button
            onClick={() => setIsModalOpen(true)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-white text-accent font-black text-xl rounded-full shadow-2xl hover:bg-bg-primary hover:text-white transition-all flex items-center gap-3"
          >
            HIRE ME NOW
            <ArrowUpRight size={28} />
          </motion.button>
        </motion.div>

        <div className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-text-secondary text-sm font-mono">
          <p>© 2026 ADDII VISUALS. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <button 
              onClick={() => setIsPrivacyOpen(true)}
              className="hover:text-white transition-colors"
            >
              PRIVACY POLICY
            </button>
            <button 
              onClick={() => setIsTermsOpen(true)}
              className="hover:text-white transition-colors"
            >
              TERMS OF SERVICE
            </button>
          </div>
        </div>
      </div>

      <HireMeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <TermsModal isOpen={isTermsOpen} onClose={() => setIsTermsOpen(false)} />
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} />
    </section>
  );
}
