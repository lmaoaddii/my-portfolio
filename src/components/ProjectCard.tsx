import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onClick: (project: Project) => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  return (
    <motion.div
      layoutId={`project-${project.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
      onClick={() => onClick(project)}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-secondary">
        <motion.img
          src={project.thumbnail}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 via-bg-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
          <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <span className="text-accent font-mono text-xs tracking-widest uppercase mb-2 block">
              {project.category}
            </span>
            <div className="flex justify-between items-end">
              <h3 className="text-3xl font-display font-bold leading-tight">
                {project.title}
              </h3>
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-white">
                <ArrowUpRight size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile/Static Info */}
      <div className="mt-6 flex justify-between items-start md:group-hover:opacity-0 transition-opacity duration-300">
        <div>
          <h3 className="text-xl font-bold tracking-tight">{project.title}</h3>
          <p className="text-text-secondary text-sm mt-1">{project.category}</p>
        </div>
        <span className="font-mono text-xs text-text-secondary">{project.year}</span>
      </div>
    </motion.div>
  );
}
