import { Opportunity, CompetitorChange, FactBacktrack } from '../types';

export const mockOpportunities: Opportunity[] = [
  {
    id: 'OP-001',
    name: 'AI自适应温控智能微波速热饭盒 V1',
    sourceType: 'mixed',
    sourceLabel: '混合信号 (竞品+客服)',
    evidenceSource: 'OpenClaw 监测数据 + 客服高频抱怨词云',
    customerPainPoint: '白领午餐加热不均，中间冷边缘焦。写字楼微波炉排队严重，急需自带加热且易清洗的智能饭盒。',
    marketSignal: '海外电商智能便携加热餐盒销售额同比增长超142%。小红书关联话题“无痛带饭”累计曝光量突破2200万。',
    supplyChainFeasibility: '国内成熟食品级高沸微波复合材料供应商、磁吸充电发热膜工厂MOQ500件。打样周期10天，单件目标出模成本约38元。',
    estimatedValue: '首批启动年产出8.5万件，预计销售额达1250万元，综合毛利率约45%。',
    riskPoints: '微波环境下电路绝缘、安全性认证极严。首次尝试微波发热涂层需经过FDA及国标耐用检测。',
    status: 'pending',
    statusLabel: '待确认',
    owner: '张力 (运营总监)',
    evidenceChain: [
      { time: '2026-06-11 09:12', node: 'OpenClaw 系统采集', detail: '抓取到国外智能加热饭盒品牌 Lunchease 社交平台热度及好评率持续爬升(89%)。', source: 'OpenClaw-Crawler-v2' },
      { time: '2026-06-12 11:30', node: '客服售后部信号汇入', detail: '拼多多及天猫旗舰店关于“传统便携盒易漏水”、“微波炉排队苦恼”关键词询问次数连续两周增长40%。', source: 'DingTalk-Service-Bridge' },
      { time: '2026-06-12 15:45', node: 'Dify AI 聚合处理', detail: 'AI 提取多部门离散信号，匹配出“高频办公群落对智能自热微波盒”的潜在未饱和机会。', source: 'Dify-Agent-Opportunity-Filter' },
      { time: '2026-06-13 10:00', node: '供应链反馈标记', detail: '东莞宏达塑胶科技确认具备高沸点可微波加热涂层新材料储备，可提供试产支持。', source: 'n8n-Supplier-API' }
    ]
  },
  {
    id: 'OP-002',
    name: '极动感真骨传导主动降噪游泳耳机 (IPX8)',
    sourceType: 'competitor',
    sourceLabel: '竞品情报',
    evidenceSource: '美亚榜单退货率统计与差评文本聚类',
    customerPainPoint: '游泳时水流声音大，普通骨传导音量过大时震感太明显导致太阳穴发发发痒，且无法实现阻断噪音。',
    marketSignal: '主流品牌韶音、南卡在高端游泳耳机市场主打MP3播放，没有降噪，评论区“降噪差”及“震感不适”占比达56%。',
    supplyChainFeasibility: '宁波精声声学具备最新气导+骨导双通道振子专利授权，IPX8深度防水壳体成型技术成熟，MOQ 1000 套。',
    estimatedValue: '差异化切入中高端运动市场，预期单季爆破销量4万台，新增营收约1800万元。',
    riskPoints: '定制降噪芯片需要额外申请特制密封罩，可能导致打样延长达15天。',
    status: 'researching',
    statusLabel: '待调研',
    owner: '李明 (产品负责人)',
    evidenceChain: [
      { time: '2026-06-08 17:22', node: 'OpenClaw 美亚数据监测', detail: '韶音旗舰游泳耳机在美亚评分由4.4跌至4.1，主要新增抱怨集中于“耳朵在水中无隔音”、“音乐在水下音量不稳”。', source: 'OpenClaw-Scraper-US' },
      { time: '2026-06-09 14:10', node: '大模型评论语义分类', detail: 'Dify AI 通过NLP算法识别到消费者强烈的核心痛点，归并概率为“轻量防漏音气导振子+水下主动算法”。', source: 'Dify-LLM-Classifier' }
    ]
  },
  {
    id: 'OP-003',
    name: '碳纤维微静音风暴冷感便携遮阳防晒伞',
    sourceType: 'customer_service',
    sourceLabel: '客服信号',
    evidenceSource: '客服工单与多渠道询盘记录',
    customerPainPoint: '炎夏伞下热浪逼人（有时高达40度），顶风行走时多见普通伞架变形、折损，单手举伞极易疲劳。',
    marketSignal: '全渠道“冷感防晒”、“大风暴遮阳”降冷需求搜索权重月环比递增62%，降暑功能正成为遮阳伞新的破局点。',
    supplyChainFeasibility: '绍兴伞业集群一极供应商已研发出双层防风中空专利结构，伞底可挂载4格轻质低噪音无刷风扇，伞柄内嵌安全锂电盒。',
    estimatedValue: '切入户外工作及出行防晒女性用户，预估实现夏季新品创收800万元。',
    riskPoints: '顶置电池夏季常时间暴晒的安全防护逻辑需高度重视，外观颜值需要符合年轻用户的审美。',
    status: 'assessing',
    statusLabel: '待评估',
    owner: '王芳 (供应链主管)',
    evidenceChain: [
      { time: '2026-06-10 11:00', node: '客服日常工单报警', detail: '小红书官方号及淘系客服多渠道共收到650次“伞面风扇款什么时间上新”的催问，属于未开发流量红利。', source: 'Sales-Center-Bridge' },
      { time: '2026-06-11 16:30', node: '极简打样排摸', detail: '供应链在绍兴伞业产业带进行方案比对，确认双层隔热层厚度、抗风10级极限和超轻碳纤维材质能兼顾。', source: 'SupplyChain-Audit-Records' }
    ]
  },
  {
    id: 'OP-004',
    name: '磁吸自束线 140W 极简掌上闪充充电宝',
    sourceType: 'supply_chain',
    sourceLabel: '供应链能力',
    evidenceSource: '上游供应商新物料推介平台',
    customerPainPoint: '传统大功率移动电源厚重、附带一堆转接线，出行收纳十分杂乱且极为沉重。',
    marketSignal: '高密度轻量化充电设备需求快速上涨；上游GaN高阶磁吸排线专利解禁，提供小型超级便携充电的可能性。',
    supplyChainFeasibility: '东莞精科材料推出了第三代轻质石墨烯电池并附带自卷绕磁吸一体线接口方案，支持买断独占。',
    estimatedValue: '切入高端极客及多屏办公商务群体，全生命周期期望销量12-15万台。',
    riskPoints: '高功率下的自绕磁吸线通过3C认证和高频弯折对材质要求苛刻，后续维护损耗成本占比较高。',
    status: 'roadmap',
    statusLabel: '已进入路线',
    owner: '宋华 (新品规划主管)',
    evidenceChain: [
      { time: '2026-06-05 09:30', node: '供应商物料主动推送', detail: '东莞精科发布新物料“GaN高磁导自缠排线插头”，支持单边双工。', source: 'System-Supplier-Inbox' },
      { time: '2026-06-06 14:00', node: '竞品匹配检测', detail: '检查库中200款同类便携电源，无任何品牌采用相同规格的自束绕线方案，首发窗口期约4到6个月。', source: 'OpenClaw-Matrix-Check' }
    ]
  },
  {
    id: 'OP-005',
    name: '健康轻卡高保鲜可降解果肉囊袋果汁榨汁机',
    sourceType: 'after_sales',
    sourceLabel: '售后信号',
    evidenceSource: '消费者退换货主要驱动分析',
    customerPainPoint: '榨汁机滤网极难刷洗、极易割手，导致大部分买家在榨出一杯果汁后将其置之脑后，退货率长期居高不下。',
    marketSignal: '拼多多及天猫售后统计：全线榨汁/破壁类产品“清洗太麻烦导致退货/差评”占有总怨言退换货额度的47%。',
    supplyChainFeasibility: '配合定制的可降解“锁鲜果肉压缩袋”。榨汁时只挤压袋子，机头不直接接触果肉本身。免清彻底，随用随弃。',
    estimatedValue: '依靠耗材（专属果肉囊袋）盈利模式。预计可以降低基础榨汁机产品线差评退货率35%以上。',
    riskPoints: '一包压缩袋的价格较厚重，会推高用户的单杯榨汁总边际成本（折合3.5元/杯），需持续优化袋材料。',
    status: 'shelved',
    statusLabel: '已搁置',
    owner: '陈杰 (售后服务经理)',
    evidenceChain: [
      { time: '2026-06-04 09:12', node: '缺陷工单月度复盘', detail: '分析前三代老榨汁机售后异常数据，“因难清洗闲置”导致的负面舆情以及7天无理由退货率逼近22.5%。', source: 'Aftersales-BI-Module' },
      { time: '2026-06-05 15:30', node: '立项初论证', detail: '初定囊袋高分子柔性膜成本2元/只，受折边工艺限制MOQ要求过高。考虑暂放入搁置池，等待降本突破。', source: 'n8n-Workflow-Approve' }
    ]
  }
];

