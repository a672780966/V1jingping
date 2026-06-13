import React from 'react';
import { mockExpectedGains } from '../lib/mock-data';
import { motion } from 'motion/react';
import { CalendarRange, Sparkles, TrendingUp, Zap } from 'lucide-react';

export const MetricsSection: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950/90 relative overflow-hidden" id="metrics">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            EXPECTED EFFICIENCY GAINS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            预估效率大幅盘点统计
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            基于真实低代码中控、大模型智能聚类模拟测算。相较于传统运营部门手工摘编和点对点拉通，各核心协作环节效能提升可感可知。
          </p>
        </div>

        {/* Big Layout: Metrics Bento/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockExpectedGains.map((item, idx) => {
            // Calculate SVG Circle values
            const radius = 32;
            const circumference = 2 * Math.PI * radius;
            const progress = item.rate || 50; // default 50%
            const strokeDashoffset = circumference - (progress / 100) * circumference;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group p-6 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900/60 hover:border-emerald-500/20 transition-all text-left flex items-start gap-5 relative justify-between overflow-hidden"
              >
                {/* Micro highlight line inside */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-emerald-500/5 to-transparent rounded-bl-full pointer-events-none" />

                <div className="space-y-2 flex-grow">
                  <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                    TARGET // 0{idx + 1}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11.5px] leading-relaxed text-zinc-400">
                    {item.detail}
                  </p>

                  {/* Micro Neon Sparkline Simulation */}
                  <div className="pt-3 h-5 flex items-end gap-1 w-28">
                    <span className="w-1.5 h-[30%] bg-zinc-800 rounded-sm" />
                    <span className="w-1.5 h-[40%] bg-zinc-800 rounded-sm" />
                    <span className="w-1.5 h-[50%] bg-zinc-800 rounded-sm" />
                    <span className="w-1.5 h-[35%] bg-zinc-800 rounded-sm" />
                    <span className="w-1.5 h-[80%] bg-emerald-500/40 rounded-sm animate-pulse" />
                    <span className="w-1.5 h-[95%] bg-emerald-400 rounded-sm shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  </div>
                </div>

                {/* Circular Gauge area */}
                <div className="flex flex-col items-center justify-center shrink-0 space-y-1.5">
                  <div className="relative w-18 h-18">
                    {/* SVG Progress Circle */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        className="stroke-zinc-800 fill-none"
                        strokeWidth="5"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r={radius}
                        className="stroke-emerald-400 fill-none"
                        strokeWidth="5"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{
                          filter: 'drop-shadow(0 0 4px rgba(16,185,129,0.3))'
                        }}
                      />
                    </svg>

                    {/* Numeric Center */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Zap className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-xs font-extrabold text-emerald-300 bg-emerald-950/40 border border-emerald-500/15 p-1 rounded font-mono block whitespace-nowrap">
                      {item.gain}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
