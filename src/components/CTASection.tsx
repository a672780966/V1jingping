import React from 'react';
import { motion } from 'motion/react';
import { Send, FileText, Sparkles, ChevronRight } from 'lucide-react';

interface CTASectionProps {
  onStartPilot: () => void;
  onViewPrdDraft: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onStartPilot, onViewPrdDraft }) => {
  return (
    <section className="py-24 relative overflow-hidden bg-zinc-950 border-t border-zinc-900/60" id="cta">
      {/* Background neon blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-emerald-500/10 blur-[150px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.03),transparent_60%)] -z-10" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-[10px] font-mono tracking-widest text-emerald-300 font-bold uppercase"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>BUILD A NEW PRODUCT GROWTH ENGINE</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            把分散的信息，<br />
            变成
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(16,185,129,0.4)]">
              可追溯的新品增长链路
            </span>
            。
          </h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            打通竞品、销售、客服与供应链，让研发立项决策具备百分百事实证据链，从起点规避开模研发盲目性。
          </p>
        </motion.div>

        {/* Action button row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={onStartPilot}
            id="cta-start-pilot-btn"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all cursor-pointer"
          >
            <Send className="w-4 h-4 fill-slate-955 rotate-45" />
            <span>启动 V1 系统试点</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={onViewPrdDraft}
            id="cta-view-prd-btn"
            className="w-full sm:w-auto px-8 py-3.5 rounded-lg border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-emerald-500/30 text-gray-300 hover:text-white font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <FileText className="w-4 h-4 text-emerald-400" />
            <span>查看 PRD 协议文本大纲</span>
          </button>
        </motion.div>

        <p className="text-[10px] font-mono text-zinc-600">
          * V1 交付物包含 10 阶段完整的数字事实流、Ethical AI 对齐守则及双卡开模链路。
        </p>
      </div>
    </section>
  );
};