export const mockCompetitorChanges: CompetitorChange[] = [
  {
    id: 'CC-001',
    category: '智能自加热饭盒',
    name: '国外顶尖 Lunchease 推出 2.0 便携版',
    changeType: 'new_product',
    changeTypeLabel: '竞品上新',
    detail: 'Lunchease在美宣布推出2.0温温自热便携餐盒，新增APP蓝牙调节温度，售价下调至99美元，热度陡增。',
    sentimentTrend: '海外评测好评率提升至 91%，国内买手店溢价带货。',
    opportunityPoint: '国内同类品牌目前全部处于真空期。急需推出支持微波，且定价于250-300元区间的更亲民替换款。',
    sourceLink: 'https://shopee.sg/product-lunchease-v2',
    updatedTime: '10分钟前'
  },
  {
    id: 'CC-002',
    category: '游泳降噪耳机',
    name: 'Shokz 韶音游泳款在大促期全网大幅降价 25%',
    changeType: 'price',
    changeTypeLabel: '价格变动',
    detail: '韶音针对游泳旗舰款式实施罕见官降，折后进入990元价位段，清库存迹象明显，意在应对更强配置。',
    sentimentTrend: '天猫及京东销售转化猛增，但随后带来“无新意”的反馈差评，买家抱怨无法进行降噪与重度防水漏音。',
    opportunityPoint: '表明韶音正在为其下一代可降解更强防水/降噪款式清库，我方打样耳机需在4个月内完成最终认证，防患于未然。',
    sourceLink: 'https://detail.tmall.com/item.htm?id=68212133',
    updatedTime: '40分钟前'
  },
  {
    id: 'CC-003',
    category: '随身防晒风扇伞',
    name: '淘系平价大风扇暴风伞单日销量突破 25,000 把',
    changeType: 'rank',
    changeTypeLabel: '销量霸榜',
    detail: '一款杂牌防风扇伞突袭淘宝和抖音户外白领垂类推荐，凭59元极低均价瞬间占据防晒装备赛道飙升榜第一。',
    sentimentTrend: '口碑雪崩——暴雨漏水、电池发烫严重不经用、风力小到连头发都无法吹起。',
    opportunityPoint: '杂牌爆火验证了该刚性需求巨大。消费者极其期望买到质量合格、伞架专业、风速强劲并拥有品质保证的正轨国潮品牌伞。',
    sourceLink: 'https://s.taobao.com/search?q=风扇伞',
    updatedTime: '2小时前'
  },
  {
    id: 'CC-004',
    category: '140W移动电源',
    name: '安克 Anker 磁接收快充遭遇差评潮（退货率爬坡12%）',
    changeType: 'bad_review',
    changeTypeLabel: '高频差评',
    detail: '安克最新磁吸排线在重度使用后外皮破裂，多次出现短路不充电，遭到数码大V指名公开吐槽。',
    sentimentTrend: '酷安和贴吧关于“这设计不经弯”讨论置顶。',
    opportunityPoint: '上游刚解禁的超高回复性“纳米凯夫拉防折保护缠线”是我方攻克折损痛点的秘密武器，应立即采用该最新物料。',
    sourceLink: 'https://www.amazon.com/dp/B0CKANM140',
    updatedTime: '3小时前'
  }
];

