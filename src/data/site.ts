export interface NavItem {
  label: string
  to: string
  badge?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: '实时价格', to: '/pricing' },
  { label: '模型广场', to: '/models' },
  { label: '训练场', to: '/playground' },
  { label: 'API 文档', to: '/docs' },
  { label: '企业解决方案', to: '/enterprise' },
  { label: '控制台', to: '/dashboard' },
  { label: '测智', to: '/pelican-benchmark' },
  { label: '下载客户端', to: '/download', badge: '免安装配置' },
]

export const PROTOCOLS = [
  { id: 'openai', label: 'OpenAI 协议', path: '/v1', host: 'api.teamorouter.com' },
  { id: 'anthropic', label: 'Anthropic 协议', path: '', host: 'api.teamorouter.com' },
  { id: 'gemini', label: 'Google 协议', path: '', host: 'api.teamorouter.com' },
  { id: 'typesafe', label: 'TypeSafe 协议（Jev）', path: '/v1/systemone', host: 'api.teamorouter.com' },
  { id: 'midjourney', label: 'MJ 任务协议', path: '', host: 'api.teamorouter.com' },
] as const

export type ProtocolId = (typeof PROTOCOLS)[number]['id']

export const HERO_CAPABILITIES = [
  '智能调度',
  '提示缓存',
  '自动兜底',
  '一张账单',
  '消费追踪',
  '绝不降级',
]

export const HERO_TRUST = '已有 100,000+ 开发团队与独立开发者在用'

export const STATS = [
  { value: '1.95T+', label: '昨日路由 tokens' },
  { value: '>99%', label: '提示缓存命中率' },
  { value: '99.98%', label: '路由 SLA' },
  { value: '小时级', label: '新模型支持速度' },
]

export const FEATURES = [
  {
    key: 'price',
    eyebrow: '价格 · PRICE',
    value: '1折',
    body: '2000+ 供应商实时竞价 & 质量监控，让每次请求打出极致折扣——全模型实时竞价数据首页透明可见。',
  },
  {
    key: 'latency',
    eyebrow: '延迟 · FIRST TOKEN',
    value: '2.4s',
    body: '请求延迟、推理速度打平官方——来自全网生产流量实测，慢速渠道分钟级封禁，实时数据首页可见。',
  },
  {
    key: 'uptime',
    eyebrow: '可用性 · UPTIME',
    value: '99.98%',
    body: '独家 Harness Routing 技术，生产级 SLA + Cache 率保障：多通道故障自动切换、7x24 服务不中断。',
  },
] as const

export const WHY_US = [
  {
    title: '模型不降级',
    body: '模型请求直达已验证上游，绝不静默替换或降级，支持请求级真伪验证。',
  },
  {
    title: '数据隐私',
    body: 'Prompt 与结果只用于路由、计量、计费与技术支持，绝不训练、绝不出售。',
  },
  {
    title: '消费可追踪',
    body: '可控制团队预算与路由策略，账单逐条可查，企业客户 1 对 1 服务。',
  },
] as const

export const PRICE_ORIGIN = [
  {
    title: '供应商竞价网络',
    body: '海量模型供应商入驻，平台严苛把关质量，帮您打掉信息差。',
  },
  {
    title: '规模化采购',
    body: '与已验证的供应商签企业级用量承诺，确保拿到市场最低价。',
  },
  {
    title: 'TeamoRouter 平台补贴',
    body: '多家头部基金押注，回馈用户，大额补贴进行中。',
  },
] as const

export const ROUTE_TIERS = [
  { label: '价格', value: '低至官方原价 1 折' },
  { label: '延迟', value: '始终丝滑，媲美原厂直连' },
  { label: '适用', value: '效率敏感的场景，如生产环境 / 在线业务、企业办公 / 产品研发团队使用等' },
  { label: '保障', value: '多级容灾，最大化使用效率' },
] as const

