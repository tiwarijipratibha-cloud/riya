import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, Code, Filter, BookOpen, Layers } from 'lucide-react';
import { Project } from '../types';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Extract unique categories dynamically + add "All"
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950">
      
      {/* Structural header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">SELECTED WORKS</span>
          <h2 className="text-3xl font-display font-bold text-white tracking-tight">Vanguard Engineering Deployments</h2>
          <p className="text-xs text-gray-500 font-mono mt-1">PRODUCTION REPOSITORIES INDEXED LIVE</p>
        </div>

        {/* Dynamic categories selector rails */}
        <div className="flex flex-wrap gap-1.5 self-start">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-medium transition-all flex items-center gap-1 clickable border ${
                activeFilter === cat
                  ? 'bg-emerald-500 border-emerald-500 text-gray-950 shadow-md shadow-emerald-500/10 font-bold'
                  : 'text-gray-400 bg-gray-950/40 hover:text-white border-gray-900 hover:border-gray-800'
              }`}
            >
              {cat === 'All' ? <Layers className="w-3 h-3" /> : <Filter className="w-3 h-3" />}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-900 rounded-2xl text-xs text-gray-500 font-mono bg-gray-950/25">
          No project nodes recorded under category: "{activeFilter}"
        </div>
      ) : (
        /* Projects card deck layout */
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                key={proj.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group"
              >
                {/* Image overlay splash */}
                <div className="relative aspect-video overflow-hidden bg-gray-900 border-b border-gray-900/60">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Category badging */}
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[8px] font-mono tracking-wider bg-gray-950/80 backdrop-blur text-emerald-400 border border-emerald-500/10 font-bold uppercase">
                    {proj.category}
                  </span>
                </div>

                {/* Content body info */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-display font-bold text-white tracking-tight">{proj.title}</h3>
                    
                    <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                      {proj.description}
                    </p>
                    
                    {/* Tags metrics */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {proj.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-mono text-gray-500 bg-gray-950 px-2 py-0.5 rounded border border-gray-900">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="flex items-center justify-between border-t border-gray-900/40 mt-5 pt-4">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 font-bold uppercase flex items-center gap-1.5 clickable"
                    >
                      <Code className="w-3.5 h-3.5" /> inspect_meta()
                    </button>

                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg border border-gray-900 text-gray-400 hover:text-white hover:bg-gray-950 transition-all clickable"
                          title="Review repository code"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg border border-gray-900 text-gray-400 hover:text-emerald-400 hover:bg-gray-950 transition-all clickable"
                          title="Launch sandbox test"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* OVERLAY DETAILS MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm"
            />

            {/* Content card wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-2xl p-6 rounded-2xl glass-panel border border-emerald-500/25 text-left m-2 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-[9px] uppercase font-mono text-emerald-400 font-bold">{selectedProject.category} // PROJECT METADATA</span>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-2 py-1 rounded bg-slate-900 hover:bg-slate-800 text-gray-400 hover:text-white text-[10px] font-mono uppercase transition-all clickable border border-transparent hover:border-gray-800"
                >
                  Close
                </button>
              </div>

              <img src={selectedProject.image} className="w-full aspect-video object-cover rounded-xl bg-gray-900 mb-6 border border-gray-900" />

              <h3 className="text-xl font-display font-bold text-white tracking-tight mb-2">{selectedProject.title}</h3>
              
              <p className="text-xs text-gray-400 font-mono mb-4">Compiled node: {selectedProject.id}</p>
              
              <div className="space-y-4">
                <p className="text-sm text-gray-300 leading-relaxed font-sans">{selectedProject.description}</p>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  This deployment is fully audited against corporate safety benchmarks, containerized within automated Kubernetes orchestration, and optimized with D3 caching arrays to prevent client layout shift bottlenecks.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] font-mono text-gray-400 bg-gray-950 border border-gray-900 px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-905 flex items-center gap-3">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-gray-950 text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1 clickable"
                    >
                      <ExternalLink className="w-3.5 h-3.5" /> Launch Sandbox
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 bg-gray-900 border border-gray-800 hover:border-emerald-500/20 text-white text-xs font-mono font-bold uppercase rounded-lg transition-all flex items-center gap-1.5 clickable"
                    >
                      <Github className="w-3.5 h-3.5" /> Inspect Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
