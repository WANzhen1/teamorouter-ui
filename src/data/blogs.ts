// Generated from teamorouter.com/blogs (2026-12-05). Do not edit by hand.
export interface BlogPost {
  slug: string
  title: string
  summary: string
  date: string
}

export const BLOG_POSTS: BlogPost[] = [
  {
    "slug": "gemini-api-provider-guide",
    "title": "Gemini 中转站怎么选（2026）：国内直连 Gemini 4 API 避坑五条自查与官方价格对比",
    "summary": "国内怎么稳定调用 Gemini 4（Neon / Hydrogen / Carbon / Argon）API？对比官方直连、拼车号池、小中转站与多路直连网关四种方案，给出五条协议与缓存自查清单，支持支付宝/微信按量付费与 Antigravity / Gemini CLI 一键接入。",
    "date": "2026-12-04"
  },
  {
    "slug": "official-domains",
    "title": "关于 TeamoRouter 官方网站及服务渠道的说明：认准 teamorouter.com，谨防仿冒网站",
    "summary": "近期出现仿冒 TeamoRouter 的网站。TeamoRouter 官方网站为 teamorouter.com，API 地址为 api.teamorouter.com。apitokenrouter.com、teamorouter.cyou 均非 TeamoRouter 运营。",
    "date": "2026-11-26"
  },
  {
    "slug": "openrouter-alternatives-compared",
    "title": "OpenRouter 替代方案横评：9 个选择逐项对比（2026）",
    "summary": "OpenRouter 的主要替代方案放在一起比：Vercel AI Gateway、LiteLLM、Portkey、Requesty、Cloudflare AI Gateway、Helicone、Together AI 和 TeamoRouter。手续费、计费方式、能否自建、模型数量和各自适合谁，每条事实都链到对方官网。",
    "date": "2026-11-25"
  },
  {
    "slug": "claude-opus-5-6",
    "title": "Claude Opus 5.6 爆料汇总：测试线索、现役 Claude 成本对比与接入配置",
    "summary": "梳理 X 社区流传的 Claude Opus 5.6 灰度测试与早期产物线索，对照 Anthropic 现役 Claude 全系 20 万 token 编码会话成本，并给出 Claude Code 与 SDK 复制即用配置。",
    "date": "2026-11-24"
  },
  {
    "slug": "gpt-6-astra-codex-proxy-config",
    "title": "GPT-6 Astra 怎么在 Codex 里配置代理接入（国内免翻墙）",
    "summary": "GPT-6 Astra（OpenAI 下一代旗舰）已上线，如何在 Codex 里配置代理接入、解决国内无法访问与 request timed out，附 OpenAI 兼容 base_url / api_key / model 配置方法，以及 TeamoRouter 免翻墙直连方案。",
    "date": "2026-11-24"
  },
  {
    "slug": "glm-5-4",
    "title": "GLM-5.4 API 与工具接入指南：价格实算、Claude Code / Codex 配置与选型对比",
    "summary": "智谱 GLM-5.4（glm-5.4）保持与 GLM-5.3 相同的官方牌价（$1.40 / $4.40、缓存读 $0.26）与 1M 上下文，新增原生图像输入并强化编程能力。含真实 20 万 token 编码会话成本对比、Claude Code / Codex 复制即用配置与选型建议。",
    "date": "2026-11-23"
  },
  {
    "slug": "gestalt-ai-model",
    "title": "Gestalt 是什么模型？谁做的、什么时候发布、目前已知的信息",
    "summary": "Gestalt 是一个匿名模型，在 Contra Labs 的 Frontier Design 设计评测榜上排第一，超过了 Claude Fable 5.2 和人类设计师。目前没有哪家公司认领，也没有公开 API、价格和发布时间。已知什么、还不知道什么，以及榜单上紧随其后、现在就能用的模型。",
    "date": "2026-11-20"
  },
  {
    "slug": "gemini-4-claude-code",
    "title": "Claude Code 怎么用 Gemini 4：Hydrogen、Carbon、Argon 一个 Key 接入，不用谷歌账号",
    "summary": "用 TeamoRouter 让 Claude Code 跑在 Gemini 4 Hydrogen、Carbon 或 Argon 上：要设哪几个环境变量、sonnet / opus / haiku 分别指向哪个模型、官方价（Hydrogen 每百万 token 输入 $1.50、输出 $7.50）、哪些地方要注意。不需要谷歌账号，也不需要 Anthropic 账号。",
    "date": "2026-11-18"
  },
  {
    "slug": "gemini-4-vs-claude",
    "title": "Gemini 4 和 Claude 怎么选：Hydrogen、Carbon 对比 Opus 5.5、Sonnet 5.5、Haiku 5.5（评分、速度、每题花费）",
    "summary": "第三方 Artificial Analysis 智能指数上，Gemini 4 Carbon（60）和 Claude Opus 5.5（59）打平，11 月 30 日前每道题花费只有 Opus 的一半左右；Gemini 4 Hydrogen（54）和 Claude Sonnet 5.5（55）打平，每道题花费约为三分之一，出第一个回答也快得多。官方价、第三方数据，以及一个 Key 怎么两边都调。",
    "date": "2026-11-18"
  },
  {
    "slug": "gemini-api-429-resource-exhausted",
    "title": "Gemini API 报 429 RESOURCE_EXHAUSTED 怎么办：是哪个限额、为什么换 Key 没用",
    "summary": "Gemini API 返回 429 RESOURCE_EXHAUSTED「You exceeded your current quota」？先分清是每分钟限额、每天配额还是按花费限流，再对症处理；限额按项目算，换新 Key 没用。附 Gemini 4 为什么容易撞上 10 分钟 $10 的上限。",
    "date": "2026-11-18"
  },
  {
    "slug": "gpt-6-2-astra",
    "title": "GPT-6.2 Astra 发布了吗？已上线，官方价 $8 / $40，怎么在 Codex 里用",
    "summary": "GPT-6.2 Astra 已经上线，OpenAI 官方价是每百万 token 输入 $8、输出 $40，比 GPT-6 Astra 的 $10 / $50 便宜。gpt-6.2-astra 现在就能在 TeamoRouter 上用现有的 Key 调，上下文 1M token。本文讲价格、和 6 Astra 的差别，以及 Codex 和 Claude Code 怎么配。",
    "date": "2026-11-18"
  },
  {
    "slug": "gpt-6-2-sol",
    "title": "GPT-6.2 Sol 已上线：官方价 $2 / $10，怎么在 Codex 里用",
    "summary": "GPT-6.2 Sol 已经在 TeamoRouter 上线，用现有的 Key 就能调 gpt-6.2-sol。OpenAI 官方价是每百万 token 输入 $2、输出 $10，是 GPT-6.2 Astra 的四分之一，上下文 1M token。本文讲价格、怎么在 Codex 和 SDK 里配，以及什么活该用 Sol、什么活该用 Astra。",
    "date": "2026-11-18"
  },
  {
    "slug": "switch-gpt-6-astra-to-gpt-6-2",
    "title": "GPT-6.2 怎么切：Codex、OpenAI SDK、Claude Code 从 GPT-6 Astra 换过去（2026）",
    "summary": "GPT-6.2 Astra 和 Sol 都已在 TeamoRouter 上线，用现有的 Key 就能调。在 Codex、OpenAI SDK、Claude Code 里一般只改一处模型名就能切过去。本文讲每个工具改哪一行、切过去之前先跑哪个任务验证，以及新 ID 调不通时怎么自动回退到 GPT-6 Astra。",
    "date": "2026-11-18"
  },
  {
    "slug": "hermes-agent-gemini-4",
    "title": "在 Hermes Agent 里用 Gemini 4：一个 API Key 接入 Hydrogen、Carbon 和 Argon",
    "summary": "Hermes Agent 是 OpenRouter 上调用 Gemini 4 最多的应用之一。怎么通过 TeamoRouter 把 gemini-4-hydrogen、gemini-4-carbon、gemini-4-argon 当作自定义 OpenAI 兼容接口接进 Hermes Agent：hermes model 向导、config.yaml、用 /model 切换模型，以及和谷歌原生接口有什么不同。",
    "date": "2026-11-18"
  },
  {
    "slug": "gemini-4-vs-gpt-6-1",
    "title": "Gemini 4 和 GPT-6.1 怎么选：Hydrogen、Carbon 对比 Sol、Terra、Astra（价格、速度、第三方评分）",
    "summary": "第三方 Artificial Analysis 智能指数上，Gemini 4 Carbon 得 60 分，高过 GPT-6 Astra 的 57 分，11 月 30 日前 token 单价只有 Astra 的五分之一；Gemini 4 Hydrogen 和 GPT-6.1 Sol 基本打平（54 比 55），输出速度快 3.5 倍。但 Gemini 思考 token 用得多，按每个任务算 GPT-6.1 更省。官方价、第三方数据，以及同一个 Key 怎么切换。",
    "date": "2026-11-17"
  },
  {
    "slug": "gemini-4-vs-kimi-qwen-deepseek",
    "title": "Gemini 4 和国产大模型比怎么样：对比 Kimi K3.1 Pro、Qwen4 Max、DeepSeek V4 Pro、GLM-5.3、豆包（评分、速度、价格）",
    "summary": "第三方 Artificial Analysis 智能指数上，Gemini 4 Hydrogen 得 54 分，高过所有国产旗舰（Kimi K3.1 Pro 46、Qwen4 Max 43、GLM-5.3 32、DeepSeek V4 Pro 23），每道题比 Kimi K3.1 Pro 还便宜，输出速度快 3~5.5 倍。DeepSeek V4 Pro 和 MiniMax-M3 每道题便宜一半左右，但分数低很多。豆包没被收录。官方价、第三方数据，一个 Key 全都能调。",
    "date": "2026-11-17"
  },
  {
    "slug": "chuhai-info-platform-cost",
    "title": "做出海信息聚合，AI 成本怎么从每月 $1,200 降到 $400：三层用三个模型",
    "summary": "做海外资讯聚合的团队，成本大头不是单价而是三件事：卡的拒付、预充值的钱分散躺着、换模型要重配。这篇讲清怎么按「初筛 / 精读 / 长文档」三层各挑最便宜的模型，一个 Key 全接，附可直接跑的 Python 和价格对照表。",
    "date": "2026-11-17"
  },
  {
    "slug": "chuhai-comic-drama-cost",
    "title": "做出海漫剧，AI 花在刀刃上的钱只有两成：翻译用便宜模型，好模型留给剧本",
    "summary": "漫剧团队的成本结构里，翻译和批量出图占大头，但这两类活最不该用旗舰模型。这篇拆开讲：哪些环节该用 AI、每层用哪个模型、翻译这活换便宜模型质量差多少，附完整 Python 和价格对照。",
    "date": "2026-11-17"
  },
  {
    "slug": "cheapest-chinese-llm-api-2026",
    "title": "最便宜的大模型 API 怎么选：DeepSeek V4.1 Flash、Qwen Flash、GLM-5.3-Flash、MiniMax、MiMo、豆包 Lite 价格对比（2026 年 11 月）",
    "summary": "国产便宜档大模型 API 官方价一张表：Qwen3.7 Flash 每百万 token ¥0.2 / ¥0.8 最便宜；Qwen3.8 Flash、豆包 Seed 2.1 Lite、GLM-5.3-Flash 约 $0.11 / $0.39；DeepSeek V4.1 Flash 闲时 $0.15 / $0.60、缓存命中只要 $0.003。按 1 亿输入 + 1000 万输出算每月花多少，缓存多的 Agent 选谁，一个 Key 全都能调。",
    "date": "2026-11-17"
  },
  {
    "slug": "chuhai-ai-cost-case",
    "title": "出海团队怎么把 AI 成本压到三分之一：一个 Key 接 78 个文本模型，不用海外信用卡",
    "summary": "做出海内容的团队常见的三个卡点：海外信用卡被拒、三个后台分开充钱、换模型要重配。这篇讲清怎么用一个 Key 接 78 个文本模型 + 13 个图像模型，只改一行 base_url，支付宝充值 $5 起。含完整 Python 示例和各模型官方价与我们的实时价对照。",
    "date": "2026-11-17"
  },
  {
    "slug": "ai-drama-script-review-checklist",
    "title": "AI 写完的短剧剧本怎么审？从人物动机到可拍性的检查表",
    "summary": "用一份故意放入错误的短剧样稿，演示人物动机、因果、知情范围、道具、节奏和可拍性审查，附问题单格式与可复制的 AI 审稿提示词。",
    "date": "2026-11-16"
  },
  {
    "slug": "ai-drama-continuity-guide",
    "title": "AI 写长篇短剧总是前后矛盾？用人物档案、时间线和分集状态表控制连续性",
    "summary": "拆解 AI 连载短剧的人设漂移、时间冲突和道具错误，用原创故事演示人物知情范围、分集状态表、事实版本及改稿后的连续性复核。",
    "date": "2026-11-16"
  },
  {
    "slug": "ai-motion-comic-script-guide",
    "title": "AI 漫剧剧本怎么写？把旁白、对白和画面指令分开交付",
    "summary": "用原创场景演示 AI 漫剧脚本格式，将画面、旁白、对白、音效和运动分层，附可复制提示词、素材命名方法与试剪验收清单。",
    "date": "2026-11-16"
  },
  {
    "slug": "ai-drama-script-to-storyboard",
    "title": "AI 短剧剧本怎么转成分镜？从一场戏拆出镜号、景别和画面提示词",
    "summary": "用一场原创悬疑戏演示 AI 剧本转分镜，给出镜号、景别、动作、声音和画面提示词的对照表，说明参考图、道具状态与镜头衔接如何交付。",
    "date": "2026-11-16"
  },
  {
    "slug": "ai-drama-script-generation-cost",
    "title": "用 AI 生成短剧剧本要花多少钱？把初稿、改稿和重试成本算清楚",
    "summary": "用一份假设的 60 集短剧调用预算演示 token 费用计算，分别记录大纲、初稿、改稿和重试，附 Claude、GPT 企业报价快照与预算记录表。",
    "date": "2026-11-16"
  },
  {
    "slug": "ai-short-drama-script-guide",
    "title": "AI 怎么写短剧剧本？从故事大纲到分集脚本的完整教程",
    "summary": "用一个原创悬疑故事，演示如何借助 AI 完成人物设定、分集大纲和单集剧本，附可复制提示词与改稿方法，适合初次尝试和工作室试稿。",
    "date": "2026-11-14"
  },
  {
    "slug": "ai-drama-prompt-templates",
    "title": "AI 短剧剧本提示词怎么写？附大纲、人设、对白、反转模板",
    "summary": "提供可直接改填的短剧大纲、人设、单集正文、对白与反转提示词，说明每套模板需要哪些输入，以及拿到结果后如何继续修改。",
    "date": "2026-11-14"
  },
  {
    "slug": "ai-drama-model-selection",
    "title": "Claude、GPT、Gemini、DeepSeek，哪个更适合写短剧剧本？",
    "summary": "比较写短剧模型时该看哪些指标？本文提供同题试稿、连续性检查和成本记录办法，帮助编剧与工作室按自己的题材选模型，不靠泛化排名。",
    "date": "2026-11-14"
  },
  {
    "slug": "novel-to-short-drama-ai-workflow",
    "title": "如何用 AI 把小说改成短剧剧本？从章节拆解到分集改编实操",
    "summary": "用原创文本演示小说转短剧的事件提取、内心戏改写与分集设计，附改编提示词和对照表，帮助团队减少逐章照搬与情节断裂。",
    "date": "2026-11-14"
  },
  {
    "slug": "ai-drama-script-api-workflow",
    "title": "短剧工作室如何用 API 批量生成剧本？从任务拆分到审核交付",
    "summary": "为短剧工作室拆解剧本 API 工作流，覆盖任务输入、结构化输出、失败处理、版本记录和人工审核，附单集调用示例与批量任务设计方法。",
    "date": "2026-11-14"
  },
  {
    "slug": "drex-max-api",
    "title": "Drex Max 发布了：drex-max 的模型 ID、价格情况和怎么调用",
    "summary": "NACE AI 公开了 Drex 家族四款开放决策模型，27B 的 Max 版对应 drex-max。它不做逐 token 生成，而是返回选项上的概率分布，典型请求 183 毫秒，权重和代码全部开源。这次没有公布 API 价格，也没有托管 API，上下文窗口同样没给。TeamoRouter 上还没上架，上线后同一个 Key 换模型 ID 就能调。",
    "date": "2026-11-13"
  },
  {
    "slug": "drex-max-access",
    "title": "Drex Max 国内怎么用：没有官方账号、没有海外信用卡，现在能做什么",
    "summary": "NACE AI 公开了 Drex Max（drex-max），是 Drex 家族四款开放决策模型里的 27B 版本，论文 2026 年 11 月 5 日提交、11 月 9 日更新到 v2。这次没有官方托管 API，发布材料里也没有价格、免费额度和上下文窗口，所以不存在注册官方账号或绑海外卡的流程。国内和俄罗斯用户现在只有两条路：自己跑开源权重，或者等 TeamoRouter 上架。",
    "date": "2026-11-13"
  },
  {
    "slug": "drex-max-comparison",
    "title": "Drex 四款怎么选：Max 和 8B、9B、35B 的差别",
    "summary": "NACE AI 的 Drex 一次放出四个开放决策模型：8B（DLM）、9B（v1.5）、35B 总参数 / 3B 激活（v2.0）和 27B 的 Max（`drex-max`）。发布材料没有公布任何一款的 API 价格和上下文窗口，跑分和视觉微调也只有 Max 有。按规模、能处理什么任务、要不要看图来选，以及为什么版本号不代表强弱。",
    "date": "2026-11-13"
  },
  {
    "slug": "gemini-4-hydrogen-api",
    "title": "Gemini 4 Hydrogen API 发布了：gemini-4-hydrogen 的价格、四个思考档和怎么调用",
    "summary": "谷歌 2026 年 11 月 12 日在 Gemini API 正式发布 Gemini 4 Hydrogen（gemini-4-hydrogen），官方价每百万 token 输入 $1.50、输出 $7.50，有免费层，上下文 100 万 token，新增 xhigh 思考档。谷歌把它定位成 Gemini 3.8 Flash 的升级替代。TeamoRouter 上已经上线，现在就可以用 gemini-4-hydrogen 调用。",
    "date": "2026-11-13"
  },
  {
    "slug": "gemini-4-hydrogen-access",
    "title": "Gemini 4 Hydrogen 国内怎么用：没有谷歌账号、没有信用卡，现在能做什么",
    "summary": "Gemini 4 Hydrogen（gemini-4-hydrogen）2026 年 11 月 12 日在 Gemini API 发布，官方价每百万 token 输入 $1.50、输出 $7.50，有免费层。谷歌的可用地区列表里没有中国大陆和香港，官方还要求能访问 Google 的网络。国内和俄罗斯用户现在能怎么用、要准备什么。",
    "date": "2026-11-13"
  },
  {
    "slug": "gemini-4-hydrogen-vs-carbon-argon",
    "title": "Gemini 4 Hydrogen、Carbon、Argon 怎么选：价格、能力和该用哪个",
    "summary": "Gemini 4 Hydrogen（gemini-4-hydrogen）2026 年 11 月 12 日发布，官方价 $1.50 / $7.50，比 Carbon、Argon 便宜一档，谷歌说它是 Gemini 3.8 Flash 的替代。三个模型都是 100 万上下文、同一套工具，区别在每轮花多少思考 token。按价格、延迟、任务难度怎么选。",
    "date": "2026-11-13"
  },
  {
    "slug": "inkling-2-small-api",
    "title": "Inkling 2 Small API 发布了：模型 ID、Tinker 价格和两种调用方式",
    "summary": "Thinking Machines Lab 2026 年 11 月 5 日发布 Inkling 2 Small，模型 ID 是 inkling-2-small：594B 总参数、17B 激活的稀疏 MoE，1M 上下文，文字和图片输入。Tinker 上每百万 token 输入 $0.30、输出 $1.00，目前只在这一家提供，权重计划在安全测试后以 Apache 2.0 放出。TeamoRouter 上还没有，上线后同一个 Key 换模型 ID 就行。",
    "date": "2026-11-13"
  },
  {
    "slug": "inkling-2-small-comparison",
    "title": "Inkling 2 Small 和 Inkling Small 怎么选：价格、能力和适合的任务",
    "summary": "Thinking Machines 同门两代怎么挑：Inkling 2 Small（inkling-2-small）2026 年 11 月 5 日发布，594B 总参数、17B 激活，1M 上下文，每百万 token 输入 $0.30、输出 $1.00；上一代 Inkling Small 在同一个 AA 智能指数上是 13，新的是 31，输出价还从 $1.20 降到 $1.00。它的强项是 agentic coding 和视觉任务，终端类任务只有 13.1%，AA 测的单任务平均 21.5 分钟、$1.18。TeamoRouter 上还没有这个模型。",
    "date": "2026-11-13"
  },
  {
    "slug": "inkling-2-small-access",
    "title": "Inkling 2 Small 国内怎么用：没有 Tinker 账号、没有海外信用卡，现在能做什么",
    "summary": "Thinking Machines Lab 2026 年 11 月 5 日发布 Inkling 2 Small（inkling-2-small），594B 总参数、17B 激活的 MoE，1M 上下文，文字和图片输入，Tinker 上每百万 token 输入 $0.30、输出 $1.00。官方目前只在自己家的 Tinker 上提供，自托管硬件没公布，权重发布时是闭的。TeamoRouter 上还没有这个模型，上线后同一个 Key 换模型 ID 就行；现在没有同厂商的替代模型。",
    "date": "2026-11-13"
  },
  {
    "slug": "kimi-k3-1-pro-highspeed-api",
    "title": "Kimi K3.1 Pro Highspeed API 发布了：kimi-k3-1-pro-highspeed 的价格、六个推理档和怎么调用",
    "summary": "Moonshot AI 的 Kimi K3.1 Pro 于 2026 年 11 月 4 日发布，Highspeed 变体 11 月 10 日随 Amazon Bedrock 上线公布，输出速度是 K3.1 Pro 的 2 到 3 倍，上下文 100 万 token，模型 ID 是 kimi-k3-1-pro-highspeed。Bedrock 标准层每百万 token 输入 $4.00、输出 $20.00（Global 档），推理档位从 none 到 max 共六档。TeamoRouter 上还没有这个模型，上线后同一个 Key 换个 model 就能用。",
    "date": "2026-11-13"
  },
  {
    "slug": "kimi-k3-1-pro-highspeed-comparison",
    "title": "Kimi K3.1 Pro Highspeed 和同厂商其他 Kimi 怎么选：价格、速度和任务分工",
    "summary": "Moonshot AI 的 Kimi K3.1 Pro 于 2026 年 11 月 4 日发布，Highspeed 变体 11 月 10 日随 Amazon Bedrock 上线公布，输出速度是 K3.1 Pro 的 2 到 3 倍。K3.1 Pro 系上下文 100 万 token，重点补的是长程 agent、事实准确度和财务建模、办公文档、游戏引擎与 CAD 代码。Bedrock 标准层 Global 档：K3 每百万 token $3.00 / $15.00，Highspeed $4.00 / $20.00。按任务和成本怎么在这几个 Kimi 之间选。",
    "date": "2026-11-13"
  },
  {
    "slug": "kimi-k3-1-pro-highspeed-access",
    "title": "Kimi K3.1 Pro Highspeed 国内和俄罗斯怎么用：没有 AWS 账号、没有海外信用卡",
    "summary": "Kimi K3.1 Pro Highspeed（kimi-k3-1-pro-highspeed）2026 年 11 月 10 日随 Amazon Bedrock 上线，上下文 100 万 token，输出速度是 K3.1 Pro 的 2 到 3 倍，Bedrock 标准层 Global 档每百万 token 输入 $4.00、输出 $20.00。发布材料里官方入口只有 Bedrock，要先有 AWS 账号和 AWS 认的付款方式，推理 profile 只有 Global、US、India 三个。国内和俄罗斯用户卡在哪、现在能做什么。",
    "date": "2026-11-13"
  },
  {
    "slug": "h3-image-api",
    "title": "MiniMax H3 Image 发布了：模型 ID、价格和怎么调用",
    "summary": "MiniMax 2026 年 11 月 11 日发布 H3 Image，开源 4K 生图模型，10 秒内出一张 4096×4096 原生大图，最多支持 16 张参考图，权重已放出、ComfyUI 有现成模板。官方暂未公布 API 价格，云端走海螺 AI 需要付费。TeamoRouter 上还没有 h3-image，上线后同一个 Key 换个模型 ID 就行。",
    "date": "2026-11-13"
  },
  {
    "slug": "h3-image-comparison",
    "title": "MiniMax H3 Image 和自家其他模型怎么选：能力、价格和适用任务",
    "summary": "MiniMax 2026 年 11 月 11 日发布 H3 Image（h3-image），开源 4K 生图模型：原生 4096×4096、约 1600 万像素、官方口径 10 秒内一张、最多 16 张参考图，权重已放出。只有要出图才选它；只要文字和提示词，用 TeamoRouter 上已有的 minimax-m3.1-flash 或 MiniMax-M3。官方没公布 API 价格，云端走海螺 AI 是付费功能。TeamoRouter 上还没有 h3-image，上线后同一个 Key 换个模型 ID 就行。",
    "date": "2026-11-13"
  },
  {
    "slug": "h3-image-access",
    "title": "MiniMax H3 Image 国内怎么用：没有海外账号、没有信用卡，现在能做什么",
    "summary": "MiniMax 2026 年 11 月 11 日发布 H3 Image（h3-image），开源 4K 生图模型：原生 4096×4096、10 秒内一张、最多 16 张参考图。官方云端走海螺 AI，明确是付费功能，但没公布单价、免费额度和支持的付款方式。没有海外账号或海外信用卡的用户，现在能走的是本地部署权重这条路。TeamoRouter 上还没有 h3-image，上线后同一个 Key 换个模型 ID 就行。",
    "date": "2026-11-13"
  },
  {
    "slug": "muse-ember-api",
    "title": "Muse Ember API 发布了：muse-ember 的模型 ID、官方价格和怎么调用",
    "summary": "Meta 2026 年 11 月 9 日发布 Muse Ember，模型 ID 是 muse-ember（AI Gateway 上写作 meta/muse-ember）：轻量推理模型，100 万 token 上下文，支持文字、图片、视频输入和工具调用，思考力度从 minimal 到 max 可调。官方没有公布 API 单价。TeamoRouter 上还没有这个模型，上线后同一个 Key 换模型 ID 就能调，站内目前也没有同厂商模型可以替代。",
    "date": "2026-11-13"
  },
  {
    "slug": "muse-ember-access",
    "title": "Muse Ember 国内和俄罗斯怎么用：没有官方账号、没有海外信用卡怎么办",
    "summary": "Meta 2026 年 11 月 9 日发布 Muse Ember（muse-ember），发布材料给出的接入方式是 AI Gateway，模型名写作 meta/muse-ember；Meta 没有公布 API 单价，材料里也没有可用地区名单和免费层。没有官方账号、没有海外信用卡的用户现在能走哪条路、要准备什么，以及 TeamoRouter 上架后怎么用。",
    "date": "2026-11-13"
  },
  {
    "slug": "muse-ember-comparison",
    "title": "Muse Ember 怎么选：能力定位、思考力度和价格现状",
    "summary": "Meta 2026 年 11 月 9 日发布 Muse Ember（muse-ember），称它是自家最小、最省钱的模型。这轮材料只发了这一个型号，没有其他 Meta 模型的名字、价格或能力可对比；官方只说每美元智能高于 Claude Haiku 5.5 和 GPT-6 Luna，没有单价也没有跑分。同厂商内部怎么选、思考力度怎么调、TeamoRouter 上拿什么顶，逐条说清楚。",
    "date": "2026-11-13"
  },
  {
    "slug": "gemini-decision-api",
    "title": "Gemini Decision API 发布了：gemini-decision-1 的价格、三种题型和怎么调用",
    "summary": "谷歌 2026 年 11 月 11 日在 Gemini API 发布 Gemini Decision（gemini-decision-1），专用多模态判定模型：一次请求最多问 1,000 个问题，输入每百万 token $0.10，输出不计费。它走独立的 /v1beta/decisions 接口，不是普通的 generateContent。价格、题型、请求示例，以及 TeamoRouter 什么时候能用。",
    "date": "2026-11-12"
  },
  {
    "slug": "gemini-decision-vs-llm-classification",
    "title": "Gemini Decision 和普通大模型做分类有什么区别？什么时候该用哪个",
    "summary": "Gemini Decision（gemini-decision-1）一次请求最多问 1000 个问题、零输出 token、返回校准概率，官方价每百万输入 token $0.10。和用普通大模型加 JSON 结构化输出做分类相比，在批量规则审核、实时媒体分类上更便宜更快，但不能推理、不能给理由。附两者怎么选和官方的能力边界。",
    "date": "2026-11-12"
  },
  {
    "slug": "gemini-decision-access",
    "title": "Gemini Decision 国内怎么用：没有谷歌账号、没有信用卡，现在能做什么",
    "summary": "Gemini Decision（gemini-decision-1）2026 年 11 月 11 日在 Gemini API 发布，官方价每百万输入 token $0.10、输出不计费，有免费层。它走的是独立的 /v1beta/decisions 接口，不是换模型名就能用。国内和俄罗斯用户现在能怎么用、要准备什么。",
    "date": "2026-11-12"
  },
  {
    "slug": "gemini-4-carbon",
    "title": "Gemini 4 Carbon API 已开放：模型 ID、官方价格、跑分，和 Argon 有什么不同",
    "summary": "Gemini 4 Carbon 已于 2026 年 11 月 10 日在 Gemini API 正式开放，模型 ID gemini-4-carbon：首发价每百万 token 输入 $2、输出 $10（至 11 月 30 日），Artificial Analysis 智能指数第 1。国内怎么通过 TeamoRouter 调用、价格，以及和 Gemini 4 Argon 有什么不同。",
    "date": "2026-11-11"
  },
  {
    "slug": "qwen3-8-flash-vs-max-ticket-extraction",
    "title": "Qwen 3.8 Flash vs Max：工单 JSON 提取与成本评估方法",
    "summary": "提供中文工单 JSON 提取请求、字段校验规则和成本计算示例，帮助比较 Qwen 3.8 Flash、Max 与两级复核方案；示例不代表实测跑分。",
    "date": "2026-11-11"
  },
  {
    "slug": "claude-fable-5-2-api",
    "title": "Claude Fable 5.2 API：模型 ID、官方价 $8 / $40、破坏性变更与 Claude Code 配置",
    "summary": "Anthropic 2026 年 11 月 9 日发布 Claude Fable 5.2：模型 ID claude-fable-5-2，100 万 token 上下文，最多输出 12.8 万 token，官方价每百万 token $8 / $40（Fable 5.1 是 $10 / $50）。四个破坏性变更、API 和 Claude Code 怎么调，以及在 TeamoRouter 上现在用什么。",
    "date": "2026-11-10"
  },
  {
    "slug": "claude-fable-5-2-access",
    "title": "Claude Fable 5.2 国内怎么用：没有 Anthropic 账号也能用 API 和 Claude Code",
    "summary": "Claude Fable 5.2 上线了 Claude API、AWS 和 Google Cloud，都要求在支持的国家开账号、用它们认的付款方式，中国和俄罗斯不在 Anthropic 的支持名单里。用 API 网关一个 Key 按量付费：现在能用什么、Claude Code 怎么配。",
    "date": "2026-11-10"
  },
  {
    "slug": "claude-fable-5-2-vs-fable-5-1-vs-opus-5-5",
    "title": "Claude Fable 5.2、Fable 5.1、Opus 5.5 对比：价格、规格和怎么选",
    "summary": "Claude Fable 5.2 官方价每百万 token $8 / $40，Fable 5.1 $10 / $50，Opus 5.5 $4 / $20，三者都是 100 万上下文、最多输出 12.8 万 token。缓存价格、5.2 改了什么，以及 Anthropic 建议什么时候用 Fable、什么时候用 Opus。",
    "date": "2026-11-10"
  },
  {
    "slug": "codex-chatgpt-account-banned",
    "title": "Codex / ChatGPT 账号被封（deactivated）后怎么继续用 Codex：按量计费 API Key",
    "summary": "ChatGPT 账号被停用后，Codex 的「用 ChatGPT 登录」就用不了了，但 Codex 还支持用 API Key 登录、按用量计费。2026 年 11 月这波封号是怎么回事、怎么申诉，以及怎么用 API Key 继续在 Codex 命令行、客户端和 IDE 插件里写代码。",
    "date": "2026-11-10"
  },
  {
    "slug": "glm-5-3-flash-zhongwen-stem-agent",
    "title": "GLM-5.3 Flash API 教程：中文数学、表格分析与代码解释",
    "summary": "使用 glm-5.3-flash 接入 OpenAI 兼容 API，包含 cURL 示例、中文数学与 CSV 表格提示词、结果校验和计费核对方法。",
    "date": "2026-11-10"
  },
  {
    "slug": "kimi-k3-1-pro-chinese-coding-agent",
    "title": "Kimi K3.1 Pro 代码库分析：API 调用与长上下文提示词",
    "summary": "用 kimi-k3.1-pro 分析中文代码库：API 配置、文件上下文组织、可复用的修复提示词和补丁验收清单，附 Claude Code 配置入口。",
    "date": "2026-11-10"
  },
  {
    "slug": "openrouter-seed-1-6-removed",
    "title": "OpenRouter 11 月 11 日下架 Seed 1.6：字节 Seed 模型现在去哪儿调用",
    "summary": "OpenRouter 的模型列表把字节 Seed 1.6、Seed 1.6 Flash 和 Seed 2.0 Code 的到期日定在 2026 年 11 月 11 日。哪些 Seed 模型 OpenRouter 还保留、怎么改一行代码切到 TeamoRouter 上的豆包 Seed 2.1 Pro / Lite，附可复制的代码。",
    "date": "2026-11-10"
  },
  {
    "slug": "deepseek-v4-flash-vision-exp-tupu-shitu-api",
    "title": "DeepSeek V4 Flash Vision API：图片输入、图表识别与错误排查",
    "summary": "用 deepseek-v4-flash-vision-exp 接入图片理解：本地 PNG 的 Python 请求、image_url 格式、图表 JSON 提取，以及 400、model_not_found 和模糊图片排查。",
    "date": "2026-11-09"
  },
  {
    "slug": "gemini-krypton",
    "title": "Gemini Krypton 什么时候发布？目前已知的信息",
    "summary": "Gemini Krypton 还没有发布，谷歌也没有公布。2026 年 11 月 9 日，X 上的测试者贴出了一个叫 Krypton 的谷歌新检查点的测试结果，说它比 Gemini 4 Carbon 更强（未官方确认）。已知什么、还不知道什么，以及现在能用哪些模型。",
    "date": "2026-11-09"
  },
  {
    "slug": "indeed-token-cost-optimization",
    "title": "Indeed 如何减少 60% Token 用量？企业 API 降本案例拆解",
    "summary": "核实 OpenAI 披露的 Indeed 案例：微调较小模型，以减少 60% 的 Token 获得相近结果。解析企业如何评估模型、测算有效任务成本，以及为什么 Token 降幅不等于账单降幅。",
    "date": "2026-11-09"
  },
  {
    "slug": "seedream-5-5",
    "title": "Seedream 5.5 API 什么时候能用？官方已公布的新能力，以及现在先用什么",
    "summary": "字节跳动 2026 年 11 月 9 日官宣 Seedream 5.5：图像更逼真、连续 100 轮编辑更稳定、原生透明（RGBA）素材、小字渲染更好。官方说即将登陆 Dreamina、CapCut 和 BytePlus，API 时间和价格还没公布。这里整理已确认的、还不知道的，以及现在能用的图像 API。",
    "date": "2026-11-09"
  },
  {
    "slug": "snowflake-anthropic-enterprise-ai-procurement",
    "title": "Snowflake 与 Anthropic 的 2 亿美元合作：企业 AI 采购在买什么？",
    "summary": "拆解 Snowflake 与 Anthropic 的 2 亿美元多年合作：区分协议金额与 Token 采购额，从模型接入、业务验收和用量预算理解企业 AI API 采购，附官方来源与采购清单。",
    "date": "2026-11-09"
  },
  {
    "slug": "token-market-size-openrouter-study",
    "title": "Token 市场规模有多大？100 万亿 Token 样本能说明什么",
    "summary": "解读 OpenRouter 与 a16z 的 100 万亿 Token 研究，区分平台样本、全球推理量与 API 市场收入，提供市场规模测算框架与企业采购参考，避免把调用量误当采购金额。",
    "date": "2026-11-09"
  },
  {
    "slug": "enterprise-llm-api-procurement-options",
    "title": "企业大模型 API 采购：官方直采、云平台与聚合 API 怎么选？",
    "summary": "从模型能力、接入维护、计费、容量、数据处理和退出迁移六个维度，对比官方直采、云平台与聚合 API，附企业采购评分表、试点验收步骤和 TeamoRouter 企业方案入口。",
    "date": "2026-11-09"
  },
  {
    "slug": "enterprise-trillion-token-usage",
    "title": "近 200 家组织处理超万亿 Token：企业大模型用量如何估算？",
    "summary": "核对 OpenAI 2025 企业 AI 报告中的万亿 Token 数据，区分处理量、月用量与采购金额，并用可复算的业务示例说明企业 API 用量、峰值容量和预算怎么估算。",
    "date": "2026-11-09"
  },
  {
    "slug": "long-tail-models-api-price-performance-2026",
    "title": "DeepSeek、GLM、Qwen、Kimi 怎么选？按截图、代码库和工单任务选模型",
    "summary": "从截图识别、中文数学、代码库分析和工单 JSON 提取出发，选择候选模型，查看对应 API 示例，并按成功率、重试和单次合格成本比较。",
    "date": "2026-11-08"
  },
  {
    "slug": "qwen3-8-flash-zhongwen-shitu-agent-jiaocheng",
    "title": "Qwen3.8 Flash 图片识别 API：Python、cURL 与中文截图示例",
    "summary": "用 qwen3.8-flash 调用图片识别 API：本地 PNG 编码、Python 与 cURL 请求、中文截图提示词，以及图片格式 400 和模型 ID 错误排查。",
    "date": "2026-11-08"
  },
  {
    "slug": "gemini-omni-pro",
    "title": "Gemini Omni Pro 什么时候发布？目前已知的信息",
    "summary": "Gemini Omni Pro 还没有发布，谷歌也没有公布过这个模型。2026 年 11 月 5 日 X 用户 @chetaslua 爆料称在谷歌内部看到了 Gemini Omni Pro（未官方确认）；同一天谷歌正式发布了 Gemini Omni 1.2 Flash。Omni Pro 和 Omni 1.2 Flash 目前能确定的区别，以及现在在 TeamoRouter 上能用哪些视频模型。",
    "date": "2026-11-07"
  },
  {
    "slug": "qwen4",
    "title": "Qwen 4 什么时候发布？目前已知的信息，以及发布前先用什么",
    "summary": "Qwen 4（Qwen4）还没有发布，发布时间也没公布。千问官方 X 账号 2026 年 11 月 6 日发了预热海报「北冥有鱼 其名为_」；8 月开源的 Qwen3.8-Flash-Next 是官方说的 Qwen4 架构预览。现在可以先用 Qwen3.8-Max 和 Qwen3.8-Flash，Qwen 4 发布后本文第一时间更新。",
    "date": "2026-11-07"
  },
  {
    "slug": "gemini-omni-1-2-flash-api",
    "title": "Gemini Omni 1.2 Flash API：15 秒视频、每秒多少钱、模型 ID 和调用方法",
    "summary": "Google 在 2026 年 11 月 5 日正式发布 Gemini Omni 1.2 Flash（gemini-omni-1.2-flash）：最长 15 秒、带原生音频的视频，360p 到 4K，最多 6 张参考图，视频输出价降 30% 到每百万 token $12（720p 约每秒 $0.07）。TeamoRouter 的 /v1/videos 接口里还没有它，现在可先用同一个 Key 调 Seedance 2.5 和 MiniMax H3。",
    "date": "2026-11-06"
  },
  {
    "slug": "use-gemini-omni-1-2-flash-without-google-account",
    "title": "Gemini Omni 1.2 Flash 怎么用？不用谷歌账号、不用国外信用卡，支付宝按任务付费",
    "summary": "Gemini Omni 1.2 Flash 在 Gemini API 里只有付费档，Google AI Studio 也不是每个地区都能用。TeamoRouter 上还没有它，如果上线，用一个 TeamoRouter Key 就能生成视频，不用开 Google Cloud 结算账号、不用国外信用卡，支付宝 $5 起充、按任务扣费。附配置、代码和 Google 官方价。",
    "date": "2026-11-06"
  },
  {
    "slug": "gemini-omni-1-2-flash-vs-seedance-2-5-minimax-h3",
    "title": "Gemini Omni 1.2 Flash、Seedance 2.5（即梦同款）、MiniMax H3（海螺同款）对比：时长、分辨率、音频和编辑",
    "summary": "按三家厂商官方资料对比 Gemini Omni 1.2 Flash、Seedance 2.5 和 MiniMax H3：单段时长、续写、分辨率、原生音频、参考素材和编辑方式。要长镜头、要 4K 还是要 2K 立体声该选哪个，以及现在哪几个能用 TeamoRouter Key 调。",
    "date": "2026-11-06"
  },
  {
    "slug": "minimax-hailuo-h3-api",
    "title": "MiniMax H3 API（海螺视频同款）：每秒多少钱、模型 ID 和调用方法",
    "summary": "想调海螺 API？MiniMax H3 就是海螺视频里的视频模型：最长 15 秒、2K、原生双声道音频，支持文生、图生（首尾帧）和参考生视频。MiniMax 官方 API 价：2K 每秒 ¥0.80（国际站 $0.13），768P 每秒 ¥0.50（$0.08）。TeamoRouter 已支持 MiniMax H3，用兼容 OpenAI 的 /v1/videos 接口调用，附模型 ID 和 Python、curl 示例。",
    "date": "2026-11-06"
  },
  {
    "slug": "seedance-2-5-api",
    "title": "Seedance 2.5 API（即梦、豆包同款）：官方价格、模型 ID 和 Python 调用示例",
    "summary": "字节跳动 Seedance 2.5（即梦、豆包同款视频模型）怎么用 API 调：单次最长 30 秒、音画一起生成，480p 到 1080p，一次最多 50 个参考素材；火山方舟官方价 480p、720p 每百万 token 70 元（720p 约每秒 1.51 元）。TeamoRouter 已支持 Seedance 2.5，用兼容 OpenAI 的 /v1/videos 接口调用，附模型 ID、Python 和 curl 示例，支持支付宝和银行卡。",
    "date": "2026-11-06"
  },
  {
    "slug": "gpt-image-2-6-api",
    "title": "GPT Image 2.6 API：Sunburst 和 Flare 怎么选、GIF 和 SVG 输出、complexity 参数和价格（2026）",
    "summary": "OpenAI 2026 年 11 月 4 日发布 GPT Image 2.6，API 有 gpt-image-2.6-sunburst 和 gpt-image-2.6-flare 两个模型。新功能（complexity 档位、按标注改图、SVG 和 GIF 动图输出）、两个模型怎么选、官方价格，以及和 GPT Image 2.5 的区别。",
    "date": "2026-11-05"
  },
  {
    "slug": "gpt-image-2-6-vs-nano-banana-seedream-qwen",
    "title": "GPT Image 2.6、Nano Banana 2.1、Nano Banana Pro、Seedream 5.0、通义 Qwen Image 3.0 对比：生图 API 该选哪个（2026）",
    "summary": "GPT Image 2.6 和谷歌 Nano Banana 2.1 / Nano Banana Pro、字节 Seedream 5.0、阿里 Qwen Image 3.0 横向对比：各家官方说的定位、GIF 和 SVG 等独有功能、官方 API 每张图价格，以及哪些能用一个 TeamoRouter Key 调。",
    "date": "2026-11-05"
  },
  {
    "slug": "kimi-k3-1-pro-open-weights",
    "title": "Kimi K3.1 Pro 开源权重：模型多大、许可证怎么规定、本地部署要什么显卡，还是直接用 API",
    "summary": "月之暗面已把 Kimi K3.1 Pro 权重放到 Hugging Face：2.8T 总参数、104B 激活的 MoE，100 万 token 上下文，MXFP4 权重约 1.56 TB。许可证允许什么、vLLM 官方配方用什么硬件、自己部署和调 API 怎么选，以及怎么在 Claude Code 或 OpenAI SDK 里用一个 Key 调 kimi-k3.1-pro。",
    "date": "2026-11-05"
  },
  {
    "slug": "gpt-image-2-6-api-access",
    "title": "国内怎么调用 GPT Image 2.6 API？不用 OpenAI 账号、不用海外信用卡（2026）",
    "summary": "国内用 GPT Image 2.6 卡在哪：OpenAI 不支持中国大陆和香港，API 只能刷卡付，GPT Image 模型还可能要先做组织认证。不用 OpenAI 账号、不用海外信用卡的调用方法：TeamoRouter 已支持 gpt-image-2.6-flare 和 gpt-image-2.6-sunburst，支付宝充值 $5 起，附 curl 和 Python 代码。",
    "date": "2026-11-05"
  },
  {
    "slug": "longcat-2-5-api",
    "title": "LongCat-2.5 API：价格、参数和调用方法（美团龙猫新模型，2026）",
    "summary": "LongCat-2.5 是美团 2026 年 11 月 2 日发布的原生多模态模型，面向长程智能体任务：总参数 1.6 万亿、每个 token 激活约 480 亿，上下文 1M、最长输出 256K。LongCat API 限时价每百万 token 输入 2 元、输出 8 元。TeamoRouter 还没上线它，kimi-k3.1-pro、deepseek-v4-pro、qwen3.8-max 现在就能用同一个 Key 调。",
    "date": "2026-11-04"
  },
  {
    "slug": "tencent-hy4-api",
    "title": "腾讯混元 Hy4 API：价格、参数和调用方法（Hy4 正式版，2026）",
    "summary": "腾讯混元 Hy4 正式版 2026 年 11 月 4 日发布，首次支持图片输入，已在腾讯云和 OpenRouter 上线，API 价格每百万 token 输入 6 元、缓存命中 0.3 元、输出 18 元，和 Hy4 preview 相同，权重计划开源。TeamoRouter 还没上线 Hy4，glm-5.3、kimi-k3.1-pro、deepseek-v4-pro 现在就能用同一个 Key 调。",
    "date": "2026-11-04"
  },
  {
    "slug": "mika-api-key-model-setup",
    "title": "Mika 怎么接 API Key：添加自定义服务商，主模型、看图模型、轻量模型怎么选",
    "summary": "安卓手机 agent Mika 怎么填 API Key：设置 › 模型 › 添加服务商 › 自定义，选 OpenAI 兼容，地址填 https://api.teamorouter.com/v1；再说清主模型（要能调工具）、看图模型（看截图）、轻量模型各选哪个模型 ID、为什么。",
    "date": "2026-11-03"
  },
  {
    "slug": "kuajing-dianshang-ai-api-listing",
    "title": "跨境电商用 AI API 批量写 Listing、翻译和客服：一个 Key 调 GPT / Claude / DeepSeek，不用海外信用卡",
    "summary": "跨境卖家怎么用 API 批量生成多语种 Listing：Python 读商品表 CSV，一次跑出英语、德语、日语标题和五点描述，再写回 CSV。按场景选模型（Listing、客服、中文沟通、商品图），只写厂商官方价；不用海外信用卡，支付宝充值 $5 起。",
    "date": "2026-11-03"
  },
  {
    "slug": "deepseek-super-agent",
    "title": "DeepSeek Super-agent（dsh-superagent）是什么：安装步骤和用 API Key 接入",
    "summary": "DeepSeek 开源的 Super-agent 是研究原型：基于 DeepSeek Harness、盯一个 GitHub 仓库干活的主动式编程 agent。安装命令、默认模型和官方价，以及怎么换成自己的 API Key。",
    "date": "2026-11-02"
  },
  {
    "slug": "gpt-6-5-api",
    "title": "GPT-6.5 发布了吗：传闻的 11 月 1 日发布时间已过，仍未发布（价格和 Codex 接入）",
    "summary": "GPT-6.5 发布了吗？传闻的发布时间（旧金山时间 11 月 1 日上午 10 点，北京时间 11 月 2 日凌晨 2 点）已经过了，OpenAI 仍未发布 GPT-6.5，官方模型页和更新日志里都没有它。本文核实推特上的 GPT-6.5 传闻（Tibo 新买的域名 opensi.lol 倒计时、Doug 代号），整理 OpenAI 近几次发布的间隔，并说明现在怎么在 Codex 里用 GPT-6 Astra、GPT-6.1 Sol、Terra 和 Luna。",
    "date": "2026-11-02"
  },
  {
    "slug": "claude-fable-5-5-api-claude-code",
    "title": "Claude Fable 5.5 API？目前最新是 Fable 5.1：模型 ID、价格与 Claude Code 配置（支持支付宝与 USDT）",
    "summary": "截至 2026 年 11 月 2 日，Anthropic 没有发布 Claude Fable 5.5，也没公布发布日期；最新的 Fable 是 9 月 1 日发布的 Fable 5.1，模型 ID claude-fable-5-1。本文讲它的官方价、和 Opus 5.5 怎么选、Claude Code 配置与 API 调用示例，以及支付宝、USDT 充值。",
    "date": "2026-10-31"
  },
  {
    "slug": "claude-api-cost-saving-guide",
    "title": "Claude API 怎么用更省钱：Claude Code 成本优化的 7 条规则",
    "summary": "Claude API 账单为什么突然变贵？从 Claude Code、Cowork 的真实案例拆解输入、缓存读写和输出费用，说明 5 分钟缓存过期、1 小时 TTL、长会话与子代理并发如何影响成本，附 7 条省钱规则及自查清单。",
    "date": "2026-10-28"
  },
  {
    "slug": "gpt-6-1-terra-api",
    "title": "GPT-6.1 Terra API：价格、参数和 Codex 接入教程",
    "summary": "GPT-6.1 Terra（gpt-6.1-terra）是什么：OpenAI 官方每百万 token 价格、1.05M 上下文、推理档位，和 GPT-6.1 Sol、GPT-6 Luna、Astra 怎么选，以及在 Codex CLI、OpenCode 或 OpenAI SDK 里怎么调用。",
    "date": "2026-10-27"
  },
  {
    "slug": "claude-code-pricing-guide",
    "title": "Claude Code 和 Claude API 价格（2026）：各模型每百万 token 多少钱",
    "summary": "Claude Code 和 Claude API 各模型每百万 token 价格：Opus 5.5 $4/$20，Sonnet 5.5 $2/$10，Haiku 5.5 $0.10/$0.50 起，Fable 5.2 $8/$40。缓存、批处理和长上下文怎么影响账单，一次 Claude Code 会话要花多少钱。",
    "date": "2026-10-26"
  },
  {
    "slug": "minimax-m3-api",
    "title": "MiniMax M3 API：价格、100 万上下文、跑分和调用方法",
    "summary": "MiniMax M3（MiniMax-M3）2026 年 6 月 1 日发布：官方每百万 token 价格和超过 51.2 万 token 的长上下文价、100 万上下文、思考开关、官方公布的编程和 Agent 跑分、开源权重，以及怎么用 OpenAI 兼容接口和 Claude、GPT 用同一个 Key 调用。",
    "date": "2026-10-26"
  },
  {
    "slug": "nano-banana-2-1-api",
    "title": "Nano Banana 2.1 API：模型名、价格、分辨率和调用方法",
    "summary": "Nano Banana 2.1（gemini-nano-banana-2.1）2026 年 10 月 6 日正式上线，接替 Nano Banana 2（gemini-3.1-flash-image）：官方按 token 和按张折算的价格、1K/2K/4K 分辨率、新增的 1:8 等长图比例，以及不用 Google 账号、用 Gemini 原生接口调用的方法。",
    "date": "2026-10-26"
  },
  {
    "slug": "kimi-k3-1-pro-api-claude-code",
    "title": "Kimi K3.1 Pro API：价格、模型 ID 和 Claude Code 配置",
    "summary": "Kimi K3.1 Pro（kimi-k3.1-pro）2026 年 10 月 24 日发布：官方价每百万 token 输入 $2、输出 $10，TeamoRouter 低于官方价，100 万上下文，思考模式常开。怎么用一个 TeamoRouter Key 调用、接进 Claude Code，以及用支付宝或 USDT付款。",
    "date": "2026-10-24"
  },
  {
    "slug": "claude-cli-vs-code-vs-web-comparison",
    "title": "Claude CLI、Claude Code、Claude 网页版有什么区别？（2026）",
    "summary": "Claude CLI 就是 Claude Code：在终端里用 claude 命令启动的那个工具。它和 Claude 网页版、桌面 App 有什么不同，Pro、Max 和 API 各包含什么，以及怎么用按量付费的 Key 跑 Claude Code。",
    "date": "2026-10-23"
  },
  {
    "slug": "claude-opus-5-5-api-claude-code",
    "title": "Claude Opus 5.5 API 怎么用：价格、模型 ID、Claude Code 配置（支持支付宝与 USDT）",
    "summary": "模型 ID claude-opus-5-5、每百万 token 价格、让 Claude Code 切到 Opus 5.5 只需两个环境变量、Anthropic 与 OpenAI 两种格式的直接调用示例，以及支付宝、微信、USDT 充值方式。",
    "date": "2026-10-23"
  },
  {
    "slug": "claude-sonnet-5-5-api-claude-code",
    "title": "Claude Sonnet 5.5 API 怎么用：模型 ID、价格、Claude Code 配置（支持支付宝与 USDT）",
    "summary": "模型 ID claude-sonnet-5-5、每百万 token 价格、和 Opus 5.5 与 Sonnet 5 怎么选、把它设成 Claude Code 默认模型的环境变量、API 调用示例，以及支付宝、微信、USDT 充值方式。",
    "date": "2026-10-23"
  },
  {
    "slug": "claude-subscription-vs-api-pay-per-use",
    "title": "Claude 订阅还是 API 按量付费？2026 年 Pro、Max 和 Opus 5.5 按量的成本对比",
    "summary": "Claude Pro（$20）、Max（$100/$200）和 API 按量付费怎么选：Claude Code 用 Opus 5.5 每次任务、每月实际花多少钱，什么情况下 Max 更划算，什么情况下按量更省。",
    "date": "2026-10-23"
  },
  {
    "slug": "gpt-6-luna-api-pricing-setup",
    "title": "GPT-6 Luna API：GPT-6 里最便宜的模型，价格与接入（支持支付宝与 USDT）",
    "summary": "模型 ID gpt-6-luna、每百万 token 价格（官方 $0.10 / $0.50）、哪些任务用 Luna 和 Sol 效果一样但只花零头、可直接跑的 API 示例、agent 配置，以及支付宝、微信、USDT 充值。",
    "date": "2026-10-23"
  },
  {
    "slug": "gpt-6-sol-api-codex-setup",
    "title": "GPT-6 Sol API 怎么用：价格、模型 ID、Codex CLI 配置（支持支付宝与 USDT）",
    "summary": "模型 ID gpt-6-sol、每百万 token 价格、可直接粘贴的 Codex CLI config.toml、Chat Completions 与 Responses API 两种直接调用方式、Sol 与 Astra、Luna 怎么选，以及支付宝、微信、USDT 充值方式。",
    "date": "2026-10-23"
  },
  {
    "slug": "gpt-6-sol-vs-claude-opus-5-5",
    "title": "GPT-6 Sol 和 Claude Opus 5.5 写代码选哪个：价格、上下文、agent 对照",
    "summary": "2026 年 9 月 22 日同天发布的两个模型放在一起看：模型 ID、上下文与长输入计价、每百万 token 价格、各自的原生 agent（Codex CLI 与 Claude Code）、API 格式，以及一个 Key 怎么在两者之间切换。",
    "date": "2026-10-23"
  },
  {
    "slug": "openai-country-region-territory-not-supported",
    "title": "OpenAI 报错 Country, region, or territory not supported（403 unsupported_country_region_territory）原因与解决",
    "summary": "OpenAI API 返回 403 unsupported_country_region_territory 是什么意思、为什么换 Key 和充值都没用、怎么确认请求从哪个地区发出，以及在 OpenAI SDK 和 Codex 里改用网关继续调用 GPT 模型的方法。",
    "date": "2026-10-23"
  },
  {
    "slug": "claude-code-banned-guide",
    "title": "Claude Code 被封了怎么办？2026 年 10 月封号潮：原因与自救指南",
    "summary": "2026 年 10 月 Claude 又一波封号：俄罗斯、香港 VPN 用户大批被封。本文分析封号的 5 大常见原因，给出申诉模板和自救步骤，以及被封后不用再养号、直接让 Claude Code 走 API 的办法。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-opus-5-5-vs-sonnet-5-5-vs-fable-5-1",
    "title": "Claude Opus 5.5、Sonnet 5.5、Fable 5.1 怎么选：价格、长任务，Claude Code 主模型和子代理怎么配",
    "summary": "三款 Claude 模型的官方价格（1 : 2 : 5）、定位和速度对照；什么任务用 Opus 5.5，什么时候换 Sonnet 5.5 省钱，什么时候上 Fable 5.1；在 Claude Code 里怎么给主模型、子代理和 opusplan 分配模型，以及中途切模型对账单的影响。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-pelican-benchmark",
    "title": "Claude 被降智了吗？用鹈鹕测试自己查（附每 30 分钟更新的实时对比）",
    "summary": "Claude 回答变短、思考变少、缓存总是不命中，可能是渠道掺水。讲清楚鹈鹕测试怎么用来判断模型是不是被换了、思考是不是被砍，以及鹈鹕测试测不出来的几项要看哪里。附 TeamoRouter 每 30 分钟公开跑一次的鹈鹕测试结果。",
    "date": "2026-10-22"
  },
  {
    "slug": "deepseek-v4-1-flash-api",
    "title": "DeepSeek V4.1 Flash 1017 API：价格、峰谷时段、模型名和 Claude Code 接入",
    "summary": "DeepSeek V4.1 Flash 1017（deepseek-flash-1017）10 月 17 日发布：官方每百万 token 价格、峰时和谷时怎么算、1M 上下文和 384K 输出、旧模型名 deepseek-v4-flash 已下线，以及在 Claude Code 和 OpenAI SDK 里怎么用。",
    "date": "2026-10-22"
  },
  {
    "slug": "gemini-3-1-pro-api",
    "title": "Gemini 3.1 Pro API：模型名、价格、上下文和调用方法（2026）",
    "summary": "Gemini 3.1 Pro（gemini-3.1-pro-preview）怎么调用：Google 官方每百万 token 价格和超过 20 万 token 的长上下文价、100 万输入和 6.5 万输出、思考档位、和 Gemini 4 Argon 怎么选，以及 OpenAI 兼容格式、Gemini 原生格式、Gemini CLI 和 Cherry Studio 的接入方法。",
    "date": "2026-10-22"
  },
  {
    "slug": "gemini-3-8-flash-api",
    "title": "Gemini 3.8 Flash API：价格、上下限、模型名和调用方法",
    "summary": "Gemini 3.8 Flash（gemini-3.8-flash）2026 年 9 月 2 日正式发布：谷歌每百万 token 价格和 2027 年 1 月涨价、100 万输入 / 6.5 万输出上限、思考档位、Gemini 3.7 Flash 已下线，以及怎么用 OpenAI 兼容接口以不到官方三成的价格调用。",
    "date": "2026-10-22"
  },
  {
    "slug": "gpt-image-2-5-api",
    "title": "GPT Image 2.5 API：Flare 和 Sunburst 怎么选、4K 尺寸和价格（2026）",
    "summary": "GPT Image 2.5 API（gpt-image-2.5-flare 和 gpt-image-2.5-sunburst）怎么调用、两个模型有什么区别、哪些 4K 尺寸能用、哪些会报 400，以及按张计费怎么算。",
    "date": "2026-10-22"
  },
  {
    "slug": "gpt-6-1-sol-api",
    "title": "GPT-6.1 Sol API：价格、参数和 Codex 接入教程",
    "summary": "GPT-6.1 Sol（gpt-6.1-sol）是什么：OpenAI 官方每百万 token 价格、1.05M 上下文、推理档位，和 GPT-6 Sol、Astra、Luna 怎么选，以及用 Codex CLI 或 OpenAI SDK 以远低于官方的价格调用。",
    "date": "2026-10-22"
  },
  {
    "slug": "grok-4-7-api",
    "title": "Grok 4.7 API：价格、跑分、模型名和调用方法",
    "summary": "Grok 4.7（grok-4.7）2026 年 9 月 21 日发布：官方每百万 token 价格和超过 20 万 token 的长上下文价、50 万上下文、推理档位、xAI 公布的和 GPT-5.6 Sol、Fable 5.1 的跑分对比，以及怎么用 OpenAI 兼容接口以官方价约一折调用。",
    "date": "2026-10-22"
  },
  {
    "slug": "nano-banana-pro-api",
    "title": "Nano Banana Pro API（Gemini 3 Pro Image）：模型名、4K 尺寸和价格（2026）",
    "summary": "Nano Banana Pro API（gemini-3-pro-image）怎么调用：请求格式、1K/2K/4K 尺寸和画幅、改图、官方按张价格，以及和 Nano Banana 2 怎么选。",
    "date": "2026-10-22"
  },
  {
    "slug": "pay-ai-api-from-okx",
    "title": "OKX 提 USDT 没有 BEP20？从 OKX 付 AI API 怎么选网络最省（2026）",
    "summary": "OKX 提 USDT 和 USDC 都不支持 BEP20，而 TeamoRouter 收银台 10 美元以下只开 BEP20。本文按充值金额列出从 OKX 付款的走法：ETH、ERC20、Base 上的 USDC、TRC20，以及用 OKX 钱包在 X Layer 上签名付款，附 OKX 官方提币手续费（2026-10-22）。",
    "date": "2026-10-22"
  },
  {
    "slug": "openrouter-crypto-payment-usdc-usdt",
    "title": "OpenRouter 怎么充值？支付宝、USDC，以及手上只有 USDT 怎么办（2026）",
    "summary": "OpenRouter 充值支持信用卡、支付宝和 USDC，充值要收手续费，crypto 付款不退款。手上只有 USDT 的话，可以改用 TeamoRouter：USDT 直接充值，一个余额调用 Claude、GPT、Gemini 等模型。",
    "date": "2026-10-22"
  },
  {
    "slug": "qwen3-7-flash-api",
    "title": "Qwen3.7 Flash API：价格、100 万上下文、模型名和调用方法",
    "summary": "千问 Qwen3.7 Flash（qwen3.7-flash）怎么调用：阿里云百炼按输入长度分三档的每百万 token 价格（32K 以内输入 0.2 元、输出 0.8 元）、100 万上下文和 64k 输出、图片和视频输入、思考模式，以及用 OpenAI 兼容接口和 Cherry Studio 接入的方法。",
    "date": "2026-10-22"
  },
  {
    "slug": "qwen3-8-max-api",
    "title": "Qwen3.8-Max API：价格、上下文、模型名和调用方法",
    "summary": "千问 Qwen3.8-Max（qwen3.8-max）：阿里云百炼国内和国际站的每百万 token 价格、100 万上下文、思考和非思考模式，以及怎么用一个 OpenAI 兼容接口、同一个 Key 同时调用千问、Claude、GPT。",
    "date": "2026-10-22"
  },
  {
    "slug": "ai-api-crypto-payment",
    "title": "哪些 AI API 能用加密货币付款？OpenAI、Claude、Gemini、OpenRouter 官方付款方式对照（2026）",
    "summary": "OpenAI、Anthropic（Claude）、Google（Gemini）官方 API 的付款说明里都没有加密货币；OpenRouter 只收 USDC，还收平台费；TeamoRouter 收 USDT、USDC 和 ETH。按各家官方帮助中心和价格页整理（2026-10-22 查阅），附怎么选。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-opus-5-5-cursor-cline-cherry-studio",
    "title": "在 Cursor、Cline、Cherry Studio 里用 Claude Opus 5.5：接口类型怎么选，Base URL 怎么填",
    "summary": "三个客户端接入 claude-opus-5-5 的填法：Cherry Studio 和 Cline 选 Anthropic 类型（一个地址不带 /v1，一个要带），Cursor 只能走 OpenAI 兼容格式；为什么能选 Anthropic 就选 Anthropic，以及 Opus 5.5 在第三方客户端里最常见的几种报错。",
    "date": "2026-10-22"
  },
  {
    "slug": "chatgpt-api-key-goumai-chongzhi-2026",
    "title": "如何购买ChatGPT API Key？2026最新充值教程（支持国内支付方式）",
    "summary": "2026年购买ChatGPT API Key完整指南：对比官方直充、第三方代充、API网关三大渠道的优缺点与定价，详解TeamoRouter GPT API方案——按量付费、支付宝微信直充、GPT-6.1 Sol 等主力模型约官方价 2~3 折，附Python/Node.js代码接入示例。",
    "date": "2026-10-22"
  },
  {
    "slug": "pay-ai-api-with-usdc-eth",
    "title": "用 USDC 或 ETH 付 AI API：BEP20 还是 Base，币安、OKX、Coinbase 提币对照（2026）",
    "summary": "手上是 USDC 或 ETH，不是 USDT，也能充值 TeamoRouter 调用 Claude、GPT、Gemini。USDC 走 BEP20 从 5 美元起，走 Base 从 10 美元起；ETH 走以太坊主网，5 美元起。附币安、OKX、Bitget、KuCoin、HTX、Coinbase 提 USDC 和 ETH 的网络与手续费（2026-10-22 从各家公开接口读取）。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-code-pay-with-usdt",
    "title": "用 USDT 买 Claude Code 额度：API 按量付费和 Pro/Max 订阅怎么选（2026）",
    "summary": "Claude Code 可以用 Pro/Max 订阅登录，也可以用 API 额度。Anthropic 官方这两种都要用银行卡付，没有 USDT 选项。本文讲清楚两者的区别、用 USDT 充值 TeamoRouter 后怎么让 Claude Code 跑起来（ANTHROPIC_BASE_URL 不带 /v1），以及怎么控制花费。",
    "date": "2026-10-22"
  },
  {
    "slug": "pay-openai-api-with-usdt",
    "title": "用 USDT 付 OpenAI API：没有信用卡也能调用 GPT、用 Codex（2026）",
    "summary": "OpenAI 官方 API 只能用银行卡买预充值额度，付款说明里没有加密货币。手上有 USDT 的话，可以充值 TeamoRouter，用 OpenAI 兼容接口调用 GPT-6 Sol、Astra、Luna，OpenAI SDK 和 Codex 改个地址就能用。讲清楚充值步骤、网络怎么选、价格和接入配置。",
    "date": "2026-10-22"
  },
  {
    "slug": "doubao-seed-2-1-pro-api",
    "title": "豆包 Seed 2.1 Pro API：价格、上下文、模型名和调用方法",
    "summary": "豆包 Doubao Seed 2.1 Pro（doubao-seed-2.1-pro）怎么调用：火山方舟官方每百万 token 价格（输入 6 元、输出 30 元）、1024k 上下文和 256k 输出、深度思考和工具调用，以及用 OpenAI 兼容接口和 Cherry Studio 接入的方法，支持支付宝和 USDT。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-hong-kong-vpn-suspension-2026",
    "title": "香港用户 Claude 被封怎么办？2026 年 10 月 VPN 封号后继续用 Claude Code 的办法",
    "summary": "2026 年 10 月，Anthropic 封停了一批在香港通过 VPN 使用 Claude 的账号，申诉多被驳回。为什么会被封、哪些办法没用，以及不用 Anthropic 账号继续用 Claude Code 和 Claude Opus 5.5 的办法。",
    "date": "2026-10-22"
  },
  {
    "slug": "claude-code-request-too-large",
    "title": "Claude Code 提示「Request too large (max 32MB)」/ Claude API 报 413 request_too_large：原因和解决办法",
    "summary": "Claude Code 报「Request too large (max 32MB)」，或 Claude API 返回 413 request_too_large：为什么图片和附件会撑爆请求体积上限，怎么让会话恢复正常。",
    "date": "2026-10-21"
  },
  {
    "slug": "claude-code-unable-to-connect-to-api",
    "title": "Claude Code 提示「Unable to connect to API」：ConnectionRefused、ECONNRESET 和代理问题怎么解决",
    "summary": "Claude Code 报「Unable to connect to API」（ConnectionRefused、ENOTFOUND、ECONNRESET 或证书错误）：先弄清它连的是哪个地址，用 curl 测一下，再改 Base URL、代理或 CA 设置。",
    "date": "2026-10-21"
  },
  {
    "slug": "codex-stream-disconnected-before-completion",
    "title": "Codex 提示「stream disconnected before completion」：原因和解决办法",
    "summary": "Codex 先显示「Reconnecting... 1/5」，最后报「stream disconnected before completion」：看冒号后面那段文字，分清是网络、空闲超时、服务端错误、限流还是请求太大。",
    "date": "2026-10-21"
  },
  {
    "slug": "claude-api-529-overloaded-error",
    "title": "Claude API 报 529 overloaded_error（Overloaded）：原因和处理办法",
    "summary": "Claude API 或 Claude Code 报 529 overloaded_error「Overloaded」是什么意思：不是你的限流，也不扣额度。SDK 怎么重试、什么时候换模型、怎么配置备用模型。",
    "date": "2026-10-20"
  },
  {
    "slug": "claude-code-api-error-400-thinking",
    "title": "Claude Code 报「thinking.type.enabled is not supported」等 400 思考错误：原因和解决办法",
    "summary": "Claude Code 报 API Error 400，提示「thinking.type.enabled is not supported」「max_tokens must be greater than thinking.budget_tokens」等思考相关错误：原因和解决办法。",
    "date": "2026-10-20"
  },
  {
    "slug": "claude-code-prompt-is-too-long",
    "title": "Claude Code 提示「Prompt is too long」：原因和解决办法",
    "summary": "Claude Code 报「Prompt is too long」或「Context limit reached · /compact or /clear to continue」是什么意思：上下文窗口被什么占满、怎么腾空间，以及用网关时卡在 200K 的情况。",
    "date": "2026-10-20"
  },
  {
    "slug": "codex-hit-your-usage-limit",
    "title": "Codex 提示「You've hit your usage limit」：额度规则和继续用的办法",
    "summary": "Codex 报「You've hit your usage limit」是什么意思：5 小时窗口和每周上限怎么算，/status 显示还有额度却被拦怎么办，以及买 credits、改用 API Key 或按量付费网关继续写代码。",
    "date": "2026-10-20"
  },
  {
    "slug": "openai-model-not-found",
    "title": "OpenAI / Codex 报 model_not_found（404）：原因和解决办法",
    "summary": "OpenAI API 或 Codex 提示「The model ... does not exist or you do not have access to it」（404 model_not_found）：先查模型 ID、项目权限和请求发到了哪个地址。",
    "date": "2026-10-20"
  },
  {
    "slug": "anthropic-credit-balance-too-low",
    "title": "Anthropic API 报错「Your credit balance is too low」：原因和解决办法",
    "summary": "Anthropic API 和 Claude Code 报「Your credit balance is too low to access the Anthropic API」是什么意思，怎么在 Claude Console 充值、开自动充值、核对 Key 所属组织，Console 绑卡失败时怎么办，以及用 TeamoRouter 按量付费继续调用 Claude（支持支付宝、银行卡）。",
    "date": "2026-10-19"
  },
  {
    "slug": "u-ka-chongzhi-claude",
    "title": "U卡能订阅 Claude 和 ChatGPT 吗？2026 年不办 U卡，用 USDT 直接充值",
    "summary": "想用 U卡（USDT 充值的加密货币借记卡）订阅 Claude Pro、ChatGPT Plus 或充值 API？先看清楚实名、开卡费、拒卡和平台停服这几个坑。只为了用 Claude、GPT 的话，可以不办 U卡，用 USDT 或支付宝直接充值，按量调用。",
    "date": "2026-10-18"
  },
  {
    "slug": "yeka-wildcard-tingfu-zenmeban",
    "title": "野卡停了怎么办？2026 年不用虚拟卡继续用 ChatGPT 和 Claude",
    "summary": "野卡（WildCard）2025 年 7 月停服后，原来靠虚拟卡订阅 ChatGPT Plus、Claude Pro 或充值 API 的用户怎么办？对比换虚拟卡、代充、实体卡和不用卡按量付费几条路，以及用支付宝或 USDT 继续用 GPT、Claude 的具体步骤。",
    "date": "2026-10-17"
  },
  {
    "slug": "pay-claude-with-usdt",
    "title": "用 USDT 充值 Claude API：币安、OKX 等交易所直接转账教程（2026）",
    "summary": "不用海外信用卡，不用办 U 卡，也不用装钱包插件：用币安、OKX 等交易所 App 或任意钱包转 USDT，就能充值调用 Claude、GPT、Gemini 等模型。香港、台湾、新加坡、马来西亚没有海外卡也能付，5 美元起。讲清楚选哪个币和网络（USDT、USDC、ETH，BEP20 从 5 美元起就能用）、提币手续费怎么算、60 分钟订单过期怎么办、TxID 去哪找。",
    "date": "2026-10-16"
  },
  {
    "slug": "gemini-4-argon-api",
    "title": "Gemini 4 Argon API 怎么用：模型 ID、价格、接入方法（支持支付宝与 USDT）",
    "summary": "模型 ID gemini-4-argon、每百万 token 价格、Gemini 4 Argon 适合干什么、OpenAI 兼容格式与 Gemini 原生格式的请求示例，以及支付宝、微信、USDT 充值。",
    "date": "2026-10-13"
  },
  {
    "slug": "gemini-api-unsupported-region",
    "title": "Gemini API 国内怎么用：Key 获取、接入方法与支付宝充值",
    "summary": "Gemini API 国内能不能用、User location is not supported 报错是什么意思、怎么拿到能调用 Gemini 模型的 API Key、怎么接入官方 SDK 和 Gemini CLI，以及支付宝、微信、USDT 充值。",
    "date": "2026-10-13"
  },
  {
    "slug": "claude-haiku-5-5-api-claude-code",
    "title": "Claude Haiku 5.5 API 怎么用：模型 ID、价格、Claude Code 配置（支持支付宝与 USDT）",
    "summary": "模型 ID claude-haiku-5-5、每百万 token 价格、Haiku 5.5 适合干什么、和 Sonnet 5.5 与 GPT-6 Luna 怎么选、在 Claude Code 里设为后台与子代理模型、API 调用示例，以及支付宝、微信、USDT 充值。",
    "date": "2026-10-08"
  },
  {
    "slug": "codex-cli-install-guide",
    "title": "Codex CLI 安装教程（2026）：npm 一条命令，Windows、macOS、Linux 都能装",
    "summary": "Codex CLI 一条命令安装：npm install -g @openai/codex。Windows（PowerShell）、macOS、Linux 的安装步骤，国内 npm 慢换镜像，检查版本、升级与卸载，常见安装报错，以及不用 ChatGPT 账号、用 API Key 接入并用支付宝付款。",
    "date": "2026-10-02"
  }
]

export const BLOG_COUNT = BLOG_POSTS.length
