import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Project } from '../types';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../constants';

interface ProjectGridProps {
  onProjectClick: (project: Project) => void;
}

const FILTERS = ['All', 'Motion', 'Events', 'Video', 'Print'];

export default function ProjectGrid({ onProjectClick }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = PROJECTS.filter(project => {
    if (activeFilter === 'All') return true;
    return project.category.toLowerCase().includes(activeFilter.toLowerCase());
  });

  return (
    <section id="work" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">
              Portfolio
            </span>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              SELECTED <br />
              WORKS<span className="text-accent">.</span>
            </h2>
          </motion.div>
          
          <div className="flex flex-wrap gap-4">
            {FILTERS.map((filter) => (
              <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium border transition-all ${
                  activeFilter === filter 
                    ? 'bg-white text-bg-primary border-white' 
                    : 'bg-transparent text-text-secondary border-white/10 hover:border-white/30'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 gap-10 md:gap-16"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div 
                key={project.id} 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className={index % 2 === 1 ? 'md:mt-24' : ''}
              >
                <ProjectCard 
                  project={project} 
                  onClick={onProjectClick} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <p className="text-text-secondary mb-8">Want to see more?</p>
          <Link 
            to="/archive" 
            className="text-2xl font-display font-bold hover:text-accent transition-colors border-b-2 border-accent pb-2 inline-block"
          >
            VIEW ALL ARCHIVE
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
