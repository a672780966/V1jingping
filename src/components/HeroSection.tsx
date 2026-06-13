import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Cpu, ArrowRight, Zap, Target, MessageSquare, Layers, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onEnterWorkspace: () => void;
  onViewWorkflows: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onEnterWorkspace, onViewWorkflows }) => {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:py-32" id="hero">
      {/* Dynamic Background Noise and Radial Neon Gradients */}
      <div className="absolute top-0 left-1/4 -z-10 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[120px]" />
      <div className="absolute bottom-10 right-1/4 -z-10 w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[150px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[90vw] h-[70vh] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.03),transparent_70%)]" />

      {/* Decorative cyber grid overlay */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Copywriting */}
        <div className="lg:col-span-7 text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-950/40 border border-emerald-500/30 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-wider text-emerald-300 uppercase font-mono">
              AI Product Growth Workspace
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6.5xl font-extrabold tracking-tight text-white leading-tight"
          >
            让新品机会，
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(16,185,129,0.3)]">
              从市场信号中
            </span>
            自动浮现。
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed"
          >
            打通竞品情报、销售反馈、客服售后与供应链信息，用 AI 将高维度、分布式噪音转化为
            <span className="text-emerald-300 font-medium"> 可追溯、可确认、可推进 </span>
            的高纯度新品机会池。极低摩擦开启研发链条。
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onEnterWorkspace}
              id="hero-go-workspace-btn"
              className="relative group overflow-hidden px-8 py-3.5 rounded-lg bg-emerald-500 text-slate-950 font-semibold flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)] cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-slate-950" />
              <span>进入新品机会池</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onViewWorkflows}
              id="hero-view-timeline-btn"
              className="px-8 py-3.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-emerald-500/40 text-gray-300 hover:text-white font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>查看项目链路</span>
            </button>
          </motion.div>

          <div className="flex items-center gap-6 pt-6 border-t border-zinc-900 text-xs font-mono text-zinc-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>零绩效捆绑 纯实存回溯</span>
            </div>
            <span>|</span>
            <div>
              <span>运行规格: AI Agent 3.5 Tier v1</span>
            </div>
          </div>
        </div>

        {/* Right Side: EQTYLab Style Floating Data Core Visual */}
        <div className="lg:col-span-5 flex justify-center relative min-h-[420px]">
          {/* Neon Circle Rotator Glows */}
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-[320px] h-[320px] rounded-full border border-emerald-500/10 animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-teal-500/20 animate-[spin_25s_linear_infinite_reverse]" />
          </div>

          <div className="relative w-full max-w-[400px] flex items-center justify-center">
            {/* Center: Glowing AI Integrity Processor Module */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10 w-28 h-28 bg-zinc-950 border-2 border-emerald-400/80 rounded-2xl flex flex-col items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-2xl" />
              <Cpu className="w-10 h-10 text-emerald-300 animate-[pulse_2s_infinite]" />
              <div className="text-[10px] font-mono font-bold tracking-widest text-emerald-300 uppercase mt-2">
                AGI CORE
              </div>
              <div className="text-[8px] font-mono text-emerald-400/70 mt-0.5">
                VERIFIED
              </div>

              {/* Pulsing beacon dots */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
            </motion.div>

            {/* Left-Top Node: Competitive Intel */}
            <motion.div
              initial={{ x: -130, y: -90 }}
              className="absolute group bg-zinc-950/90 border border-emerald-500/30 p-3 rounded-lg text-left shadow-[0_0_15px_rgba(16,185,129,0.1)] w-[120px]"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[10px] font-mono font-bold text-white">INTELLIGENCE</span>
              </div>
              <p className="text-[9px] text-zinc-400 leading-tight font-sans">竞品情报监控</p>
              <div className="absolute bottom-0 right-0 h-1.5 w-1.5 bg-emerald-400 rounded-full" />
            </motion.div>

            {/* Right-Top Node: Sales Feedback */}
            <motion.div
              initial={{ x: 130, y: -90 }}
              className="absolute bg-zinc-950/90 border border-teal-500/30 p-3 rounded-lg text-left shadow-[0_0_15px_rgba(20,184,166,0.1)] w-[120px]"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Zap className="w-3.5 h-3.5 text-teal-400" />
                <span className="text-[10px] font-mono font-bold text-white">SALES FEEDBACK</span>
              </div>
              <p className="text-[9px] text-zinc-400 leading-tight font-sans">销售高低频反馈</p>
              <div className="absolute bottom-0 left-0 h-1.5 w-1.5 bg-teal-400 rounded-full" />
            </motion.div>

            {/* Left-Bottom Node: CS & Returns */}
            <motion.div
              initial={{ x: -130, y: 90 }}
              className="absolute bg-zinc-950/90 border border-cyan-500/30 p-3 rounded-lg text-left shadow-[0_0_15px_rgba(6,182,212,0.1)] w-[120px]"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-mono font-bold text-white">CS & COMPLAINT</span>
              </div>
              <p className="text-[9px] text-zinc-400 leading-tight font-sans">客服售后痛点</p>
              <div className="absolute top-0 right-0 h-1.5 w-1.5 bg-cyan-400 rounded-full" />
            </motion.div>

            {/* Right-Bottom Node: Supply Chain */}
            <motion.div
              initial={{ x: 130, y: 90 }}
              className="absolute bg-zinc-950/90 border border-emerald-500/30 p-3 rounded-lg text-left shadow-[0_0_15px_rgba(16,185,129,0.1)] w-[120px]"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Layers className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-[10px] font-mono font-bold text-white">SUPPLY CHAIN</span>
              </div>
              <p className="text-[9px] text-zinc-400 leading-tight font-sans">供应商物料开模</p>
              <div className="absolute top-0 left-0 h-1.5 w-1.5 bg-emerald-500 rounded-full" />
            </motion.div>

            {/* Animated SVG Connections / Glowing Datastreams leading back to Intel Core */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.2" />
                </linearGradient>
                <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Connecting Paths (Left-top to Center) */}
              <line x1="100" y1="130" x2="160" y2="175" stroke="url(#gradient1)" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* Right-top to Center */}
              <line x1="300" y1="130" x2="240" y2="175" stroke="url(#gradient2)" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* Left-bottom to Center */}
              <line x1="100" y1="270" x2="160" y2="225" stroke="url(#gradient2)" strokeWidth="1.5" strokeDasharray="4 2" />
              {/* Right-bottom to Center */}
              <line x1="300" y1="270" x2="240" y2="225" stroke="url(#gradient1)" strokeWidth="1.5" strokeDasharray="4 2" />

              {/* Glowing animated circles representing traveling packets */}
              <circle r="3" fill="#10b981">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 100 130 L 160 175" />
              </circle>
              <circle r="3" fill="#14b8a6">
                <animateMotion dur="2s" repeatCount="indefinite" path="M 300 130 L 240 175" />
              </circle>
              <circle r="3" fill="#06b6d4">
                <animateMotion dur="3s" repeatCount="indefinite" path="M 100 270 L 160 225" />
              </circle>
              <circle r="3" fill="#10b981">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 300 270 L 240 225" />
              </circle>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
