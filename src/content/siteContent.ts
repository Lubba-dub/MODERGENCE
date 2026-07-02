export const navItems = [
  { id: "hero", label: "首页" },
  { id: "question", label: "简介" },
  { id: "projects", label: "项目" },
  { id: "chain", label: "流程" },
  { id: "manifesto", label: "主张" },
  { id: "contact", label: "联系" },
];

export const brandData = {
  companyCn: "北京模元涌现科技有限公司",
  companyEn: "MODERGENCE",
  domain: "www.modergence.com",
  heroBadge: "AI 设计制造 · 手工艺数字存证",
  heroTitle: "让数字设计进入实体世界，让手工艺拥有可信记忆。",
  heroDescription:
    "MODERGENCE 围绕两个方向展开：PLINK 连接 AI 设计、3D 打印与实体制造，MUDDHAS 将 NFC、AI 器灵与链上记录带入手工艺。我们关注作品如何被制造，也关注它如何被记住。",
  heroQuestion: "两条路径，共同指向真实、来源与长期价值。",
};

export const projectDirections = [
  {
    id: "plink",
    eyebrow: "方向 01",
    title: "PLINK",
    titleLabel: "AI 驱动设计与 3D 打印网络",
    summary:
      "连接 AI 设计、3D 打印与协同制造，让创意更顺畅地走向实体交付。",
    bullets: [
      "把模糊需求转译成可制造、可流转的数字方案",
      "把设计、制造、履约与价值锚定组织成同一条链路",
      "让每一次个性化生产拥有可追踪的来源与协作记录",
    ],
    path: "/projects/plink",
    teaser: "进入详情",
    clients: ["品牌方", "创作者团队", "独立工作室"],
    cooperation: "需求梳理、设计协同、打样验证、生产交付",
    deliverables: "设计方案、制造文件、样件、生产协作流程",
    detailHero:
      "PLINK 连接 AI 设计、3D 打印与制造协作，让数字构想更快抵达实体结果。",
    detailIntro:
      "PLINK 不是单一工具，而是一条从需求、设计到打样与制造的连续路径。对于需要快速推进实体化的项目，它更像连接创意与制造资源的接口。",
    detailSections: [
      {
        title: "适合怎样的项目",
        body: "适用于需要将数字创意、定制设计或内容衍生转化为实体成果的品牌项目、创作者计划与实验性产品。",
      },
      {
        title: "协作如何展开",
        body: "通常从想法梳理与约束确认开始，再进入设计协同、样件验证与制造推进，把创意表达与生产现实串联起来。",
      },
      {
        title: "结果会是什么",
        body: "形成可落地的设计资产、制造路径与样件结果，同时保留来源、版本与协作记录，便于后续迭代与流转。",
      },
    ],
    accent: "from-cyan-300/60 via-sky-400/20 to-transparent",
    code: "PLINK",
  },
  {
    id: "muddhas",
    eyebrow: "方向 02",
    title: "MUDDHAS",
    titleLabel: "NFC 手工艺与 AI 器灵",
    summary:
      "为手工艺植入 NFC、AI 器灵与真实性账本，让器物成为可被阅读的叙事界面。",
    bullets: [
      "把器物从静态物件升级为可交互的故事载体",
      "把制作过程、出处与版本信息写入不可篡改账本",
      "让收藏、赠与与流通建立在真实叙事而非抽象标签之上",
    ],
    path: "/projects/muddhas",
    teaser: "进入详情",
    clients: ["匠人品牌", "手作项目", "文化内容机构"],
    cooperation: "身份设计、NFC 植入、叙事整理、链上记录",
    deliverables: "器物身份页、NFC 交互方案、真实性记录、故事内容结构",
    detailHero:
      "MUDDHAS 让手工艺拥有 NFC 身份、AI 器灵与链上记录，使器物成为可被阅读与再次讲述的载体。",
    detailIntro:
      "MUDDHAS 关注的不是简单上链，而是如何让作品的出处、故事、制作过程与流转信息被更自然地承载在器物周围。",
    detailSections: [
      {
        title: "适合怎样的作品",
        body: "适用于有明确匠人背景、工艺过程、文化语境或收藏价值的作品，希望为器物建立更完整的数字身份与叙事界面。",
      },
      {
        title: "协作如何展开",
        body: "从作品信息梳理、故事结构整理与身份逻辑开始，再进入 NFC 嵌入、数字入口设计与链上记录配置。",
      },
      {
        title: "结果会是什么",
        body: "作品会获得可读取的身份入口、可长期保留的真实性记录，以及更适合传播、收藏与延展的叙事结构。",
      },
    ],
    accent: "from-amber-200/70 via-yellow-300/15 to-transparent",
    code: "MUDDHAS",
  },
];

export const valueChain = [
  {
    id: "prompt",
    label: "01",
    title: "需求进入系统",
    description: "想法、风格、叙事与实体目标被整理为可执行的起点。",
  },
  {
    id: "co-create",
    label: "02",
    title: "AI 协同生成",
    description: "AI 协助把设计语言、制造参数和故事结构转化为可执行方案。",
  },
  {
    id: "materialize",
    label: "03",
    title: "实体制造或嵌入",
    description: "3D 打印完成物理落地，或为手工艺植入 NFC 与数字入口。",
  },
  {
    id: "anchor",
    label: "04",
    title: "上链锚定真实性",
    description: "关键创作信息、版本与来源写入账本，形成可信的价值锚点。",
  },
  {
    id: "circulate",
    label: "05",
    title: "进入流转与记忆",
    description: "物品不只被拥有，也被理解、验证、传播与再叙述。",
  },
];

export const manifestoPoints = [
  "我们将 AI 视为创意与制造之间的协同工具，而不是对人的替代。",
  "我们相信实体作品的价值，来自设计、工艺、来源与被长期记住的能力。",
  "我们关注效率，也关注真实性如何被保存、验证与传递。",
];

export const signalCards = [
  {
    title: "PLINK / 从设计到制造",
    body: "把屏幕中的想法组织成可制造、可交付、可追踪的实体结果。",
  },
  {
    title: "MUDDHAS / 从器物到叙事",
    body: "把工艺背后的故事、出处与历程写入可验证、可被再次感知的长期记忆。",
  },
  {
    title: "MODERGENCE / 从效率到价值",
    body: "在机器生成时代，重新理解手艺、叙事、来源与人类参与的价值。",  
  },
];

export const contactChannels = [
  {
    label: "官网入口",
    value: "www.modergence.com",
    href: "https://www.modergence.com",
  },
  {
    label: "小红书",
    value: "模元涌现科技",
    href: "",
  },
  {
    label: "商务邮箱",
    value: "筹备中",
    href: "",
  },
];

export const footerNote =
  "连接 AI 设计、实体制造与真实性记录，探索数字创意如何成为可信的实体作品。";
