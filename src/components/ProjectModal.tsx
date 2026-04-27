import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { X, Calendar, User, Tag } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-bg-primary/95 backdrop-blur-xl"
      >
        <motion.div
          layoutId={`project-${project.id}`}
          className="relative w-full max-w-6xl max-h-full overflow-y-auto bg-bg-secondary rounded-[40px] no-scrollbar shadow-2xl border border-white/5"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="fixed top-8 right-8 md:top-12 md:right-12 z-[110] w-12 h-12 rounded-full bg-white/10 hover:bg-accent text-white flex items-center justify-center transition-all backdrop-blur-md"
          >
            <X size={24} />
          </button>

          {/* Hero Image */}
          <div className="w-full aspect-video md:aspect-[21/9] overflow-hidden">
            <img 
              src={project.thumbnail} 
              alt={project.title} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 md:p-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
              <div className="max-w-2xl">
                <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                  {project.title}
                </h2>
                <p className="text-xl text-text-secondary leading-relaxed">
                  {project.caseStudy.overview}
                </p>
              </div>

              <div className="flex flex-col gap-8 min-w-[200px]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-text-secondary uppercase tracking-widest">Year</p>
                    <p className="font-bold">{project.year}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-text-secondary uppercase tracking-widest">Client</p>
                    <p className="font-bold">{project.client || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-accent">
                    <Tag size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-text-secondary uppercase tracking-widest">Category</p>
                    <p className="font-bold">{project.category}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Sections */}
            <div className="grid md:grid-cols-2 gap-20 mb-20">
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  The Challenge
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {project.caseStudy.goal}
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  The Solution
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {project.caseStudy.process}
                </p>
              </div>
            </div>

            {/* Gallery */}
            <div className="flex flex-col gap-10 mb-20">
              {project.caseStudy.images.map((img, i) => (
                <div key={i} className="rounded-3xl overflow-hidden bg-bg-primary">
                  <img 
                    src={img} 
                    alt={`${project.title} detail ${i + 1}`} 
                    referrerPolicy="no-referrer"
                    className="w-full h-auto"
                  />
                </div>
              ))}
            </div>

            {/* Outcome */}
            <div className="bg-bg-primary p-12 md:p-20 rounded-[40px] border border-white/5 text-center">
              <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-6 block">
                The Result
              </span>
              <h3 className="text-3xl md:text-5xl font-bold mb-8 max-w-3xl mx-auto leading-tight">
                {project.caseStudy.outcome}
              </h3>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
                {project.link && (
                  <motion.a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 bg-accent text-white font-bold rounded-full hover:bg-accent/90 transition-all"
                  >
                    VIEW ON BEHANCE
                  </motion.a>
                )}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="px-10 py-5 bg-white text-bg-primary font-bold rounded-full hover:bg-gray-200 transition-all"
                >
                  BACK TO PROJECTS
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
