import { Code2, CloudLightning, Sparkles, Cpu, HelpCircle } from 'lucide-react';
import { Service } from '../types';

interface ServicesProps {
  services: Service[];
}

const iconMap: { [key: string]: any } = {
  Code2,
  CloudLightning,
  Sparkles
};

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-20 max-w-6xl mx-auto px-4 border-t border-gray-950">
      
      {/* Structural header */}
      <div className="mb-12">
        <span className="text-[10px] text-emerald-400 font-mono tracking-widest font-bold uppercase block mb-1">CAPABILITIES DEPLOYED</span>
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">On-Demand Engineering Services</h2>
        <p className="text-xs text-gray-500 font-mono mt-1">TAILORED CORPORATE SOLUTIONS & INDEPENDENT CONTRACT OPERATIONS</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {services.map((srv) => {
          const IconComp = iconMap[srv.iconName] || Cpu;
          return (
            <div key={srv.id} className="glass-card p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-emerald-500/20 transition-all">
              
              {/* Soft visual halo blurs on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity rounded-full pointer-events-none" />

              <div>
                {/* Header ring */}
                <div className="w-10 h-10 rounded-xl bg-emerald-500/5 border border-emerald-500/10 flex items-center justify-center mb-5 text-emerald-400 transition-transform duration-300 group-hover:scale-110">
                  <IconComp className="w-5 h-5" />
                </div>

                <h3 className="text-sm font-display font-bold text-white tracking-tight mb-2.5">{srv.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans mb-6">{srv.description}</p>
              </div>

              {/* Sub features bullet checklist */}
              <div className="border-t border-gray-900/60 pt-4 mt-2">
                <span className="text-[9px] uppercase font-mono text-gray-500 block mb-2 font-bold tracking-wider">Service parameters:</span>
                <ul className="space-y-1.5">
                  {srv.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[10px] text-gray-300 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-[pulse_2s_infinite]" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
}
