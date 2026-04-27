import { motion } from 'motion/react';
import { TOOLS } from '../constants';

export default function Tools() {
  return (
    <section className="py-20 px-6 bg-bg-secondary/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-500">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all"
            >
              <span className="text-xl md:text-2xl font-display font-bold tracking-tighter uppercase">
                {tool.name}
              </span>
              <div className="w-8 h-[1px] bg-accent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
