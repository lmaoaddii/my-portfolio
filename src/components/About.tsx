import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-bg-secondary relative overflow-hidden">
      {/* Decorative Text Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-black text-white/5 select-none pointer-events-none whitespace-nowrap">
        ADDII VISUALS
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <img 
              src="https://picsum.photos/seed/designer/800/1000" 
              alt="Designer Portrait" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-accent/20 mix-blend-overlay" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-8"
        >
          <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase">
            About Me
          </span>
          <h2 className="text-5xl md:text-7xl font-bold leading-tight">
            I AM A VISUAL <br />
            STORYTELLER<span className="text-accent">.</span>
          </h2>
          <p className="text-xl text-text-secondary leading-relaxed">
            Based in the digital realm, I blend editorial aesthetics with modern minimalism 
            to create impactful visual experiences. My philosophy is simple: 
            <span className="text-text-primary font-medium"> Design should be felt, not just seen.</span>
          </p>
          <p className="text-lg text-text-secondary">
            With over 8 years of experience in event creatives and video editing, 
            I've helped brands like Velocity X and Flora & Fauna redefine their visual 
            presence in a crowded digital landscape.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <h4 className="text-4xl font-display font-bold text-accent">8+</h4>
              <p className="text-sm font-mono text-text-secondary uppercase tracking-widest mt-2">Years Exp.</p>
            </div>
            <div>
              <h4 className="text-4xl font-display font-bold text-accent">120+</h4>
              <p className="text-sm font-mono text-text-secondary uppercase tracking-widest mt-2">Projects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
