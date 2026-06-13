import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle, AlertOctagon, ShieldCheck, HelpCircle } from 'lucide-react';

export const GovernanceSection: React.FC = () => {
  const canDo = [
    '智能提出与发掘潜在新品开发机会点',
    '跨部门异构分布式非结构化信号交叉梳理',
    '一键智能自编排输出首版 PRD 大纲概要方案',
    '无感录入、整理各环节多渠道会议决议案',
    '基于物理任务标记与往来单据回溯历史真实状态',
    '自动汇总各节点多维可行性风险与底层证据链'
  ];

  const cannotDo = [
    '坚决不自作主张直接越权启动自动立项',
    '绝对不搜集、分析或归纳各研发职员工作饱满度与表现',
    '绝不参与或建议个人绩效结果判断及高层管理评测',
    '不提供或主张任何人事调整、组织优化调配动作',
    '不推导个人绩效调岗建议或责任拆解诊断',
    '拒绝提出任何形式裁撤整合及组织变动提案',
    '不将纯粹事实卡点自动转化为判定责任归属的证据',
    '绝不提供暗示、辅助性裁决管理压力施压手段'
  ];

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative" id="governance">
      {/* Decorative background visual neon glows resembling security grids */}
      <div className="absolute bottom-5 right-10 -z-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]" />
      <div className="absolute top-5 left-10 -z-10 w-96 h-96 rounded-full bg-teal-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-950/40 border border-emerald-500/20 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-mono tracking-wider text-emerald-300 font-semibold uppercase">
              AI ETHICAL BOUNDARY & SYSTEM GOVERNANCE
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            AI 只处理信息流，不介入权力流。
          </h2>
          <p className="text-gray-400 text-sm">
            本系统由运营高层主导研发推进效率。严格厘定系统智能红线保护开发人员，只进行高效率的客观业务沉淀，绝不沦为变相量化监控的考核工具。
          </p>
        </div>

        {/* Binary Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Col 1: AI CAN DO (Green visual styling) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 md:p-8 rounded-xl border border-emerald-500/10 bg-gradient-to-b from-zinc-900/40 via-zinc-950/85 to-zinc-950 text-left space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-zinc-900">
              <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-400/20 flex items-center justify-center text-emerald-400">
                <CheckCircle className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">SYSTEM POWER</span>
                <h3 className="text-base font-extrabold text-emerald-300">AI 智能可赋能范围 (AI Can)</h3>
              </div>
            </div>

            <ul className="space-y-4">
              {canDo.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-xs md:text-sm text-zinc-300">
                  <span className="text-emerald-400 font-mono text-xs select-none mt-0.5 shrink-0">[✔]</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Col 2: AI CANNOT DO (Red visual styling) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 md:p-8 rounded-xl border border-red-500/10 bg-gradient-to-b from-zinc-900/40 via-zinc-950/85 to-zinc-950 text-left space-y-6"
          >
            <div className="flex items-center gap-3 pb-4 border-b border-zinc-900">
              <div className="w-10 h-10 rounded-lg bg-red-950/40 border border-red-500/20 flex items-center justify-center text-red-400">
                <AlertOctagon className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase">BOUNDRIES SHIELD</span>
                <h3 className="text-base font-extrabold text-red-300">AI 坚决不介入红线 (AI Cannot)</h3>
              </div>
            </div>

            <ul className="space-y-4">
              {cannotDo.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-xs md:text-sm text-zinc-400">
                  <span className="text-red-400/80 font-mono text-xs select-none mt-0.5 shrink-0">[✘]</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Highlights: Human confirmed gate */}
        <div className="mt-12 p-6 rounded-xl border border-zinc-800 bg-zinc-900/30 max-w-3xl mx-auto text-center space-y-3">
          <div className="text-xs font-mono text-emerald-400 uppercase font-bold animate-pulse">
            ★ CORE PRD PROTOCOL ★
          </div>
          <p className="text-xs md:text-sm text-zinc-300 leading-relaxed font-sans max-w-xl mx-auto">
            “所有新品研发机会，在正式确立、排入生产发布路线并且进入 PRD
            派发之前，<span className="text-emerald-400 font-bold">必须百分之百经过人工审核确认（HUMAN-CONFIRMED GOVERNANCE）</span>
            。AI 不提供一键式盲盒项目投产功能。”
          </p>
        </div>
      </div>
    </section>
  );
};
