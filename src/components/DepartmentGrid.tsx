import React from 'react';
import { mockDepartments } from '../lib/mock-data';
import { motion } from 'motion/react';
import { 
  Target, TrendingUp, MessageSquare, LifeBuoy, 
  Layers, Cpu, ShieldCheck, HelpCircle 
} from 'lucide-react';

export const DepartmentGrid: React.FC = () => {
  // Mapping string to Lucide React component
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target': return Target;
      case 'TrendingUp': return TrendingUp;
      case 'MessageSquare': return MessageSquare;
      case 'LifeBuoy': return LifeBuoy;
      case 'Layers': return Layers;
      case 'Cpu': return Cpu;
      case 'ShieldCheck': return ShieldCheck;
      default: return HelpCircle;
    }
  };

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative overflow-hidden" id="departments">
      {/* Background gradients */}
      <div className="absolute top-10 right-10 -z-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            ORGANIZATION SYNERGY
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            让多部门信号，汇流至同一个增长链路
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            跨越物理实体边界。各司其责的日常散碎单据与非标询盘，全天候由系统总线进行无感拼图，输出可量化的高阶判断。
          </p>
        </div>

        {/* Bento/Grid of 8 department modular small cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mockDepartments.map((dept, idx) => {
            const IconComponent = getIcon(dept.icon);
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative p-5 bg-gradient-to-b from-zinc-900/60 to-zinc-950 border border-zinc-800 rounded-lg hover:border-emerald-500/30 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)] transition-all text-left"
              >
                {/* Visual subtle glowing spot inside card */}
                <div className="absolute top-0 left-0 w-2 h-2 rounded-br bg-emerald-500 opacity-60 group-hover:scale-150 transition-all" />

                <div className="space-y-3">
                  {/* Icon Block */}
                  <div className="w-9 h-9 rounded-md bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-950/40 group-hover:border-emerald-500/20 group-hover:text-emerald-300 transition-all">
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>

                  {/* Title and descriptions */}
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-all">
                    {dept.name}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-sans">
                    {dept.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
