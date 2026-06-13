import React from 'react';
import { mockCoreDataObjects } from '../lib/mock-data';
import { FileJson, ChevronRight } from 'lucide-react';

export const CoreObjectsGrid: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative" id="data-objects">
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            CORE DATA SCHEMA
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight animate-pulse">
            Core Data Objects
          </h2>
          <p className="text-gray-400 text-sm">
            AI 自动处理、归纳、回溯、追引用的核心关系实体对象架构图。全面实现数字化、可追溯底层字段体系。
          </p>
        </div>

        {/* Card list of Core Data Objects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {mockCoreDataObjects.map((obj, idx) => (
            <div
              key={idx}
              className="group p-4 bg-zinc-900/35 border border-zinc-800/80 rounded-lg hover:border-emerald-500/25 transition-all flex items-start gap-4 text-left"
            >
              {/* Left small tag representing JSON file */}
              <div className="w-8 h-8 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-center shrink-0 text-emerald-400 group-hover:bg-emerald-950/40 group-hover:border-emerald-500/20 group-hover:text-emerald-300">
                <FileJson className="w-4.5 h-4.5" />
              </div>

              <div className="space-y-1 overflow-hidden">
                <div className="text-[10.5px] font-mono font-bold text-white tracking-wide truncate group-hover:text-emerald-300">
                  {obj.name}
                </div>
                <p className="text-[10px] text-zinc-400 font-medium line-clamp-2">
                  {obj.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
