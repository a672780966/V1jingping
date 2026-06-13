import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  mockCompetitorChanges, mockOpportunities, mockFactBacktracks 
} from '../lib/mock-data';
import { 
  Eye, Zap, ListFilter, ClipboardCheck, ArrowUpRight, 
  MessageSquareWarning, ExternalLink, Calendar, User, 
  AlertTriangle, FileText, Check, ShieldAlert, Cpu 
} from 'lucide-react';

export const WorkspacePreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intel' | 'opp' | 'backtrack'>('intel');
  const [selectedChangeId, setSelectedChangeId] = useState<string>('CC-001');

  // Preview 1 calculations
  const totalCompetitors = mockCompetitorChanges.length;
  const newCompetitors = mockCompetitorChanges.filter(c => c.changeType === 'new_product').length;
  const priceChanges = mockCompetitorChanges.filter(c => c.changeType === 'price').length;
  const rankingChanges = mockCompetitorChanges.filter(c => c.changeType === 'rank').length;

  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900/60 relative" id="workspace-preview">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[160px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center md:text-left mb-12 space-y-4">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
            SCREENSHOT WORKSPACE PREVIEWS
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            高保真企业工作台模块预览
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl">
            切换不同工作台，体验如何将原始市场噪音层层提纯，沉淀至最终可追溯的产品协作节点。
          </p>
        </div>

        {/* Big Workspace Interface Simulator Card */}
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-md overflow-hidden shadow-2xl">
          {/* Simulated Browser Header / App Bar */}
          <div className="bg-zinc-950 px-6 py-4 border-b border-zinc-900/80 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Window dots */}
              <div className="flex gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-500/40 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/40 block" />
                <span className="w-3 h-3 rounded-full bg-green-500/40 block" />
              </div>
              <span className="text-zinc-600 font-mono">|</span>
              <div className="text-xs text-zinc-400 font-mono flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>AI_GROWTH_SYSTEM_V1 // workspace_sandbox_preview.sys</span>
              </div>
            </div>

            {/* Simulated Tabs Controller inside App Bar */}
            <div className="flex p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
              <button
                onClick={() => setActiveTab('intel')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'intel'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>预览一：竞品情报工作台</span>
              </button>
              <button
                onClick={() => setActiveTab('opp')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'opp'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>预览二：新品机会池概览</span>
              </button>
              <button
                onClick={() => setActiveTab('backtrack')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'backtrack'
                    ? 'bg-emerald-500 text-slate-950 font-bold shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>预览三：项目事实回溯中心</span>
              </button>
            </div>
          </div>

          {/* Tab Content Display Area */}
          <div className="p-6 md:p-8 bg-zinc-950/20">
            {/* TAB 1: COMPETITOR CHANGES */}
            {activeTab === 'intel' && (
              <div className="space-y-6">
                {/* Stats Cards Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg text-left">
                    <div className="text-[10px] uppercase font-mono text-zinc-500 mb-1">今日竞品变化</div>
                    <div className="text-xl font-extrabold text-white font-mono flex items-center gap-1">
                      {totalCompetitors} <span className="text-xs text-red-400 font-normal">↑ 22%</span>
                    </div>
                  </div>
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg text-left">
                    <div className="text-[10px] uppercase font-mono text-zinc-500 mb-1">今日新增竞品</div>
                    <div className="text-xl font-extrabold text-emerald-400 font-mono">
                      {newCompetitors} <span className="text-xs text-emerald-400/70 font-normal">款</span>
                    </div>
                  </div>
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg text-left">
                    <div className="text-[10px] uppercase font-mono text-zinc-500 mb-1">今日价格剧烈变动</div>
                    <div className="text-xl font-extrabold text-teal-400 font-mono">
                      {priceChanges} <span className="text-xs text-teal-400/70 font-normal">款</span>
                    </div>
                  </div>
                  <div className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg text-left">
                    <div className="text-[10px] uppercase font-mono text-zinc-500 mb-1">大类目销量变化</div>
                    <div className="text-xl font-extrabold text-cyan-400 font-mono">
                      {rankingChanges} <span className="text-xs text-cyan-400/70 font-normal">处</span>
                    </div>
                  </div>
                </div>

                {/* Main Content Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                  {/* Left List of Changes */}
                  <div className="lg:col-span-5 space-y-3">
                    <div className="text-xs font-semibold text-zinc-500 font-mono flex items-center justify-between px-1">
                      <span>今日高亮变动报警清单</span>
                      <span>{mockCompetitorChanges.length} 个监测对象</span>
                    </div>
                    {mockCompetitorChanges.map((change) => (
                      <div
                        key={change.id}
                        onClick={() => setSelectedChangeId(change.id)}
                        className={`cursor-pointer p-4 rounded-lg border text-left transition-all ${
                          selectedChangeId === change.id
                            ? 'bg-gradient-to-r from-emerald-950/20 to-zinc-900 border-emerald-500/40 shadow-md'
                            : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <span className={`px-2 py-0.5 text-[9px] font-mono rounded font-semibold ${
                            change.changeType === 'new_product' ? 'bg-red-950 text-red-300 border border-red-500/20' :
                            change.changeType === 'price' ? 'bg-teal-950 text-teal-300 border border-teal-500/20' :
                            change.changeType === 'rank' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/20' :
                            'bg-cyan-950 text-cyan-300 border border-cyan-500/20'
                          }`}>
                            {change.changeTypeLabel}
                          </span>
                          <span className="text-[9px] text-zinc-500 font-mono">{change.updatedTime}</span>
                        </div>
                        <h4 className="text-xs font-bold text-white mb-1 truncate">{change.name}</h4>
                        <p className="text-[10px] text-zinc-400 line-clamp-1">{change.detail}</p>
                      </div>
                    ))}
                  </div>

                  {/* Right Details Panel of selected change */}
                  {(() => {
                    const selectedChange = mockCompetitorChanges.find(c => c.id === selectedChangeId) || mockCompetitorChanges[0];
                    return (
                      <div className="lg:col-span-7 p-6 rounded-lg border border-zinc-800 bg-zinc-900/20 flex flex-col justify-between text-left">
                        <div className="space-y-4">
                          <div className="flex justify-between items-center pb-3 border-b border-zinc-900">
                            <div>
                              <span className="text-[10px] font-mono text-zinc-500 uppercase">CATEGORY / {selectedChange.category}</span>
                              <h3 className="text-base font-bold text-white mt-1">{selectedChange.name}</h3>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-[10px] font-mono text-emerald-400">
                              {selectedChange.id}
                            </span>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <label className="text-[10px] font-mono text-zinc-500">变动描述</label>
                              <p className="text-xs text-zinc-300 mt-1 leading-relaxed bg-zinc-950/60 p-3 rounded border border-zinc-800/60">
                                {selectedChange.detail}
                              </p>
                            </div>

                            <div>
                              <label className="text-[10px] font-mono text-zinc-500">舆情反馈趋势</label>
                              <div className="text-xs text-amber-400 font-medium mt-1">
                                {selectedChange.sentimentTrend}
                              </div>
                            </div>

                            <div>
                              <label className="text-[10px] font-mono text-zinc-500">✅ 推荐沉淀的新品机会点</label>
                              <div className="text-xs text-emerald-300 bg-emerald-950/30 p-3 border border-emerald-500/10 rounded mt-1 line-clamp-2">
                                {selectedChange.opportunityPoint}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-6 flex justify-between items-center border-t border-zinc-900 mt-6 text-xs">
                          {selectedChange.sourceLink && (
                            <a
                              href={selectedChange.sourceLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px]"
                            >
                              <span>来源原始数据链条</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <div className="bg-zinc-900 px-3 py-1.5 rounded text-[10px] font-mono text-zinc-400 border border-zinc-800">
                            OpenClaw 系统自动推送审核
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            )}

            {/* TAB 2: OPPORTUNITY LIST SCREENSHOT */}
            {activeTab === 'opp' && (
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center pb-2">
                  <div className="text-xs font-semibold text-zinc-400 font-mono">
                    MOCK_DB // 共有 {mockOpportunities.length} 个活跃的新品开发线索机会点
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 block animate-pulse" />
                    <span className="text-[10px] font-mono text-emerald-400">实时 AI 过滤正常运作</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-800 text-zinc-500 uppercase font-mono">
                        <th className="py-3 px-4 font-normal">机会名称</th>
                        <th className="py-3 px-4 font-normal">来源类型</th>
                        <th className="py-3 px-4 font-normal">客户痛点</th>
                        <th className="py-3 px-4 font-normal">供应链可行性</th>
                        <th className="py-3 px-4 font-normal">估值价值</th>
                        <th className="py-3 px-4 font-normal">状态</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900/80">
                      {mockOpportunities.slice(0, 3).map((opp) => (
                        <tr key={opp.id} className="hover:bg-zinc-900/30 transition-colors">
                          <td className="py-3.5 px-4 font-bold text-white">
                            <div>{opp.name}</div>
                            <div className="text-[10px] text-zinc-500 font-mono font-normal mt-0.5">{opp.id}</div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-emerald-400">
                              {opp.sourceLabel}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-zinc-400 max-w-[200px] truncate">
                            {opp.customerPainPoint}
                          </td>
                          <td className="py-3.5 px-4 text-zinc-400 max-w-[150px] truncate">
                            {opp.supplyChainFeasibility}
                          </td>
                          <td className="py-3.5 px-4 text-emerald-300 font-mono font-semibold">
                            {opp.estimatedValue}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                              opp.status === 'pending' ? 'bg-amber-950/80 text-amber-300 border border-amber-500/20' :
                              opp.status === 'researching' ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/20' :
                              opp.status === 'assessing' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/20' :
                              'bg-emerald-950/80 text-emerald-300 border border-emerald-500/20'
                            }`}>
                              {opp.statusLabel}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 bg-zinc-900/30 border border-zinc-800/80 rounded-lg flex justify-between items-center">
                  <div className="text-xs text-zinc-400 leading-normal flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>支持按一键生成 <b>PRD 草大纲</b> 与交付。所有未立项任务均带可追溯证据链条。</span>
                  </div>
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs rounded transition-all opacity-80 cursor-not-allowed">
                    去大表查看证据链
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: FACT BACKTRACKING */}
            {activeTab === 'backtrack' && (
              <div className="space-y-6 text-left">
                {/* Notice message */}
                <div className="p-4 bg-emerald-950/15 border border-emerald-500/20 rounded-lg flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white">AI 治理边界宣示 // Governance Gate</span>
                    <p className="text-[11px] text-zinc-400">
                      本系统坚守合规高压线下：只汇总会议决议时间节点、邮件记录、检测报告及开模批次等
                      <span className="text-emerald-300 font-semibold"> 纯物理客观事实 </span>
                      ，绝对不会搜集、分析或总结员工的拖延率、绩效表现评价及工作主动度，拒绝沦为管理者侵占开发人员的技术施压工具。
                    </p>
                  </div>
                </div>

                {(() => {
                  const data = mockFactBacktracks[0];
                  return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
                      {/* Left: General Project Metrics */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="p-4 rounded-lg bg-zinc-900/60 border border-zinc-800 space-y-3">
                          <h4 className="text-xs font-bold text-white font-mono uppercase border-b border-zinc-800 pb-2 flex justify-between">
                            <span>项目信息追踪</span>
                            <span className="text-emerald-400">{data.id}</span>
                          </h4>
                          <div className="space-y-2">
                            <div>
                              <div className="text-[10px] text-zinc-500">项目名称</div>
                              <div className="text-xs font-bold text-white">{data.projectName}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-zinc-500">当前分子阶段</div>
                              <div className="text-xs text-amber-300 font-semibold">{data.phase}</div>
                            </div>
                            <div>
                              <div className="text-[10px] text-zinc-500">最近最新动态</div>
                              <p className="text-[11px] text-zinc-400">{data.recentProgress}</p>
                            </div>
                            <div>
                              <div className="text-[10px] text-zinc-500">当前阻碍卡点</div>
                              <div className="text-xs text-red-400 font-medium">{data.currentBlocker}</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Dynamic Fact Timeline */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="text-xs font-semibold text-zinc-400 font-mono">
                          AUDIT_TRAIL // 系统记录的核心物理事实流
                        </div>
                        
                        <div className="relative pl-6 border-l border-zinc-800 space-y-6">
                          {data.timeline.map((tl, i) => (
                            <div key={i} className="relative">
                              {/* Left dot icon */}
                              <div className="absolute -left-9 h-6 w-6 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] text-zinc-400 font-mono">
                                {i + 1}
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-mono text-zinc-500">{tl.date}</span>
                                  <span className="text-[10px] text-emerald-400 font-semibold px-1.5 py-0.5 bg-zinc-900 rounded border border-zinc-800">
                                    操作员: {tl.operator}
                                  </span>
                                </div>
                                <p className="text-xs text-zinc-300 pr-4">{tl.action}</p>
                                {tl.docUrl && (
                                  <div className="text-[10px] text-cyan-400 font-mono">
                                    原始依据单：{tl.docUrl}
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
