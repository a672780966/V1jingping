import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, Workflow, Database as DBIcon, Cpu, 
  MessageSquare, PenTool, ChevronRight, CheckCircle2 
} from 'lucide-react';

export const ArchitectureMap: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string>('dify');

  const tools = [
    {
      id: 'openclaw',
      name: 'OpenClaw',
      icon: Globe,
      desc: '专负公开渠道数据爬取。能够高速、全天候监测美亚、拼多多、抖音等各个终端电商平台的竞品档案列表变化，抓取价格、买家差评分、类目等核心舆情信息。',
      sub: '公开情报采集分析商',
      color: 'border-emerald-500/30 text-emerald-400 bg-emerald-950/20'
    },
    {
      id: 'n8n',
      name: 'n8n',
      icon: Workflow,
      desc: '轻量化工作流编排枢纽。拉通多端系统 API。执行定时采集、流程状态清洗解构、数据库持久化操作。并在触发事件后，实时组装钉钉提醒群包以及分发下游。',
      sub: '流程串联与清洗调度',
      color: 'border-teal-500/30 text-teal-400 bg-teal-950/20'
    },
    {
      id: 'database',
      name: 'Database',
      icon: DBIcon,
      desc: '核心数据存储层（Postgres/Firestore）。保存多部门脱敏入库记录、新品机会状态池、证据绑文件哈希、客观开发节点及审核变更足迹日志。',
      sub: '底层持久化安全仓库',
      color: 'border-cyan-500/30 text-cyan-400 bg-cyan-950/20'
    },
    {
      id: 'dify',
      name: 'Dify.ai',
      icon: Cpu,
      desc: '大模型应用落地核心架构。负责读取向量化 Database 知识库，完成弱相关离散信号聚类算法，扮演业务回溯检索智能 Agent 与 PRD 大纲初编排的生成枢纽。',
      sub: '智能中枢与知识引擎',
      color: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
    },
    {
      id: 'dingtalk',
      name: '钉钉 (DingTalk)',
      icon: MessageSquare,
      desc: '企业级终端用户协作入口。Dify 汇聚完备的新品线索通过钉钉微程序下发给运营及产品线高管审核，钉钉群消息同时自动同步最新竞品情报和事实变更卡点。',
      sub: '协同交互与事件推送',
      color: 'border-blue-500/30 text-blue-400 bg-blue-950/20'
    },
    {
      id: 'figma',
      name: 'Figma',
      icon: PenTool,
      desc: '下游设计实践落地站。人工批准放行的新品机会，对应的基础框线需求与 PRD 初纲同步发往产品设计部，拉动 Figma 起草原型与工厂打样准备动作。',
      sub: '承接设计与打样产出',
      color: 'border-purple-500/30 text-purple-400 bg-purple-950/20'
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative overflow-hidden" id="architecture">
      {/* Visual cyber mesh space background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.015)_1px,transparent_1px)] bg-[size:30px_30px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-teal-500/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            TECHNICAL INTEGRATION PLATFORM
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            AI 工作流底层架构组件
          </h2>
          <p className="text-gray-400 text-sm">
            本协作系统完全由低代码连接器、高级爬虫以及大模型中枢串联，支持极简二开与灵活业务平移，保持架构极度清爽客观。
          </p>
        </div>

        {/* Visual Architecture flowchart map */}
        <div className="max-w-4xl mx-auto bg-zinc-900/40 border border-zinc-800/80 p-8 rounded-xl relative shadow-2xl">
          {/* Main Horizontal Flow in Grid */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 items-center justify-center relative">
            
            {/* SVG Connecting Light Pulse Layer behind */}
            <div className="absolute top-[38px] left-[40px] right-[40px] h-0.5 bg-zinc-800 -z-10 hidden md:block" />

            {tools.map((tool, idx) => {
              const ToolIcon = tool.icon;
              const isSelected = activeNode === tool.id;

              return (
                <div key={tool.id} className="flex flex-col items-center relative z-10">
                  {/* Tool Button */}
                  <button
                    onClick={() => setActiveNode(tool.id)}
                    className={`w-14 h-14 rounded-xl border flex items-center justify-center transition-all duration-300 relative cursor-pointer ${
                      isSelected 
                        ? 'bg-emerald-500 border-emerald-400 text-slate-950 scale-110 shadow-[0_0_20px_rgba(16,185,129,0.4)]'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                    }`}
                  >
                    <ToolIcon className="w-6 h-6" />
                    
                    {/* Blinking packet node badge */}
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                      </span>
                    )}
                  </button>

                  <h3 className="text-xs font-bold text-white mt-3 text-center">{tool.name}</h3>
                  <p className="text-[9px] text-zinc-500 mt-0.5 text-center leading-normal truncate w-full px-1">{tool.sub}</p>

                  {/* Right directional helper for columns mobile */}
                  {idx < tools.length - 1 && (
                    <div className="absolute top-[28px] -right-3 font-mono text-zinc-700 hidden md:block">
                      →
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive detail card for clicked node */}
          <div className="mt-8 pt-6 border-t border-zinc-800/80 text-left min-h-[140px] relative">
            <AnimatePresence mode="wait">
              {(() => {
                const node = tools.find(t => t.id === activeNode) || tools[3];
                const NodeIcon = node.icon;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-emerald-950/60 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <NodeIcon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-white">{node.name}</h4>
                        <span className="text-[10px] text-zinc-500 font-mono uppercase">{node.sub}</span>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-950/40 p-3 rounded border border-zinc-800/50">
                      {node.desc}
                    </p>
                  </motion.div>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
