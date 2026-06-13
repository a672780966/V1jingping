import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { FeatureCards } from './components/FeatureCards';
import { WorkflowTimeline } from './components/WorkflowTimeline';
import { WorkspacePreview } from './components/WorkspacePreview';
import { OpportunityTable } from './components/OpportunityTable';
import { DepartmentGrid } from './components/DepartmentGrid';
import { CoreObjectsGrid } from './components/CoreObjectsGrid';
import { GovernanceSection } from './components/GovernanceSection';
import { ArchitectureMap } from './components/ArchitectureMap';
import { MetricsSection } from './components/MetricsSection';
import { CTASection } from './components/CTASection';

import { 
  ShieldCheck, Cpu, MessageSquare, Phone, BookOpen, 
  MapPin, X, Laptop, FileText, Check, Landmark, Terminal 
} from 'lucide-react';

export default function App() {
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showPrdModal, setShowPrdModal] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);

  // Form states for booking demo
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    industry: '3c_electronics',
    budget: 'small'
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitted(true);
    setTimeout(() => {
      setShowDemoModal(false);
      setDemoSubmitted(false);
      setFormData({ name: '', company: '', email: '', industry: '3c_electronics', budget: 'small' });
    }, 3000);
  };

  // Smooth scroll handler to target element
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#080D0B] text-white selection:bg-emerald-500/30 selection:text-emerald-300 font-sans antialiased pb-12">
      {/* 1. Header Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#080D0B]/85 backdrop-blur-md border-b border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => scrollToSection('hero')}>
            <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center font-bold text-slate-950 font-mono shadow-[0_0_15px_rgba(16,185,129,0.4)]">
              V1
            </div>
            <div className="text-left">
              <span className="text-xs font-extrabold tracking-wider bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent uppercase font-mono block">
                INTEGRITY SAAS
              </span>
              <span className="text-sm font-black text-white hover:text-emerald-300 transition-colors">
                AI 新品增长协作系统 V1
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-zinc-400">
            <button
              onClick={() => scrollToSection('hero')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              系统总览
            </button>
            <button
              onClick={() => scrollToSection('workspace-preview')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              竞品情报
            </button>
            <button
              onClick={() => scrollToSection('opportunity-table')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              新品机会池
            </button>
            <button
              onClick={() => scrollToSection('departments')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              销售反馈
            </button>
            <button
              onClick={() => scrollToSection('departments')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              客服售后
            </button>
            <button
              onClick={() => scrollToSection('architecture')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              供应链能力
            </button>
            <button
              onClick={() => scrollToSection('workspace-preview')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              项目回溯
            </button>
            <button
              onClick={() => scrollToSection('governance')}
              className="hover:text-emerald-300 cursor-pointer transition-colors"
            >
              治理边界
            </button>
          </nav>

          {/* Right Area Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection('opportunity-table')}
              id="top-nav-workspace-btn"
              className="hidden sm:inline-flex items-center gap-1 px-4 py-1.5 rounded-md border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-900 hover:border-emerald-500/20 text-xs font-semibold text-zinc-300 hover:text-white transition-all cursor-pointer"
            >
              <Laptop className="w-3.5 h-3.5 text-emerald-400" />
              <span>进入工作台</span>
            </button>

            <button
              onClick={() => setShowDemoModal(true)}
              id="top-nav-demo-btn"
              className="px-4 py-1.5 rounded-md bg-emerald-500 text-slate-950 font-bold text-xs hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] transition-all cursor-pointer"
            >
              预约演示
            </button>
          </div>
        </div>
      </header>

      {/* 2. Main Page Layout */}
      <main className="space-y-0">
        <HeroSection 
          onEnterWorkspace={() => scrollToSection('opportunity-table')} 
          onViewWorkflows={() => scrollToSection('timeline')} 
        />
        
        <FeatureCards />
        
        <WorkflowTimeline />
        
        <WorkspacePreview />
        
        <OpportunityTable />
        
        <DepartmentGrid />
        
        <CoreObjectsGrid />
        
        <GovernanceSection />
        
        <ArchitectureMap />
        
        <MetricsSection />
        
        <CTASection 
          onStartPilot={() => {
            scrollToSection('opportunity-table');
            const tableSearchInput = document.getElementById('opportunity-search-input');
            if (tableSearchInput) {
              tableSearchInput.focus();
            }
          }} 
          onViewPrdDraft={() => setShowPrdModal(true)} 
        />
      </main>

      {/* 3. Footer */}
      <footer className="pt-16 pb-12 bg-zinc-950 text-left relative overflow-hidden border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo element */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-emerald-500 flex items-center justify-center font-bold text-slate-950 font-mono text-sm shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                V1
              </div>
              <span className="text-sm font-bold text-white uppercase tracking-wider">
                AI 新品增长协作系统 V1
              </span>
            </div>
            
            <p className="text-[11px] text-zinc-500 leading-relaxed font-sans max-w-sm">
              融合竞品爬虫智能分析、询盘多源情报白盒聚类，全面护航新品不盲目开模上线。纯事实业务全栈沉淀。
            </p>

            <div className="text-[10px] text-zinc-600 font-mono">
              © 2026 AI Product Growth suite. All rights reserved. Registered under EQTYLab ethical principles.
            </div>
          </div>

          {/* Links col 1 */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              信号与情报监控
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><button onClick={() => scrollToSection('workspace-preview')} className="hover:text-emerald-300 cursor-pointer">竞品情报早班报 (OpenClaw)</button></li>
              <li><button onClick={() => scrollToSection('opportunity-table')} className="hover:text-emerald-300 cursor-pointer font-bold text-emerald-400">智能新品机会池大表</button></li>
              <li><button onClick={() => scrollToSection('departments')} className="hover:text-emerald-300 cursor-pointer">销售询盘弱线索清洗</button></li>
              <li><button onClick={() => scrollToSection('departments')} className="hover:text-emerald-300 cursor-pointer">客服多渠道词云归并</button></li>
            </ul>
          </div>

          {/* Links col 2 */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              供应链与回溯
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><button onClick={() => scrollToSection('departments')} className="hover:text-emerald-300 cursor-pointer">供应商物料开模评估</button></li>
              <li><button onClick={() => scrollToSection('workspace-preview')} className="hover:text-emerald-300 cursor-pointer">项目阶段纯物理事实回溯</button></li>
              <li><button onClick={() => scrollToSection('architecture')} className="hover:text-emerald-300 cursor-pointer">n8n 工作流状态编排图</button></li>
              <li><button onClick={() => scrollToSection('metrics')} className="hover:text-emerald-300 cursor-pointer">降本增效预估模型 (BI)</button></li>
            </ul>
          </div>

          {/* Links col 3 */}
          <div className="space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              权限与治理边界
            </h4>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li><button onClick={() => scrollToSection('governance')} className="hover:text-emerald-300 cursor-pointer">AI 使用安全治理守则</button></li>
              <li><button onClick={() => scrollToSection('governance')} className="hover:text-emerald-300 cursor-pointer text-red-400">员工表现零监控红线护栏</button></li>
              <li><button onClick={() => scrollToSection('data-objects')} className="hover:text-emerald-300 cursor-pointer">Core Data Objects 底层档案</button></li>
              <li><button onClick={() => setShowPrdModal(true)} className="hover:text-emerald-300 cursor-pointer text-cyan-400">查看 PRD 协议草大纲</button></li>
            </ul>
          </div>

        </div>
      </footer>

      {/* MODAL 1: BOOKING DEMO (Stunning Glassmorphism Overlay) */}
      {showDemoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-955/80 backdrop-blur-md">
          <div className="relative w-full max-w-md p-6 bg-zinc-950 border border-emerald-500/30 rounded-xl shadow-[0_0_50px_rgba(16,185,129,0.3)] space-y-5 text-left">
            <button
              onClick={() => setShowDemoModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5">
              <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase">SYSTEM REGISTRATION</span>
              <h3 className="text-lg font-bold text-white">预约企业试点/演示 demo 注册</h3>
              <p className="text-xs text-zinc-400">
                提交以下简明意向卡。AI 推荐系统将在钉钉侧模拟开立您企业专属的情报对接工作台。
              </p>
            </div>

            {demoSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
                  <Check className="w-6 h-6 stroke-[3px]" />
                </div>
                <h4 className="text-sm font-bold text-white">🎉 预约成功！</h4>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                  系统已通过 n8n 触发对接逻辑，即将于钉钉测试号段向您推送虚拟团队早日报和机会清单！
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">姓名 / 申请人</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/40"
                    placeholder="例如: 张先生"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">企业/公司全称</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/40"
                    placeholder="例如: 某某智能出行电子有限公司"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">工作邮箱</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded px-3 py-2 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-emerald-500/40"
                    placeholder="zhang@company.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">主营赛道</label>
                    <select
                      value={formData.industry}
                      onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none"
                    >
                      <option value="3c_electronics">3C数码/小家电</option>
                      <option value="outdoor">户外运动/遮阳避暑</option>
                      <option value="clothing">鞋服美妆/潮牌物料</option>
                      <option value="other">其它垂直开模行业</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-zinc-500 uppercase block mb-1">试点预期规模</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1.5 text-xs text-zinc-300 focus:outline-none"
                    >
                      <option value="small">单个新品品类 (起步)</option>
                      <option value="medium">整条业务部协作 30人</option>
                      <option value="large">跨国全球供应链协作</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  id="demo-form-submit-btn"
                  className="w-full py-2.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  确认提交预约
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* MODAL 2: PRD PROTOCOL DETAILS */}
      {showPrdModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-955/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl p-6 bg-zinc-950 border border-cyan-500/30 rounded-xl shadow-[0_0_50px_rgba(6,182,212,0.3)] space-y-4 text-left">
            <button
              onClick={() => setShowPrdModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 pb-3 border-b border-zinc-900">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <div>
                <span className="text-[9px] font-mono tracking-widest text-zinc-500 block">STANDARD PROTOCOL // PRD_DRAFT_V1.TXT</span>
                <span className="text-sm font-black text-white">02_PRD 产品需求文档协议大纲</span>
              </div>
            </div>

            <div className="bg-zinc-900/80 border border-zinc-800 p-4 rounded-lg text-[11px] font-mono text-zinc-300 space-y-4 overflow-y-auto max-h-[380px] leading-relaxed scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
              <div>
                <span className="text-cyan-400 block font-bold"># 1. 产品基本定位与背景</span>
                <span>打通竞品情报、销售询盘、客服词云与上游材料，形成可沉淀、可查询、可追溯的新品发协作系统。主攻运营及产品规划启动线。</span>
              </div>

              <div>
                <span className="text-cyan-400 block font-bold"># 2. 核心架构节点</span>
                <span>OpenClaw(抓取) → n8n(编排) → Database(存储) → Dify.ai(大模型分析) → 钉钉(确认和通知) → Figma(原型设计)。</span>
              </div>

              <div>
                <span className="text-cyan-400 block font-bold"># 3. 数据实体结构 (Core Objects)</span>
                <span>competitor_product, market_signal, customer_feedback, after_sales_issue, supplier_capability, opportunity, roadmap_item, evidence。</span>
              </div>

              <div>
                <span className="text-cyan-400 block font-bold"># 4. 人工确认网关 (Human confirmed rule)</span>
                <span>杜绝大模型盲目立项。一切状态从“待确认”、评估转化到正式“进入路线”，都必须对应一名研发主管的实存确认日志哈希，拒绝AI黑盒动作。</span>
              </div>

              <div>
                <span className="text-red-400 block font-bold"># 5. 技术治理和免职声明</span>
                <span>系统严格限制搜集人员档案，不统计成员活跃指标，不计算惩罚权重。仅提供会议决策、单据物流等纯物理时间轴查询。</span>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-850 text-[10px] text-zinc-500 flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>该产品协议已在深圳、东莞两地微观试点生产。全面达成对于竞品早报节省 70% 以及会议事实准确回溯的实测结果。</span>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-900 flex justify-end">
              <button
                onClick={() => setShowPrdModal(false)}
                className="px-6 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                已悉知产品规范
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
