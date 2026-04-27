import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      id="home" 
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center px-6 pt-20 overflow-hidden"
    >
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] -z-10" 
      />
      
      {/* Floating AV Logomark */}
      <motion.div
        style={{ y: y2, rotate, opacity }}
        className="absolute top-20 right-[10%] w-64 h-64 opacity-5 pointer-events-none -z-10 select-none flex items-center justify-center font-display font-black text-[150px] tracking-tighter"
      >
        <span className="text-white">A</span>
        <span className="text-accent -ml-12">V</span>
      </motion.div>

      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-accent font-mono text-sm tracking-widest mb-6 uppercase">
            Visual Designer & Video Editor
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold leading-[0.9] tracking-tighter mb-8 text-balance">
            CRAFTING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">DIGITAL</span> <br />
            EXHIBITIONS<span className="text-accent">.</span>
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12">
            <p className="max-w-md text-lg md:text-xl text-text-secondary leading-relaxed">
              Specializing in event creatives, video editing, and short-form content. 
              Turning complex ideas into striking, memorable creative experiences.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#work"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-accent text-white font-bold rounded-full flex items-center gap-2 group transition-all"
              >
                VIEW WORK
                <ArrowDownRight size={20} className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-full transition-all"
              >
                CONTACT ME
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-text-secondary rotate-90 mb-8">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