export const mockFactBacktracks: FactBacktrack[] = [
  {
    id: 'FB-001',
    projectName: 'AI自适应温控智能微波速热饭盒 V1 开发项目',
    phase: '样品检测与FDA安全申请（打样阶段）',
    recentProgress: '2026-06-12 第二版改进热敏复合样块已由东莞模具厂寄出，并已同步向深圳莱茵实验室提交微波高沸材质耐受性盲测。',
    currentBlocker: '测试排期略挤。莱茵实验室因夏季高峰，盲测排期排在10天后，预估影响首轮安规获取延迟约4工作日。',
    nextMilestone: '2026-06-25 锁定大货外壳用高沸发热高分子塑料供应商，签定排他保密保障书。',
    evidenceSource: '会议纪要：[2026-06-11 协同打样推进会议.pdf]；任务管理：[Jira-TASK-992111]；交付文档签收：[EMS-77291100234]',
    importantNote: '⚠️ 本系统遵循 AI 治理边界：本回溯仅展示任务物流、实验室排班与邮件签收时间线等客观事实，不包含任何人员拖延、主管绩效评判等管理施压性评估。',
    timeline: [
      { date: '2026-06-12 16:30', action: '模具厂第二批改良高沸样试件发红完成装箱，签署顺丰物流单。', operator: '杨明 (包装设计/东莞现场配合)', docUrl: 'SF-1192837482' },
      { date: '2026-06-11 14:00', action: '产品部与莱茵盲测项目接口人王女士确定实验指标。因未付全款被系统拦截2小时，后财务补付审核通过。', operator: '张力 (运营总监)', docUrl: 'PAY-20260611002' },
      { date: '2026-06-10 10:30', action: '首次防漏气密封实充老化评测未过（负压下第8小时有渗出）。产品团队决定将气道密封阀材质更换为氟橡胶，并重改出样细节。', operator: '宋华 (研发项目负责人)', docUrl: 'TEST-LOG-REV2' },
      { date: '2026-06-08 09:00', action: '项目进入AI新品沉淀阶段，在Dify系统快速检索上游材料专利。', operator: '系统自动 (n8n触发)' }
    ]
  },
  {
    id: 'FB-002',
    projectName: '极动感游泳耳机主动降噪芯片调试',
    phase: '降噪芯片封装及壳体阻抗测试',
    recentProgress: '联调最新防水双通道降噪传感器阻抗，在5米水下模拟测试2小时成功，频响曲线偏离在0.5dB以内，达到超高标准。',
    currentBlocker: '暂无明显制约。目前正待宁波声学厂于下周一（06-15）发出的最终成型软骨挂架进行试戴测试。',
    nextMilestone: '2026-06-20 完成首批极动感30套概念样机制备，分发至10位签约游泳博主封闭式实测。',
    evidenceSource: '交付日志：[IC-Audio-Sealing-Specs.pdf] 电子合同：[宁精声学-骨传导试产协议_V2]',
    importantNote: '⚠️ 本系统遵循 AI 治理边界：不通过博主试戴反馈主观评价研发人员功过，仅如实展现盲样制备进度和客观试跑结果。',
    timeline: [
      { date: '2026-06-12 10:00', action: '芯片供应商完成抗震荡封装，实物自流水线交付顺丰。', operator: '宁波精声现场技术人员' },
      { date: '2026-06-09 11:30', action: '声学阻尼气腔在全密封注塑测试中，气压平稳。软件开发层导入专用水下隔音波段参数V0.9。', operator: '李明 (产品负责人)' }
    ]
  }
];

