import { motion } from 'motion/react';
import { Laptop, Palette, Cpu, Play, Server, Network, Database, Lock, Boxes, Cloud, Workflow, Layers, GitBranch, Bot, Award } from 'lucide-react';
import { Skill } from '../types';

interface SkillsProps {
  skills: Skill[];
}

// Helper to map icon names string strictly to Lucide icons
const iconMap: { [key: string]: any } = {
  Laptop,
  Palette,
  Cpu,
  Play,
  Server,
  Network,
  Database,
  Lock,
  Boxes,
  Cloud,
  Workflow,
  Layers,
  GitBranch,
  Bot
};

export default function Skills({ skills }: SkillsProps) {
  const categories = [
    { key: 'frontend', title: 'Frontend Engineering', desc: 'Crafting responsive user surfaces and buttery smooth micro-interactions.' },
    { key: 'backend', title: 'Backend Node Architectures', desc: 'Building secure, highly performant APIs, state validation pipelines, and persistent cloud-stores.' },
    { key: 'devops', title: 'DevSecOps & Orchestration', desc: 'Hardening horizontal ingress, managing Docker clusters, and automating CI/CD pipelines.' },
    { key: 'tools', title: 'Design & Engineering Tools', desc: 'Translating Figma designs, designing version matrices, and incorporating Gemini AI models.' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } }
  };

  return (
    <section id="skills" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950">
      
      {/* Structural header */}
      <div className="mb-12 text-center md:text-left">
        <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">CORE MATRIX</span>
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">Technical Mastery & Stack Modules</h2>
        <p className="text-xs text-gray-500 font-mono mt-1">OPERATIONAL CONFIDENCES COMPILED LIVE FROM DATABASE INTERFACES</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat) => {
          const catSkills = skills.filter(s => s.category === cat.key);
          return (
            <div key={cat.key} className="glass-panel p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between">
              
              {/* Soft decorative spot blur */}
              <div className="absolute -top-12 -right-12 w-28 h-28 bg-emerald-500/5 blur-2xl rounded-full" />

              <div>
                <h3 className="text-base font-display font-semibold text-white tracking-tight flex items-center gap-2 mb-1.5">
                  <span className="w-1.5 h-4 bg-emerald-500 rounded-sm" />
                  {cat.title}
                </h3>
                <p className="text-xs text-gray-500 mb-6 font-mono leading-relaxed">{cat.desc}</p>
                
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-50px' }}
                  className="space-y-4"
                >
                  {catSkills.map((skill) => {
                    const IconComp = iconMap[skill.iconName] || Cpu;
                    return (
                      <motion.div 
                        key={skill.id} 
                        variants={itemVariants}
                        className="space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 text-gray-300">
                            <IconComp className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="font-semibold">{skill.name}</span>
                          </div>
                          <span className="text-gray-500 font-mono font-medium">{skill.level}%</span>
                        </div>
                        
                        {/* Progress slider channel */}
                        <div className="w-full h-1 bg-gray-900 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </div>

              {catSkills.length === 0 && (
                <div className="mt-4 text-[10px] text-gray-600 font-mono text-center border border-dashed border-gray-900 py-4 rounded-lg">
                  Stack empty. Provision via Admin deck.
                </div>
              )}

            </div>
          );
        })}
      </div>

    </section>
  );
}
