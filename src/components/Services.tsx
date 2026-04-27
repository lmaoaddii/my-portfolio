import { motion } from 'motion/react';
import { SKILLS } from '../constants';
import { CheckCircle2 } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              Expertise
            </span>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              SERVICES & <br />
              CAPABILITIES<span className="text-accent">.</span>
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-md text-text-secondary text-lg"
          >
            Providing end-to-end creative solutions from conceptual thinking 
            to polished visual execution across multiple mediums.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-bg-secondary border border-white/5 hover:border-accent/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{skill.name}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                High-quality visual communication tailored to your brand's unique voice and goals.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