export const mockDepartments = [
  { name: '运营部', icon: 'Target', desc: '利用 OpenClaw 进行全网竞品、品类动态、畅销和飙升榜自动数据监测采集，生成早报并预警机会点。' },
  { name: '销售部', icon: 'TrendingUp', desc: '沉淀真实外贸与内销大客户的一线询盘信息、大额非标定制需求以及丢单成交等第一手需求数据。' },
  { name: '客服部', icon: 'MessageSquare', desc: '监听高频在线咨询、投诉意向、未被满足的痛点与高频词云反馈，沉淀标准的潜在服务上行线索。' },
  { name: '售后部', icon: 'LifeBuoy', desc: '归纳退换货底层主因、破损率分析、产品改良缺陷和高频差评聚类（如：材料易断裂、清洗繁琐）。' },
  { name: '供应链', icon: 'Layers', desc: '同步汇总上游供应商的核心技术解禁、新推方案、专利释放、打样开模极限时效以及最优MOQ成本。' },
  { name: '产品负责人', icon: 'Cpu', desc: '结合多线回传的核心证据链信息，人工一键确认推进机会，迅速生成并细化PRD草案与路线。' },
  { name: '管理层', icon: 'TrendingUp', desc: '全局看新品机会流转率、新品利润潜力，快速通过安全白盒调取项目纯客观的事实回溯时间轴。' },
  { name: 'IT/AI推进岗', icon: 'ShieldCheck', desc: '负责治理逻辑及权限网关护栏，搭建 Dify 等机器人、编写 n8n 触发定时、处理隐私脱敏与监控。' }
];

