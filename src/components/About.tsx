import { motion } from 'motion/react';
import { Calendar, Award, GraduationCap, Briefcase, MapPin } from 'lucide-react';
import { Experience } from '../types';

interface AboutProps {
  experiences: Experience[];
}

export default function About({ experiences }: AboutProps) {
  // Split experiences neatly by type
  const professionalJobs = experiences.filter(e => e.type === 'job' || e.type === 'internship');
  const academicStudies = experiences.filter(e => e.type === 'education');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950">
      
      {/* Structural header */}
      <div className="mb-12">
        <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">COGNITIVE SUMMARY</span>
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Personal Chronicle & Operations</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Narrative & stats overview column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl rounded-full" />
            <p className="text-sm text-gray-300 leading-relaxed font-sans">
              I am <strong className="text-white font-medium">Alex Mercer</strong>, a solutions architect and principal engineer with over half a decade designing scalable cloud systems and responsive modern client web ecosystems.
            </p>
            <p className="text-sm text-gray-400 leading-relaxed font-sans mt-4">
              I specialize in combining raw algorithmic intelligence (such as server-managed Gemini models) with precise layout styling, smooth vector visualizers, and strict cybersecurity posture control.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-950/40 border border-gray-900 p-4 rounded-xl text-center">
              <span className="text-3xl font-display font-bold text-white tracking-tight">5+</span>
              <p className="text-[10px] text-gray-500 font-mono uppercase mt-1">Years Production Engineering</p>
            </div>
            <div className="bg-gray-950/40 border border-gray-900 p-4 rounded-xl text-center">
              <span className="text-3xl font-display font-bold text-white tracking-tight">40+</span>
              <p className="text-[10px] text-gray-500 font-mono uppercase mt-1">Completed Cloud Ingresses</p>
            </div>
          </div>
        </div>

        {/* Dynamic timeline chronology column */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* PROFESSIONAL TIMELINE */}
          <div>
            <h3 className="text-xs uppercase font-mono tracking-wider text-gray-500 font-bold mb-4 flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" /> Professional Trajectory
            </h3>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4 border-l border-gray-900 pl-4 ml-2"
            >
              {professionalJobs.map((job) => (
                <motion.div 
                  key={job.id} 
                  variants={itemVariants}
                  className="bg-gray-950/20 border border-transparent hover:border-gray-900 p-4 rounded-xl transition-all relative"
                >
                  {/* Pin point */}
                  <div className="absolute top-5 -left-[21px] w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h4 className="text-sm font-display font-bold text-white">{job.role}</h4>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {job.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono mb-2">
                    <span>{job.company}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5"><MapPin className="w-2.5 h-2.5" /> {job.location}</span>
                  </div>

                  <ul className="list-disc list-inside space-y-1 text-xs text-gray-400 leading-relaxed font-sans">
                    {job.description.map((bullet, idx) => (
                      <li key={idx} className="marker:text-emerald-500">{bullet}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* ACADEMIC TIMELINE */}
          {academicStudies.length > 0 && (
            <div>
              <h3 className="text-xs uppercase font-mono tracking-wider text-gray-500 font-bold mb-4 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-400" /> Academic Credentials
              </h3>
              
              <div className="space-y-4 border-l border-gray-900 pl-4 ml-2">
                {academicStudies.map((study) => (
                  <div 
                    key={study.id} 
                    className="bg-gray-950/20 p-4 rounded-xl relative border border-transparent"
                  >
                    <div className="absolute top-5 -left-[21px] w-2.5 h-2.5 rounded-full bg-blue-500 border-2 border-slate-900" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h4 className="text-sm font-display font-bold text-white">{study.role}</h4>
                      <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {study.duration}
                      </span>
                    </div>

                    <div className="text-[10px] text-gray-500 font-mono">
                      {study.company} | {study.location}
                    </div>

                    <p className="text-xs text-gray-400 mt-2 font-sans">{study.description.join(' ')}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
