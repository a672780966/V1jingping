export type SourceType = 'competitor' | 'sales' | 'customer_service' | 'after_sales' | 'supply_chain' | 'mixed';

export interface Opportunity {
  id: string;
  name: string;
  sourceType: SourceType;
  sourceLabel: string;
  evidenceSource: string;
  customerPainPoint: string;
  marketSignal: string;
  supplyChainFeasibility: string;
  estimatedValue: string;
  riskPoints: string;
  status: 'pending' | 'researching' | 'assessing' | 'roadmap' | 'shelved' | 'rejected';
  statusLabel: string;
  owner: string;
  evidenceChain: {
    time: string;
    node: string;
    detail: string;
    source: string;
  }[];
}

export interface CompetitorChange {
  id: string;
  category: string;
  name: string;
  changeType: 'price' | 'new_product' | 'rank' | 'bad_review';
  changeTypeLabel: string;
  detail: string;
  sentimentTrend: string;
  opportunityPoint: string;
  sourceLink: string;
  updatedTime: string;
}

export interface FactBacktrack {
  id: string;
  projectName: string;
  phase: string;
  recentProgress: string;
  currentBlocker: string;
  nextMilestone: string;
  evidenceSource: string;
  importantNote: string;
  timeline: {
    date: string;
    action: string;
    operator: string;
    docUrl?: string;
  }[];
}