export const mockExpectedGains = [
  { title: '运营竞品整理', gain: '节省 50% - 70%', detail: '无人工搜集流程，OpenClaw 全时监控与聚合', rate: 70 },
  { title: '竞品资料查询', gain: '减少 60% 以上', detail: '基于 Dify 矢量知识库一键调取与横向比对', rate: 65 },
  { title: '销售反馈归类', gain: '节省 30% - 50%', detail: '自然语言询盘邮件自动提炼与格式化录入', rate: 50 },
  { title: '客服问题沉淀', gain: '节省 30% - 60%', detail: '海量淘系、抖音、拼多多客服高频词自动提炼', rate: 60 },
  { title: '售后问题分析', gain: '节省 40% - 60%', detail: '差评工单根因自动识别与聚类归档关联', rate: 55 },
  { title: '供应商资料查询', gain: '节省 30% - 50%', detail: '供应商多版本Excel白盒对话，极速查找材料MOQ', rate: 45 },
  { title: '会议纪要整理', gain: '节省 40% - 60%', detail: 'AI 提取核心决议、责任链与关联证据', rate: 60 },
  { title: '项目同步沟通', gain: '减少 30% - 50%', detail: '基于项目事实回溯模块，打破跨部门的信息不对称', rate: 48 },
  { title: '新品机会整理', gain: '节省 40% - 60%', detail: '多重弱信号自主凝练出结构化新品机会草稿', rate: 58 }
];

export const mockCoreDataObjects = [
  { name: 'competitor_product', desc: '竞品档案：型号、功能、定价、渠道、核心痛点' },
  { name: 'market_signal', desc: '市场高阶信号：热词权重、美亚飙升榜、冷感降温等趋势' },
  { name: 'customer_feedback', desc: '高频客服咨询、新品期待、非标要求提问' },
  { name: 'service_question', desc: '客服系统拦截高频核心问题聚类及标准回复词。' },
  { name: 'after_sales_issue', desc: '售后退换货根因标签：质量痛点、材料老化、设计繁琐' },
  { name: 'supplier_capability', desc: '供应商工艺、核心开模资质、极限制、首发周期' },
  { name: 'opportunity', desc: 'AI 智能新品机会：混编证据链、可行性评分与价值' },
  { name: 'product_requirement', desc: '产品需求方案/PRD草案：核心功能、定位、定价、打样表' },
  { name: 'roadmap_item', desc: '规划路线条目：阶段状态、期望发布、各期甘特坐标' },
  { name: 'meeting_record', desc: '协同决策会议纯文本记述、决议提取与指派日志' },
  { name: 'decision_record', desc: '机会池状态改变的审核链日志（谁确认、谁搁置）' },
  { name: 'project_status', desc: '物理项目客观节点、测试安规延时记录' },
  { name: 'evidence', desc: '绑定至机会的权威多方证据：包含Excel单据、照片与PDF文件' },
  { name: 'review_record', desc: '复盘历史成功/搁置的系统分析记录，沉淀至长期大模型知识库' }
];