export const FAQS = [
  {
    q: 'TeamoRouter 是做什么的？',
    a: 'TeamoRouter 是统一的多模型 API 平台。可以提供 Claude、GPT、Gemini 等主流对话、生图与视频模型服务，自动完成多渠道路由调度与统一结算，无需逐家注册和重复充值。',
  },
  {
    q: '兼容哪些主流模型协议？',
    a: '同时兼容 OpenAI、Anthropic 及 Google 等原生协议，可直接配合官方 SDK、Claude Code、Codex、OpenCode 等主流开发工具使用，无需改动业务代码。',
  },
  {
    q: '价格比官方低这么多，模型效果会打折吗？',
    a: '不会。TeamoRouter 提供与官方一致的原版模型能力，绝不降级替换，您可随时通过「鹈鹕测智」查看各模型实测表现。价格优势源于规模化资源采购与智能调度带来的综合成本下降，各模型折扣随上游成本实时更新。',
  },
  {
    q: '我的数据会被拿去训练模型吗？',
    a: 'TeamoRouter 平台本身绝不将用户数据用于模型训练或对外出售。上游推理环节遵循您所选模型厂商各自的 API 隐私政策；如业务对数据零留存有严格合规要求，欢迎联系我们获取企业级专属方案。',
  },
  {
    q: '额度会过期吗？',
    a: '不会过期。采用按量付费模式，无需订阅套餐，余额长期有效，随用随充。',
  },
] as const

export const LIVE_VENDOR_TABS = [
  '精选',
  'OpenAI',
  'Anthropic',
  'Google',
  'DeepSeek',
  'Moonshot',
  'Xai',
  'TypeSafe',
  'Qwen',
  'GLM',
  'Bytedance',
  'Midjourney',
  'Minimax',
  'Tencent',
  'Xiaomi',
] as const

export const FOOTER_GROUPS = [
  {
    title: '产品',
    links: [
      { label: '定价', to: '/pricing' },
      { label: '下载客户端', to: '/download' },
      { label: '模型排行榜', to: '/rankings' },
      { label: '免费模型', to: '/free-models' },
      { label: '实时折扣', to: '/#live' },
      { label: '训练场', to: '/playground' },
      { label: '控制台', to: '/dashboard' },
    ],
  },
  {
    title: '资源',
    links: [
      { label: '接入 Agent', to: '/docs' },
      { label: 'API 文档', to: '/docs' },
      { label: '常见问题', to: '/facts' },
      { label: '邀请返现', to: '/share' },
    ],
  },
  {
    title: '公司',
    links: [
      { label: '关于 TeamoRouter', to: '/about' },
      { label: '博客', to: '/blogs' },
      { label: '企业解决方案', to: '/enterprise' },
      { label: '视频生成 API', to: '/video-api' },
      { label: '隐私政策', to: '/privacy' },
    ],
  },
  {
    title: '企业解决方案',
    links: [
      { label: 'AI 短剧', to: '/solutions/short-drama-script' },
      { label: 'AI 跨境电商', to: '/solutions/product-image' },
      { label: 'AI 艺术创作', to: '/solutions/creative-platform' },
      { label: 'AI 漫剧', to: '/solutions/comic-production' },
      { label: '多模型 Agent 接入', to: '/solutions/multi-model-agent' },
      { label: 'AI 游戏制作', to: '/solutions/game-narrative' },
    ],
  },
] as const

export const HOT_MODELS = [
  'Gemini 4 Neon',
  'Gemini 4 Carbon',
  'Claude Fable 5.2',
  'Claude Opus 5.5',
  'GPT-6.2 Sol',
  'GPT-6.2 Astra',
  'DeepSeek V4.1 Flash 1017',
]

export const SOCIALS = [
  { label: 'X', href: 'https://x.com/teamo_agent' },
  { label: 'Discord', href: 'https://discord.gg/hCGUu6ZsBg' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/teamoteam/posts/?feedView=all' },
  { label: 'YouTube', href: 'https://www.youtube.com/@Teamo-Agent' },
]
