import React, { useState } from 'react';
import { mockOpportunities } from '../lib/mock-data';
import { Opportunity, SourceType } from '../types';
import { 
  Search, Filter, CheckCircle2, RefreshCw, Eye, 
  Trash2, X, ChevronRight, Check, AlertCircle, FileSpreadsheet, Send, TrendingUp 
} from 'lucide-react';

export const OpportunityTable: React.FC = () => {
  const [opportunities, setOpportunities] = useState<Opportunity[]>(mockOpportunities);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSourceType, setSelectedSourceType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  
  // Notification toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // State mutation actions
  const handleUpdateStatus = (id: string, newStatus: Opportunity['status'], label: string) => {
    setOpportunities(prev => prev.map(o => {
      if (o.id === id) {
        return {
          ...o,
          status: newStatus,
          statusLabel: label
        };
      }
      return o;
    }));

    if (selectedOpp && selectedOpp.id === id) {
      setSelectedOpp(prev => prev ? { ...prev, status: newStatus, statusLabel: label } : null);
    }

    showToast(`成功更新机会点状态：${id} 已转为 [${label}]`);
  };

  // Handlers for quick actions
  const handleConfirmPush = (opp: Opportunity) => {
    handleUpdateStatus(opp.id, 'roadmap', '已进入路线');
    showToast(`🎉 确认推进：【${opp.name}】已成功立项并推入产品研发路线(PRD大纲已备)！`);
  };

  const handleToResearch = (opp: Opportunity) => {
    handleUpdateStatus(opp.id, 'researching', '待调研');
  };

  const handleToAssess = (opp: Opportunity) => {
    handleUpdateStatus(opp.id, 'assessing', '待评估');
  };

  const handleShelve = (opp: Opportunity) => {
    handleUpdateStatus(opp.id, 'shelved', '已搁置');
  };

  const handleReject = (opp: Opportunity) => {
    handleUpdateStatus(opp.id, 'rejected', '已否决');
  };

  // Filter opportunities list
  const filteredOpps = opportunities.filter(opp => {
    const matchesSearch = opp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          opp.customerPainPoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          opp.owner.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSource = selectedSourceType === 'all' || opp.sourceType === selectedSourceType;
    const matchesStatus = selectedStatus === 'all' || opp.status === selectedStatus;

    return matchesSearch && matchesSource && matchesStatus;
  });

  return (
    <section className="py-24 bg-zinc-950/80 relative" id="opportunity-table">
      {/* Decorative neon light on top */}
      <div className="absolute top-0 left-10 right-10 h-[100px] -z-10 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="space-y-2 text-left">
            <div className="text-xs font-semibold uppercase tracking-widest text-emerald-400 font-mono">
              REAL-TIME DATABASE INTERACTIVE
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              AI新品机会池核心看板
            </h2>
            <p className="text-gray-400 text-sm max-w-xl">
              这是打通多门信号交叉提炼后的核心库。支持快速筛选、调取纯白盒证据链。点击任一机会点可以弹出右下侧详情面板行操作。
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setOpportunities(mockOpportunities);
                setSelectedOpp(null);
                showToast("已成功重置机会池模拟数据！");
              }}
              id="reset-mock-db-btn"
              className="px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800 text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>重置模拟数据</span>
            </button>
          </div>
        </div>

        {/* Dynamic feedback toast */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 p-4 bg-zinc-950 border border-emerald-500/40 rounded-xl shadow-[0_0_30px_rgba(16,185,129,0.25)] flex items-center gap-3 max-w-md animate-bounce">
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-xs text-zinc-200 font-medium leading-relaxed">
              {toastMessage}
            </p>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 p-4 rounded-xl mb-6 flex flex-col lg:flex-row gap-4 items-center justify-between text-left">
          {/* Search Box */}
          <div className="relative w-full lg:max-w-md">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-zinc-500" />
            </span>
            <input
              type="text"
              placeholder="搜索机会名称、客户痛点、负责人..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="opportunity-search-input"
              className="w-full bg-zinc-950 border border-zinc-800/80 rounded-lg py-2.5 pl-10 pr-4 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/10 transition-all font-sans"
            />
          </div>

          {/* Sorters and dropdowns */}
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800/80 rounded-lg px-3 py-1.5 shrink-0">
              <Filter className="w-3.5 h-3.5 text-zinc-500" />
              <span className="text-[10px] uppercase font-mono text-zinc-500">来源类型:</span>
              <select
                value={selectedSourceType}
                onChange={(e) => setSelectedSourceType(e.target.value)}
                id="filter-source-select"
                className="bg-transparent text-xs text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="all">全部来源</option>
                <option value="competitor">竞品情报</option>
                <option value="sales">销售反馈</option>
                <option value="customer_service">客服信号</option>
                <option value="after_sales">售后缺陷</option>
                <option value="supply_chain">供应链新料</option>
                <option value="mixed">混合信号</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800/80 rounded-lg px-3 py-1.5 shrink-0">
              <span className="text-[10px] uppercase font-mono text-zinc-500">当前状态:</span>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                id="filter-status-select"
                className="bg-transparent text-xs text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="all">全部状态</option>
                <option value="pending">待确认</option>
                <option value="researching">待调研</option>
                <option value="assessing">待评估</option>
                <option value="roadmap">已进入路线</option>
                <option value="shelved">已搁置</option>
                <option value="rejected">已否决</option>
              </select>
            </div>

            <div className="px-3.5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800/80 text-[10px] font-mono text-zinc-500">
              过滤得到 <span className="text-emerald-400 font-bold">{filteredOpps.length}</span> 条
            </div>
          </div>
        </div>

        {/* Main Grid: List Table V.S. Right Drawer Detail (Stunning SaaS layout) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Table Area */}
          <div className={`xl:col-span-8 transition-all ${selectedOpp ? 'xl:col-span-7' : 'xl:col-span-12'}`}>
            <div className="border border-zinc-800/80 bg-zinc-900/10 rounded-xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-zinc-800/80 bg-zinc-900/40 text-zinc-500 uppercase font-mono">
                      <th className="py-4 px-4 font-normal">机会线索情报</th>
                      <th className="py-4 px-4 font-normal">来源与依据</th>
                      <th className="py-4 px-4 font-normal">核心痛点 / 信号描述</th>
                      <th className="py-4 px-4 font-normal">估值价值</th>
                      <th className="py-4 px-4 font-normal">状态</th>
                      <th className="py-4 px-4 font-normal text-right">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-900/60">
                    {filteredOpps.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-12 text-center text-zinc-500 font-mono">
                          未搜寻到匹配该过滤条件的新品机会。
                        </td>
                      </tr>
                    ) : (
                      filteredOpps.map((opp) => (
                        <tr
                          key={opp.id}
                          onClick={() => setSelectedOpp(opp)}
                          className={`group cursor-pointer hover:bg-zinc-900/30 transition-all ${
                            selectedOpp?.id === opp.id ? 'bg-emerald-950/20' : ''
                          }`}
                        >
                          <td className="py-4.5 px-4 font-bold text-white max-w-[180px]">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs group-hover:text-emerald-400 transition-colors">
                                {opp.name}
                              </span>
                            </div>
                            <div className="text-[10px] text-zinc-500 font-mono font-normal mt-0.5">{opp.id}</div>
                          </td>

                          <td className="py-4.5 px-4">
                            <div className="space-y-1">
                              <span className={`px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold ${
                                opp.sourceType === 'competitor' ? 'bg-red-950/80 text-red-300' :
                                opp.sourceType === 'sales' ? 'bg-blue-950/80 text-blue-300' :
                                opp.sourceType === 'customer_service' ? 'bg-cyan-950/80 text-cyan-300' :
                                opp.sourceType === 'after_sales' ? 'bg-purple-950/80 text-purple-300' :
                                opp.sourceType === 'supply_chain' ? 'bg-emerald-950/80 text-emerald-300' :
                                'bg-yellow-950/80 text-yellow-300'
                              }`}>
                                {opp.sourceLabel}
                              </span>
                              <div className="text-[10px] text-zinc-500 leading-normal truncate max-w-[120px]" title={opp.evidenceSource}>
                                {opp.evidenceSource}
                              </div>
                            </div>
                          </td>

                          <td className="py-4.5 px-4 text-zinc-400 text-xs text-left max-w-[240px]">
                            <div className="line-clamp-1 text-zinc-300 font-medium">痛点: {opp.customerPainPoint}</div>
                            <div className="line-clamp-1 text-zinc-500 text-[10.5px] mt-0.5">信号: {opp.marketSignal}</div>
                          </td>

                          <td className="py-4.5 px-4 font-mono font-semibold text-emerald-400">
                            {opp.estimatedValue}
                          </td>

                          <td className="py-4.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap ${
                              opp.status === 'pending' ? 'bg-amber-950/80 text-amber-300 border border-amber-500/20' :
                              opp.status === 'researching' ? 'bg-cyan-950/80 text-cyan-300 border border-cyan-500/20' :
                              opp.status === 'assessing' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/20' :
                              opp.status === 'roadmap' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]' :
                              opp.status === 'shelved' ? 'bg-zinc-900 text-zinc-500 border border-zinc-800' :
                              'bg-red-950/50 text-red-400 border border-red-500/10'
                            }`}>
                              {opp.statusLabel}
                            </span>
                          </td>

                          <td className="py-4.5 px-4 text-right">
                            <div className="inline-flex gap-1.5" onClick={(e) => e.stopPropagation()}>
                              <button
                                onClick={() => setSelectedOpp(opp)}
                                title="查看白盒证据链"
                                className="p-1 px-2 rounded bg-zinc-900 border border-zinc-800 hover:border-emerald-500/20 hover:text-emerald-400 text-zinc-400 text-[10px] transition-all cursor-pointer inline-flex items-center gap-1"
                              >
                                <Eye className="w-3 h-3" />
                                <span>证据链</span>
                              </button>
                              
                              {opp.status !== 'roadmap' && (
                                <button
                                  onClick={() => handleConfirmPush(opp)}
                                  className="p-1 px-2 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-[10px] transition-all cursor-pointer"
                                >
                                  推进
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Sliding Detail Panel (Drawer style but beautiful in column) */}
          {selectedOpp && (
            <div className="xl:col-span-5 border border-zinc-800 bg-zinc-900/60 rounded-xl p-5 text-left relative shadow-2xl space-y-5">
              <button
                onClick={() => setSelectedOpp(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header with ID */}
              <div className="pb-4 border-b border-zinc-900">
                <span className="text-[10px] text-zinc-500 font-mono uppercase block">{selectedOpp.id} // {selectedOpp.sourceLabel}</span>
                <h3 className="text-base font-extrabold text-white mt-1 pr-8">{selectedOpp.name}</h3>
                
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[10px] text-zinc-400 font-mono">负责人:</span>
                  <span className="text-xs font-semibold text-zinc-300">{selectedOpp.owner}</span>
                  <span className="text-zinc-600 font-mono font-normal">|</span>
                  <span className="text-[10px] text-zinc-400 font-mono">预估年价:</span>
                  <span className="text-xs font-bold text-emerald-400">{selectedOpp.estimatedValue}</span>
                </div>
              </div>

              {/* Detailed Content */}
              <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
                <div>
                  <h4 className="text-[10.5px] font-mono text-zinc-500 uppercase flex items-center gap-1">
                    <span>1. 终端痛点识别 (Customer Pain Points)</span>
                  </h4>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed bg-zinc-950/60 p-3 rounded border border-zinc-900/60 font-sans">
                    {selectedOpp.customerPainPoint}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10.5px] font-mono text-zinc-500 uppercase">2. 提掘佐证信号 (Market High-tier Signal)</h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {selectedOpp.marketSignal}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10.5px] font-mono text-zinc-500 uppercase">3. 供应端可行性研判 (Supply Chain Capability)</h4>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed border-l-2 border-emerald-500/40 pl-3">
                    {selectedOpp.supplyChainFeasibility}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10.5px] font-mono text-zinc-500 uppercase flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="text-amber-400">4. 核心风险制约 (Key Blocker)</span>
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                    {selectedOpp.riskPoints}
                  </p>
                </div>

                {/* Evidence Chain Time Axis */}
                <div>
                  <h4 className="text-[10.5px] font-mono text-zinc-500 uppercase mb-2">5. 自动溯源证据链条 (Automated Traceability Grid)</h4>
                  <div className="pl-3 border-l border-zinc-800 space-y-4 pt-1">
                    {selectedOpp.evidenceChain.map((ev, k) => (
                      <div key={k} className="relative">
                        <div className="absolute -left-4.5 top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-[9px] font-mono">
                            <span className="text-zinc-500">{ev.time}</span>
                            <span className="text-emerald-500/80 px-1 py-0.2 bg-zinc-950 border border-zinc-900 rounded">{ev.source}</span>
                          </div>
                          <div className="text-[10px] font-bold text-zinc-200">{ev.node}</div>
                          <p className="text-[10px] leading-relaxed text-zinc-400">{ev.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons for Opportunity State Change */}
              <div className="pt-4 border-t border-zinc-900 space-y-3">
                <div className="text-[10px] font-mono text-zinc-500">
                  可用的管理审核指令 / 人工确认层:
                </div>
                
                {/* Major Confirm Primary Button */}
                {selectedOpp.status !== 'roadmap' && (
                  <button
                    onClick={() => handleConfirmPush(selectedOpp)}
                    className="w-full py-2.5 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-all outline-none shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <Check className="w-4 h-4 text-slate-950 stroke-[3px]" />
                    <span>确认批准：推入产品路线并下发任务</span>
                  </button>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleToResearch(selectedOpp)}
                    className={`p-2 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                      selectedOpp.status === 'researching'
                        ? 'bg-cyan-950/40 border-cyan-500/50 text-cyan-300'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                    }`}
                  >
                    转待调研
                  </button>
                  <button
                    onClick={() => handleToAssess(selectedOpp)}
                    className={`p-2 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                      selectedOpp.status === 'assessing'
                        ? 'bg-purple-950/40 border-purple-500/50 text-purple-300'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700 text-zinc-300'
                    }`}
                  >
                    转待评估
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleShelve(selectedOpp)}
                    className={`p-2 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                      selectedOpp.status === 'shelved'
                        ? 'bg-zinc-900 border-zinc-700 text-zinc-400'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700 text-zinc-400'
                    }`}
                  >
                    搁置处理
                  </button>
                  <button
                    onClick={() => handleReject(selectedOpp)}
                    className={`p-2 rounded text-xs font-semibold border text-center transition-all cursor-pointer ${
                      selectedOpp.status === 'rejected'
                        ? 'bg-red-950/20 border-red-500/20 text-red-400'
                        : 'bg-zinc-950/60 border-zinc-800 hover:border-zinc-700 text-red-500/70'
                    }`}
                  >
                    拒绝否决
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
