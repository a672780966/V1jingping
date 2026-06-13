import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, ClipboardList, Shield } from 'lucide-react';

export const FeatureCards: React.FC = () => {
  const cards = [
    {
      icon: Target,
      title: '竞品情报自动化',
      desc: '自动全时采集海量电商、社媒、独立站的榜单、价格、买家评论、评分、竞品新品动态，并经 AI 降噪提炼成结构清晰的精美竞品早/日报。',
      labels: ['OpenClaw', 'n8n', 'DingTalk'],
      borderColor: 'border-emerald-500/20',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-950/40 text-emerald-300'
    },
    {
      icon: Lightbulb,
      title: '新品机会池',
      desc: '将离散的行业竞品变化、销售大客询盘、一线客服多渠道热点、售后核心退换工单及供应链先锋物料信号，智能融合沉淀为科学可估新品方向。',
      labels: ['Evidence Chain', 'Human Confirmed'],
      borderColor: 'border-teal-500/20',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(20,184,166,0.15)]',
      iconColor: 'text-teal-400',
      iconBg: 'bg-teal-950/40 text-teal-300'
    },
    {
      icon: ClipboardList,
      title: '项目事实回溯',
      desc: '非侵入式自动同步跨部门会议纪要、Jira任务、往来邮件、供应商承揽及安规原件底稿，无需人工周报，白盒问答项目最新进度与严重瓶颈。',
      labels: ['Fact Only', 'No Performance Review'],
      borderColor: 'border-cyan-500/20',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]',
      iconColor: 'text-cyan-400',
      iconBg: 'bg-cyan-950/40 text-cyan-300'
    },
    {
      icon: Shield,
      title: 'AI 治理边界',
      desc: '严格厘清系统管理边界。AI 只允许充当信息处理流与跨层级知识引擎；坚决不充当立项裁判，不参与人员表现评价，绝不主动制造管理恐慌。',
      labels: ['Governance', 'Permission', 'Audit'],
      borderColor: 'border-emerald-500/20',
      glowColor: 'group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
      iconColor: 'text-emerald-400',
      iconBg: 'bg-emerald-950/40 text-emerald-300'
    }
  ];

  return (
    <section className="py-20 bg-zinc-950 relative" id="features">
      {/* Decorative background grid and blurs */}
      <div className="absolute top-10 right-10 -z-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[100px]" />
      <div className="absolute bottom-10 left-10 -z-10 w-96 h-96 rounded-full bg-cyan-400/5 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            CORE CAPABILITIES
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Supercharge Product Growth Workflows
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            打通部门壁垒，借助 AI 算法护栏让分散于各系统的微弱信号实现实时汇聚与自组织。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group min-h-[340px] relative rounded-xl border ${card.borderColor} bg-gradient-to-b from-zinc-900/60 to-zinc-950 p-6 flex flex-col justify-between transition-all duration-300 ${card.glowColor} hover:border-emerald-500/40`}
              >
                {/* Visual Glow Layer inside Card */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent group-hover:via-emerald-400/40 transition-all duration-300" />
                
                <div className="space-y-4">
                  {/* Icon Block */}
                  <div className={`w-11 h-11 rounded-lg ${card.iconBg} flex items-center justify-center border border-emerald-500/10`}>
                    <Icon className={`w-5.5 h-5.5 ${card.iconColor}`} />
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Labels at bottom */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-900/80">
                  {card.labels.map((lbl, lIdx) => (
                    <span
                      key={lIdx}
                      className="px-2 py-0.5 rounded-md bg-zinc-900/90 border border-zinc-800 text-[9px] font-mono font-medium text-emerald-400"
                    >
                      {lbl}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
