import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, TrendingUp, MessageSquare, Layers, 
  Cpu, Award, UserCheck, Code, Eye, BookOpen, ChevronRight, CheckCircle2 
} from 'lucide-react';

export const WorkflowTimeline: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(4); // Default to highlight AI processing

  const steps = [
    {
      id: 1,
      name: '外部市场信号',
      sub: '竞品、价格、评论、趋势',
      icon: Globe,
      desc: '系统通过 OpenClaw 全网高频爬取，采集竞品核心榜单、最新上市单品、定价曲线及买家情绪差评比例。',
      color: 'from-emerald-500 to-green-500',
      textColor: 'text-emerald-400',
      badge: 'EXTERNAL'
    },
    {
      id: 2,
      name: '内部市场信号',
      sub: '销售询盘、客户核心痛点',
      icon: TrendingUp,
      desc: '聚合海内外各销售大团队对接反馈。汇总客户非标图纸申请、大批采意愿、询价卡点与核心丢单因。',
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-400',
      badge: 'SALES'
    },
    {
      id: 3,
      name: '产品体验信号',
      sub: '客服、售后、退换货词云',
      icon: MessageSquare,
      desc: '无感监测在线客服与售后客诉单底层语义，归并因“难刷洗”、“易破损”或“漏水”等可作为机会的技术痛点。',
      color: 'from-teal-500 to-cyan-500',
      textColor: 'text-teal-400',
      badge: 'FEEDBACK'
    },
    {
      id: 4,
      name: '供应实现信号',
      sub: '厂商、工艺、成本、MOQ',
      icon: Layers,
      desc: '拉通工厂名录，提早排查上游工艺资质、打样出件周期、最新专利解禁、外挂安全模块配套等落地保障。',
      color: 'from-cyan-500 to-emerald-500',
      textColor: 'text-cyan-400',
      badge: 'SUPPLY'
    },
    {
      id: 5,
      name: 'AI 结构化处理',
      sub: 'AI 弱关联多源信号交叉计算',
      icon: Cpu,
      desc: 'Dify 与大模型负责将上述异构信号统一打散重聚，判断机会逻辑合理性，一键合成新品提案证据链。',
      isHighlight: true,
      color: 'from-emerald-400 via-teal-400 to-cyan-400',
      textColor: 'text-emerald-400',
      badge: 'CORE ENGINE'
    },
    {
      id: 6,
      name: '新品机会池',
      sub: '高价值线索、证据链汇总',
      icon: Award,
      desc: '生成一份完整的包括预估价值、供应链开模可行性、关键客诉证据、竞品卡位的智能化评估看板。',
      isHighlight: true,
      color: 'from-teal-400 via-cyan-400 to-emerald-400',
      textColor: 'text-teal-400',
      badge: 'LINE TARGET'
    },
    {
      id: 7,
      name: '人工确认',
      sub: '研发及新品运营主管核对',
      icon: UserCheck,
      desc: '完全秉承AI治理底线。AI不自作主张开立项目，需专业主管对真实信号与毛利核定手动批准放行。',
      color: 'from-amber-500 to-orange-400',
      textColor: 'text-amber-400',
      badge: 'HUMAN-IN-THE-LOOP'
    },
    {
      id: 8,
      name: '产品路线准备',
      sub: 'PRD自动编排/设计打样派发',
      icon: Code,
      desc: '一键将审核过的新品机会推送至下游。建立初步 PRD 草稿大纲，并将打样、外观草图任务发至 Figma 等终端。',
      color: 'from-indigo-500 to-blue-500',
      textColor: 'text-indigo-400',
      badge: 'ACTION'
    },
    {
      id: 9,
      name: '项目事实回溯',
      sub: '白盒记录、排除团队偏见',
      icon: Eye,
      desc: '全程记录研发环节中所有采购单时间轴、莱茵实验室检测排期以及样品批号，只答事实，不用作绩效衡量。',
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-400',
      badge: 'FACT RETRIEVAL'
    },
    {
      id: 10,
      name: '复盘知识库',
      sub: '沉淀沉睡文档，AI二次唤醒',
      icon: BookOpen,
      desc: '无论是成功推向大货还是被迫下线搁置，过程中的调试记录、材料缺陷重新锁归至长期深度复盘库，供后续模型二次温故。',
      color: 'from-emerald-500 to-cyan-500',
      textColor: 'text-emerald-400',
      badge: 'KNOWLEDGE'
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden" id="timeline">
      <div className="absolute top-1/2 left-0 -z-10 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      <div className="absolute top-1/4 left-1/4 -z-10 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            PIPELINE GRAPH
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            从市场信号到新品路线的闭环治理
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            跨越信息壁垒的核心机制。外部、内部与工艺实现信号统一流入，中层 AI 重塑整理，人工一键验证确认，到路线追溯，实现全路径不间断追踪。
          </p>
        </div>

        {/* Desktop Pipeline Horizontal Flow (Scrollable with gorgeous styling) */}
        <div className="relative pb-8 overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
          <div className="flex gap-6 min-w-[1240px] px-4 py-6">
            {steps.filter(step => step.id !== 9).map((step, idx, arr) => {
              const StepIcon = step.icon;
              const isSelected = activeStep === step.id;
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center">
                  {/* The Node Box */}
                  <div
                    onClick={() => setActiveStep(step.id)}
                    className={`relative cursor-pointer w-52 p-4 rounded-xl border text-center transition-all duration-300 ${
                      isSelected 
                        ? 'bg-zinc-900 border-emerald-400/80 shadow-[0_0_25px_rgba(16,185,129,0.25)] scale-105' 
                        : step.isHighlight 
                          ? 'bg-zinc-950 border-teal-500/40 shadow-[0_0_15px_rgba(20,184,166,0.1)]'
                          : 'bg-zinc-950/80 border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {/* Top indicator bar */}
                    <div className={`absolute top-0 left-0 right-0 h-[3px] rounded-t-xl bg-gradient-to-r ${step.color}`} />
                    
                    {/* Badge */}
                    <span className="text-[8px] font-mono tracking-wider px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 block mb-3.5 w-max mx-auto uppercase">
                      {step.badge}
                    </span>

                    {/* Step Icon */}
                    <div className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center mb-3 ${
                      isSelected 
                        ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        : step.isHighlight
                          ? 'bg-teal-950/50 text-teal-300'
                          : 'bg-zinc-900 text-zinc-400'
                    }`}>
                      <StepIcon className="w-5 h-5" />
                    </div>

                    {/* Title */}
                    <h3 className={`text-xs font-bold leading-normal ${isSelected ? 'text-emerald-300' : 'text-zinc-200'}`}>
                      {step.name}
                    </h3>
                    <p className="text-[10px] text-zinc-500 mt-1 truncate">
                      {step.sub}
                    </p>

                    {/* Connective arrows styled gracefully */}
                    {idx < arr.length - 1 && (
                      <div className="absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 flex items-center">
                        <ChevronRight className={`w-4 h-4 ${step.isHighlight ? 'text-teal-500/80 animate-pulse' : 'text-zinc-700'}`} />
                      </div>
                    )}
                  </div>

                  {/* Pulsing Dot lower connector */}
                  <div className="mt-4">
                    <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-emerald-400 ring-4 ring-emerald-950' : 'bg-zinc-800'}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 企业安全归档与底稿保存点 (The hidden Step 9) */}
        <div className="mt-4 max-w-4xl mx-auto p-5 bg-zinc-950/40 border border-dashed border-emerald-500/20 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <Eye className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono px-1.5 py-0.5 bg-emerald-950 text-emerald-400 rounded border border-emerald-500/10 uppercase tracking-widest font-extrabold">
                  SECURE DOCUMENT ARCHIVE
                </span>
                <h4 className="text-sm font-bold text-white">项目事实回溯 (第9阶段 · 企业文档保存点)</h4>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                此阶段已在此流程主线中隐去，作为纯底稿保存点。全程记录研发环节中所有采购单时间轴、莱茵实验室检测排期以及样品批号，只留客观物理事实。
              </p>
            </div>
          </div>
          <button 
            onClick={() => setActiveStep(9)} 
            className={`px-4 py-2 rounded text-xs font-bold transition-all shrink-0 cursor-pointer ${
              activeStep === 9 
                ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                : 'bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-800'
            }`}
          >
            {activeStep === 9 ? '已激活调阅' : '调阅底稿档案'}
          </button>
        </div>

        {/* Interactive Step Details Card (Changes dynamically depending on clicked step in flow) */}
        <AnimatePresence mode="wait">
          {activeStep !== null && (() => {
            const currentStep = steps.find(s => s.id === activeStep);
            if (!currentStep) return null;
            return (
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="mt-8 p-6 rounded-xl border border-zinc-800/80 bg-gradient-to-r from-zinc-950 via-zinc-900/60 to-zinc-950 max-w-4xl mx-auto"
              >
                <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                  <div className="space-y-2 flex-grow text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono text-emerald-400">STAGE_0{activeStep}</span>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        {currentStep.name}
                        {currentStep.isHighlight && (
                          <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-950/80 text-emerald-400 border border-emerald-500/20 font-mono">CORE ENGINE</span>
                        )}
                        {currentStep.id === 9 && (
                          <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-950/80 text-teal-300 border border-teal-500/20 font-mono">企业私有物理底稿</span>
                        )}
                      </h3>
                    </div>
                    <p className="text-zinc-400 text-xs md:text-sm leading-relaxed">
                      {currentStep.desc}
                    </p>
                  </div>
                  
                  <div className="p-3 bg-zinc-900/90 border border-zinc-800 rounded-lg flex items-center gap-3 min-w-[180px] shrink-0 font-mono">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 animate-pulse" />
                    <div>
                      <div className="text-[10px] text-zinc-500 uppercase">Status</div>
                      <div className="text-xs font-semibold text-emerald-300">
                        {currentStep.id === 9 ? '静默安全已存底' : '自动化白盒认证'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
};
