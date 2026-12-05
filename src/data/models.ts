// Generated from teamorouter.com/models (2026-12-05). Do not edit by hand.
export type Modality = 'text' | 'image' | 'video'

export interface PricePair {
  official: number | null
  ours: number | null
  ladder: boolean
}

export interface Model {
  id: string
  name: string
  href: string | null
  vendor: string | null
  discountLabel: string | null
  discount: number | null
  modality: Modality
  upcoming: boolean
  context: string | null
  input: PricePair
  output: PricePair
  cache: PricePair
  ttftMs: number | null
  tps: number | null
  providers: string[]
  sla: number | null
  safety: string | null
  release: string | null
  raw: string[]
}

export const MODELS: Model[] = [
  {
    "id": "gemini-4-neon",
    "name": "Gemini 4 Neon",
    "href": "/models/gemini-4-neon",
    "vendor": "Google",
    "discountLabel": "1.7折",
    "discount": 1.7,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 3,
      "ours": 0.513,
      "ladder": false
    },
    "output": {
      "official": 15,
      "ours": 2.565,
      "ladder": false
    },
    "cache": {
      "official": 0.15,
      "ours": 0.0257,
      "ladder": false
    },
    "ttftMs": 3879,
    "tps": 150,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.74,
    "safety": "不用于训练",
    "release": "2026年11月18日",
    "raw": [
      "1M",
      "$3 $0.513",
      "$15 $2.565",
      "$0.15 $0.0257",
      "3879ms",
      "150 tok/s",
      "Google Vertex",
      "99.74%",
      "不用于训练",
      "2026年11月18日"
    ]
  },
  {
    "id": "gpt-6.2-astra",
    "name": "GPT 6.2 Astra",
    "href": "/models/gpt-6.2-astra",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 8,
      "ours": 1.28,
      "ladder": true
    },
    "output": {
      "official": 40,
      "ours": 6.4,
      "ladder": false
    },
    "cache": {
      "official": 0.4,
      "ours": 0.064,
      "ladder": false
    },
    "ttftMs": 3363,
    "tps": 48,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月17日",
    "raw": [
      "1M",
      "$8 $1.28 上下文阶梯定价",
      "$40 $6.4",
      "$0.4 $0.064",
      "3363ms",
      "48 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年11月17日"
    ]
  },
  {
    "id": "gpt-6.2-astra-fast",
    "name": "GPT 6.2 Astra (Fast)",
    "href": "/models/gpt-6.2-astra-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 16,
      "ours": 2.56,
      "ladder": true
    },
    "output": {
      "official": 80,
      "ours": 12.8,
      "ladder": false
    },
    "cache": {
      "official": 0.8,
      "ours": 0.128,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月17日",
    "raw": [
      "1M",
      "$16 $2.56 上下文阶梯定价",
      "$80 $12.8",
      "$0.8 $0.128",
      "—",
      "—",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年11月17日"
    ]
  },
  {
    "id": "claude-fable-5-2",
    "name": "Claude Fable 5.2",
    "href": "/models/claude-fable-5-2",
    "vendor": "Anthropic",
    "discountLabel": "3.6折",
    "discount": 3.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 8,
      "ours": 2.88,
      "ladder": false
    },
    "output": {
      "official": 40,
      "ours": 14.4,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.072,
      "ladder": false
    },
    "ttftMs": 2725,
    "tps": 133,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.76,
    "safety": "不用于训练",
    "release": "2026年11月9日",
    "raw": [
      "1M",
      "$8 $2.88",
      "$40 $14.4",
      "$0.2 $0.072",
      "2725ms",
      "133 tok/s",
      "Anthropic Bedrock",
      "99.76%",
      "不用于训练",
      "2026年11月9日"
    ]
  },
  {
    "id": "claude-opus-5-5",
    "name": "Claude Opus 5.5",
    "href": "/models/claude-opus-5-5",
    "vendor": "Anthropic",
    "discountLabel": "3折",
    "discount": 3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 1.196,
      "ladder": false
    },
    "output": {
      "official": 20,
      "ours": 5.98,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.0598,
      "ladder": false
    },
    "ttftMs": 2540,
    "tps": 142,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.89,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1M",
      "$4 $1.196",
      "$20 $5.98",
      "$0.2 $0.0598",
      "2540ms",
      "142 tok/s",
      "Anthropic Bedrock",
      "99.89%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "gemini-4-hydrogen",
    "name": "Gemini 4 Hydrogen",
    "href": "/models/gemini-4-hydrogen",
    "vendor": "Google",
    "discountLabel": "1.7折",
    "discount": 1.7,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.5,
      "ours": 0.2565,
      "ladder": false
    },
    "output": {
      "official": 7.5,
      "ours": 1.2825,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0128,
      "ladder": false
    },
    "ttftMs": 3814,
    "tps": 243,
    "providers": [
      "Vertex"
    ],
    "sla": 99.89,
    "safety": "不用于训练",
    "release": "2026年11月13日",
    "raw": [
      "1M",
      "$1.5 $0.2565",
      "$7.5 $1.2825",
      "$0.075 $0.0128",
      "3814ms",
      "243 tok/s",
      "Vertex",
      "99.89%",
      "不用于训练",
      "2026年11月13日"
    ]
  },
  {
    "id": "gemini-4-hydrogen-free",
    "name": "Gemini 4 Hydrogen福利版",
    "href": "/models/gemini-4-hydrogen-free",
    "vendor": "Google",
    "discountLabel": "0.01折",
    "discount": 0.01,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.5,
      "ours": 0.0015,
      "ladder": false
    },
    "output": {
      "official": 7.5,
      "ours": 0.0075,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0001,
      "ladder": false
    },
    "ttftMs": 3309,
    "tps": 169,
    "providers": [
      "Vertex"
    ],
    "sla": 99.79,
    "safety": "不用于训练",
    "release": "2026年11月13日",
    "raw": [
      "1M",
      "$1.5 $0.0015",
      "$7.5 $0.0075",
      "$0.075 $0.0001",
      "3309ms",
      "169 tok/s",
      "Vertex",
      "99.79%",
      "不用于训练",
      "2026年11月13日"
    ]
  },
  {
    "id": "gemini-4-argon",
    "name": "Gemini 4 Argon",
    "href": "/models/gemini-4-argon",
    "vendor": "Google",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 1.176,
      "ladder": false
    },
    "output": {
      "official": 20,
      "ours": 5.88,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.0588,
      "ladder": false
    },
    "ttftMs": 6069,
    "tps": 237,
    "providers": [
      "Google"
    ],
    "sla": 90.2,
    "safety": "不用于训练",
    "release": "2026年10月13日",
    "raw": [
      "1M",
      "$4 $1.176",
      "$20 $5.88",
      "$0.2 $0.0588",
      "6069ms",
      "237 tok/s",
      "Google",
      "90.20%",
      "不用于训练",
      "2026年10月13日"
    ]
  },
  {
    "id": "gemini-4-carbon",
    "name": "Gemini 4 Carbon",
    "href": "/models/gemini-4-carbon",
    "vendor": "Google",
    "discountLabel": "3.6折",
    "discount": 3.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 1.46,
      "ladder": false
    },
    "output": {
      "official": 20,
      "ours": 7.3,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.073,
      "ladder": false
    },
    "ttftMs": 7445,
    "tps": 154,
    "providers": [
      "Vertex",
      "Google"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月10日",
    "raw": [
      "1M",
      "$4 $1.46",
      "$20 $7.3",
      "$0.2 $0.073",
      "7445ms",
      "154 tok/s",
      "Vertex Google",
      "100.00%",
      "不用于训练",
      "2026年11月10日"
    ]
  },
  {
    "id": "claude-sonnet-5-5",
    "name": "Claude Sonnet 5.5",
    "href": "/models/claude-sonnet-5-5",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.582,
      "ladder": false
    },
    "output": {
      "official": 10,
      "ours": 2.91,
      "ladder": false
    },
    "cache": {
      "official": 0.1,
      "ours": 0.0291,
      "ladder": false
    },
    "ttftMs": 2426,
    "tps": 134,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.72,
    "safety": "不用于训练",
    "release": "2026年9月28日",
    "raw": [
      "1M",
      "$2 $0.582",
      "$10 $2.91",
      "$0.1 $0.0291",
      "2426ms",
      "134 tok/s",
      "Anthropic Bedrock",
      "99.72%",
      "不用于训练",
      "2026年9月28日"
    ]
  },
  {
    "id": "gpt-6.2-sol",
    "name": "GPT 6.2 Sol",
    "href": "/models/gpt-6.2-sol",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.32,
      "ladder": true
    },
    "output": {
      "official": 10,
      "ours": 1.6,
      "ladder": false
    },
    "cache": {
      "official": 0.1,
      "ours": 0.016,
      "ladder": false
    },
    "ttftMs": 2823,
    "tps": 70,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.99,
    "safety": "不用于训练",
    "release": "2026年11月17日",
    "raw": [
      "1M",
      "$2 $0.32 上下文阶梯定价",
      "$10 $1.6",
      "$0.1 $0.016",
      "2823ms",
      "70 tok/s",
      "OpenAI Azure",
      "99.99%",
      "不用于训练",
      "2026年11月17日"
    ]
  },
  {
    "id": "gpt-6.2-sol-fast",
    "name": "GPT 6.2 Sol (Fast)",
    "href": "/models/gpt-6.2-sol-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 0.64,
      "ladder": true
    },
    "output": {
      "official": 20,
      "ours": 3.2,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.032,
      "ladder": false
    },
    "ttftMs": 2931,
    "tps": 69,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月17日",
    "raw": [
      "1M",
      "$4 $0.64 上下文阶梯定价",
      "$20 $3.2",
      "$0.2 $0.032",
      "2931ms",
      "69 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年11月17日"
    ]
  },
  {
    "id": "gpt-6.1-sol",
    "name": "GPT 6.1 Sol",
    "href": "/models/gpt-6.1-sol",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.32,
      "ladder": true
    },
    "output": {
      "official": 10,
      "ours": 1.6,
      "ladder": false
    },
    "cache": {
      "official": 0.1,
      "ours": 0.016,
      "ladder": false
    },
    "ttftMs": 4235,
    "tps": 54,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.99,
    "safety": "不用于训练",
    "release": "2026年9月29日",
    "raw": [
      "1M",
      "$2 $0.32 上下文阶梯定价",
      "$10 $1.6",
      "$0.1 $0.016",
      "4235ms",
      "54 tok/s",
      "OpenAI Azure",
      "99.99%",
      "不用于训练",
      "2026年9月29日"
    ]
  },
  {
    "id": "gpt-6.1-sol-fast",
    "name": "GPT 6.1 Sol (Fast)",
    "href": "/models/gpt-6.1-sol-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 0.64,
      "ladder": true
    },
    "output": {
      "official": 20,
      "ours": 3.2,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.032,
      "ladder": false
    },
    "ttftMs": 4263,
    "tps": 55,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月29日",
    "raw": [
      "1M",
      "$4 $0.64 上下文阶梯定价",
      "$20 $3.2",
      "$0.2 $0.032",
      "4263ms",
      "55 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年9月29日"
    ]
  },
  {
    "id": "deepseek-flash-1017",
    "name": "Deepseek V4.1 Flash 1017",
    "href": "/models/deepseek-flash-1017",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.15,
      "ours": 0.1275,
      "ladder": false
    },
    "output": {
      "official": 0.6,
      "ours": 0.51,
      "ladder": false
    },
    "cache": {
      "official": 0.003,
      "ours": 0.0026,
      "ladder": false
    },
    "ttftMs": 1320,
    "tps": 179,
    "providers": [
      "DeepSeek"
    ],
    "sla": 99.99,
    "safety": "不用于训练",
    "release": "2026年10月17日",
    "raw": [
      "1M",
      "$0.15 $0.1275",
      "$0.6 $0.51",
      "$0.003 $0.0026",
      "1320ms",
      "179 tok/s",
      "DeepSeek",
      "99.99%",
      "不用于训练",
      "2026年10月17日"
    ]
  },
  {
    "id": "gpt-image-2.6-flare-4k-upscale",
    "name": "GPT Image 2.6 Flare 4K Upscale OpenAI",
    "href": "/models/gpt-image-2.6-flare-4k-upscale",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.04,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年11月4日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.04 / 张 官方 $0.20 2 折 2K $0.0286 / 张 官方 $0.20 1.4 折 4K $0.0286 / 张 官方 $0.20 1.4 折",
      "—",
      "—",
      "—",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年11月4日"
    ]
  },
  {
    "id": "gpt-image-2.6-sunburst-4k-upscale",
    "name": "GPT Image 2.6 Sunburst 4K Upscale OpenAI",
    "href": "/models/gpt-image-2.6-sunburst-4k-upscale",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.04,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年11月4日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.04 / 张 官方 $0.20 2 折 2K $0.04 / 张 官方 $0.20 2 折 4K $0.0286 / 张 官方 $0.20 1.4 折",
      "—",
      "19379ms",
      "—",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年11月4日"
    ]
  },
  {
    "id": "gpt-image-2.6-sunburst",
    "name": "GPT Image 2.6 Sunburst OpenAI",
    "href": "/models/gpt-image-2.6-sunburst",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.02,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "99.95%"
    ],
    "sla": null,
    "safety": "2026年11月4日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.02 / 张 官方 $0.20 1 折 2K $0.02 / 张 官方 $0.20 1 折 4K $0.042 / 张 官方 $0.20 2.1 折",
      "—",
      "7077ms",
      "—",
      "OpenAI Azure",
      "99.95%",
      "不用于训练",
      "2026年11月4日"
    ]
  },
  {
    "id": "gpt-image-2.6-flare",
    "name": "GPT Image 2.6 Flare OpenAI",
    "href": "/models/gpt-image-2.6-flare",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.02,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "99.99%"
    ],
    "sla": null,
    "safety": "2026年11月4日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.02 / 张 官方 $0.20 1 折 2K $0.02 / 张 官方 $0.20 1 折 4K $0.0858 / 张 官方 $0.20 4.3 折",
      "—",
      "34201ms",
      "—",
      "OpenAI Azure",
      "99.99%",
      "不用于训练",
      "2026年11月4日"
    ]
  },
  {
    "id": "mj_imagine",
    "name": "Midjourney MJ Midjourney",
    "href": "/models/mj_imagine",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按任务计费",
    "input": {
      "official": 0.123,
      "ours": 0.8,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "按任务计费",
      "1K $0.123 / 任务 标准 $0.80 1.5 折",
      "—",
      "—",
      "—",
      "Midjourney",
      "100.00%",
      "不用于训练",
      "—"
    ]
  },
  {
    "id": "gpt-6.1-terra",
    "name": "GPT 6.1 Terra",
    "href": "/models/gpt-6.1-terra",
    "vendor": "OpenAI",
    "discountLabel": "1.7折",
    "discount": 1.7,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1,
      "ours": 0.171,
      "ladder": true
    },
    "output": {
      "official": 5,
      "ours": 0.855,
      "ladder": false
    },
    "cache": {
      "official": 0.05,
      "ours": 0.0086,
      "ladder": false
    },
    "ttftMs": 3343,
    "tps": 51,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.8,
    "safety": "不用于训练",
    "release": "2026年10月26日",
    "raw": [
      "1M",
      "$1 $0.171 上下文阶梯定价",
      "$5 $0.855",
      "$0.05 $0.0086",
      "3343ms",
      "51 tok/s",
      "OpenAI Azure",
      "99.80%",
      "不用于训练",
      "2026年10月26日"
    ]
  },
  {
    "id": "glm-5.4",
    "name": "GLM-5.4",
    "href": "/models/glm-5.4",
    "vendor": "GLM",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.4,
      "ours": 0.7,
      "ladder": false
    },
    "output": {
      "official": 4.4,
      "ours": 2.2,
      "ladder": false
    },
    "cache": {
      "official": 0.26,
      "ours": 0.13,
      "ladder": false
    },
    "ttftMs": 3216,
    "tps": 104,
    "providers": [
      "Z.AI"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月23日",
    "raw": [
      "1M",
      "$1.4 $0.7",
      "$4.4 $2.2",
      "$0.26 $0.13",
      "3216ms",
      "104 tok/s",
      "Z.AI",
      "100.00%",
      "不用于训练",
      "2026年11月23日"
    ]
  },
  {
    "id": "qwen4-max",
    "name": "Qwen4 Max Qwen",
    "href": "/models/qwen4-max",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.413,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 4.24,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.071,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 1377,
    "tps": 96,
    "providers": [
      "阿里云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月16日",
    "raw": [
      "1M",
      "$1.413",
      "$4.24",
      "$0.071",
      "1377ms",
      "96 tok/s",
      "阿里云",
      "100.00%",
      "不用于训练",
      "2026年11月16日"
    ]
  },
  {
    "id": "gpt-6-sol",
    "name": "GPT-6 Sol",
    "href": "/models/gpt-6-sol",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.32,
      "ladder": true
    },
    "output": {
      "official": 10,
      "ours": 1.6,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.032,
      "ladder": false
    },
    "ttftMs": 7131,
    "tps": 82,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1M",
      "$2 $0.32 上下文阶梯定价",
      "$10 $1.6",
      "$0.2 $0.032",
      "7131ms",
      "82 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "gpt-6-sol-fast",
    "name": "GPT-6 Sol (Fast)",
    "href": "/models/gpt-6-sol-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 4,
      "ours": 0.64,
      "ladder": true
    },
    "output": {
      "official": 20,
      "ours": 3.2,
      "ladder": false
    },
    "cache": {
      "official": 0.4,
      "ours": 0.064,
      "ladder": false
    },
    "ttftMs": 3326,
    "tps": 83,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1M",
      "$4 $0.64 上下文阶梯定价",
      "$20 $3.2",
      "$0.4 $0.064",
      "3326ms",
      "83 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "gpt-6-luna",
    "name": "GPT-6 Luna",
    "href": "/models/gpt-6-luna",
    "vendor": "OpenAI",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.1,
      "ours": 0.05,
      "ladder": true
    },
    "output": {
      "official": 0.5,
      "ours": 0.25,
      "ladder": false
    },
    "cache": {
      "official": 0.01,
      "ours": 0.005,
      "ladder": false
    },
    "ttftMs": 2288,
    "tps": 106,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.93,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1M",
      "$0.1 $0.05 上下文阶梯定价",
      "$0.5 $0.25",
      "$0.01 $0.005",
      "2288ms",
      "106 tok/s",
      "OpenAI Azure",
      "99.93%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "gpt-6-astra",
    "name": "GPT-6 Astra",
    "href": "/models/gpt-6-astra",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 10,
      "ours": 1.6,
      "ladder": true
    },
    "output": {
      "official": 50,
      "ours": 8,
      "ladder": false
    },
    "cache": {
      "official": 1,
      "ours": 0.16,
      "ladder": false
    },
    "ttftMs": 3608,
    "tps": 71,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.79,
    "safety": "不用于训练",
    "release": "2026年9月3日",
    "raw": [
      "1M",
      "$10 $1.6 上下文阶梯定价",
      "$50 $8",
      "$1 $0.16",
      "3608ms",
      "71 tok/s",
      "OpenAI Azure",
      "99.79%",
      "不用于训练",
      "2026年9月3日"
    ]
  },
  {
    "id": "gpt-6-astra-fast",
    "name": "GPT-6 Astra (Fast)",
    "href": "/models/gpt-6-astra-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 20,
      "ours": 3.2,
      "ladder": true
    },
    "output": {
      "official": 100,
      "ours": 16,
      "ladder": false
    },
    "cache": {
      "official": 2,
      "ours": 0.32,
      "ladder": false
    },
    "ttftMs": 11078,
    "tps": 64,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月3日",
    "raw": [
      "1M",
      "$20 $3.2 上下文阶梯定价",
      "$100 $16",
      "$2 $0.32",
      "11078ms",
      "64 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年9月3日"
    ]
  },
  {
    "id": "gpt-5.6-sol",
    "name": "GPT-5.6 Sol",
    "href": "/models/gpt-5.6-sol",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 0.8,
      "ladder": true
    },
    "output": {
      "official": 30,
      "ours": 4.8,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.08,
      "ladder": false
    },
    "ttftMs": 3532,
    "tps": 95,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年7月9日",
    "raw": [
      "1M",
      "$5 $0.8 上下文阶梯定价",
      "$30 $4.8",
      "$0.5 $0.08",
      "3532ms",
      "95 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年7月9日"
    ]
  },
  {
    "id": "gpt-5.6-sol-fast",
    "name": "GPT-5.6 Sol (Fast)",
    "href": "/models/gpt-5.6-sol-fast",
    "vendor": "OpenAI",
    "discountLabel": "1.6折",
    "discount": 1.6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 10,
      "ours": 1.6,
      "ladder": true
    },
    "output": {
      "official": 60,
      "ours": 9.6,
      "ladder": false
    },
    "cache": {
      "official": 1,
      "ours": 0.16,
      "ladder": false
    },
    "ttftMs": 3914,
    "tps": 77,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年7月9日",
    "raw": [
      "1M",
      "$10 $1.6 上下文阶梯定价",
      "$60 $9.6",
      "$1 $0.16",
      "3914ms",
      "77 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年7月9日"
    ]
  },
  {
    "id": "gpt-5.6-terra",
    "name": "GPT-5.6 Terra",
    "href": "/models/gpt-5.6-terra",
    "vendor": "OpenAI",
    "discountLabel": "1.7折",
    "discount": 1.7,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.342,
      "ladder": true
    },
    "output": {
      "official": 12,
      "ours": 2.052,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.0342,
      "ladder": false
    },
    "ttftMs": 1988,
    "tps": 90,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 99.09,
    "safety": "不用于训练",
    "release": "2026年7月9日",
    "raw": [
      "1M",
      "$2 $0.342 上下文阶梯定价",
      "$12 $2.052",
      "$0.2 $0.0342",
      "1988ms",
      "90 tok/s",
      "OpenAI Azure",
      "99.09%",
      "不用于训练",
      "2026年7月9日"
    ]
  },
  {
    "id": "gpt-5.6-luna",
    "name": "GPT-5.6 Luna",
    "href": "/models/gpt-5.6-luna",
    "vendor": "OpenAI",
    "discountLabel": "6折",
    "discount": 6,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.2,
      "ours": 0.12,
      "ladder": true
    },
    "output": {
      "official": 1.2,
      "ours": 0.72,
      "ladder": false
    },
    "cache": {
      "official": 0.02,
      "ours": 0.012,
      "ladder": false
    },
    "ttftMs": 940,
    "tps": 161,
    "providers": [
      "OpenAI"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年7月9日",
    "raw": [
      "1M",
      "$0.2 $0.12 上下文阶梯定价",
      "$1.2 $0.72",
      "$0.02 $0.012",
      "940ms",
      "161 tok/s",
      "OpenAI",
      "100.00%",
      "不用于训练",
      "2026年7月9日"
    ]
  },
  {
    "id": "gpt-5.5",
    "name": "GPT-5.5",
    "href": "/models/gpt-5.5",
    "vendor": "OpenAI",
    "discountLabel": "6.2折",
    "discount": 6.2,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 3.08,
      "ladder": true
    },
    "output": {
      "official": 30,
      "ours": 18.48,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.308,
      "ladder": false
    },
    "ttftMs": 1948,
    "tps": 110,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年4月23日",
    "raw": [
      "1M",
      "$5 $3.08 上下文阶梯定价",
      "$30 $18.48",
      "$0.5 $0.308",
      "1948ms",
      "110 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年4月23日"
    ]
  },
  {
    "id": "gpt-5.4-mini",
    "name": "GPT-5.4-Mini",
    "href": "/models/gpt-5.4-mini",
    "vendor": "OpenAI",
    "discountLabel": "8.2折",
    "discount": 8.2,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.75,
      "ours": 0.618,
      "ladder": false
    },
    "output": {
      "official": 4.5,
      "ours": 3.708,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0618,
      "ladder": false
    },
    "ttftMs": 1754,
    "tps": 143,
    "providers": [
      "OpenAI"
    ],
    "sla": 99.88,
    "safety": "不用于训练",
    "release": "2026年3月17日",
    "raw": [
      "1M",
      "$0.75 $0.618",
      "$4.5 $3.708",
      "$0.075 $0.0618",
      "1754ms",
      "143 tok/s",
      "OpenAI",
      "99.88%",
      "不用于训练",
      "2026年3月17日"
    ]
  },
  {
    "id": "gpt-5.4",
    "name": "GPT-5.4",
    "href": "/models/gpt-5.4",
    "vendor": "OpenAI",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2.5,
      "ours": 1.5775,
      "ladder": true
    },
    "output": {
      "official": 15,
      "ours": 9.465,
      "ladder": false
    },
    "cache": {
      "official": 0.25,
      "ours": 0.1578,
      "ladder": false
    },
    "ttftMs": 1092,
    "tps": 87,
    "providers": [
      "OpenAI",
      "Azure"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年3月5日",
    "raw": [
      "1M",
      "$2.5 $1.5775 上下文阶梯定价",
      "$15 $9.465",
      "$0.25 $0.1578",
      "1092ms",
      "87 tok/s",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年3月5日"
    ]
  },
  {
    "id": "gpt-image-2.5-sunburst",
    "name": "GPT Image 2.5 Sunburst OpenAI",
    "href": "/models/gpt-image-2.5-sunburst",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.0246,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "99.95%"
    ],
    "sla": null,
    "safety": "2026年9月8日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.0246 / 张 官方 $0.20 1.2 折 2K $0.0208 / 张 官方 $0.20 1 折 4K $0.098 / 张 官方 $0.20 4.9 折",
      "—",
      "35820ms",
      "—",
      "OpenAI Azure",
      "99.95%",
      "不用于训练",
      "2026年9月8日"
    ]
  },
  {
    "id": "gpt-image-2.5-sunburst-4k-upscale",
    "name": "GPT Image 2.5 Sunburst 4K Upscale OpenAI",
    "href": "/models/gpt-image-2.5-sunburst-4k-upscale",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.0286,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年9月8日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.0286 / 张 官方 $0.20 1.4 折 2K $0.0286 / 张 官方 $0.20 1.4 折 4K $0.0286 / 张 官方 $0.20 1.4 折",
      "—",
      "—",
      "—",
      "OpenAI",
      "100.00%",
      "不用于训练",
      "2026年9月8日"
    ]
  },
  {
    "id": "gpt-image-2.5-flare",
    "name": "GPT Image 2.5 Flare OpenAI",
    "href": "/models/gpt-image-2.5-flare",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.02,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年9月8日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.02 / 张 官方 $0.20 1 折 2K $0.02 / 张 官方 $0.20 1 折 4K $0.0904 / 张 官方 $0.20 4.5 折",
      "—",
      "31246ms",
      "—",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年9月8日"
    ]
  },
  {
    "id": "gpt-image-2.5-flare-4k-upscale",
    "name": "GPT Image 2.5 Flare 4K Upscale OpenAI",
    "href": "/models/gpt-image-2.5-flare-4k-upscale",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.0286,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年9月8日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.0286 / 张 官方 $0.20 1.4 折 2K $0.0286 / 张 官方 $0.20 1.4 折 4K $0.0286 / 张 官方 $0.20 1.4 折",
      "—",
      "—",
      "—",
      "OpenAI",
      "100.00%",
      "不用于训练",
      "2026年9月8日"
    ]
  },
  {
    "id": "gpt-image-2",
    "name": "GPT Image 2 OpenAI",
    "href": "/models/gpt-image-2",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.02,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年4月21日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.02 / 张 官方 $0.20 1 折 2K $0.023 / 张 官方 $0.20 1.1 折 4K $0.0938 / 张 官方 $0.20 4.7 折",
      "—",
      "—",
      "—",
      "OpenAI Azure",
      "100.00%",
      "不用于训练",
      "2026年4月21日"
    ]
  },
  {
    "id": "gpt-image-2-4k-upscale",
    "name": "GPT Image 2 4K Upscale OpenAI",
    "href": "/models/gpt-image-2-4k-upscale",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "image",
    "upcoming": false,
    "context": "按张计费",
    "input": {
      "official": 0.0286,
      "ours": 0.2,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "100.00%"
    ],
    "sla": null,
    "safety": "2026年4月21日",
    "release": null,
    "raw": [
      "按张计费",
      "1K $0.0286 / 张 官方 $0.20 1.4 折 2K $0.0286 / 张 官方 $0.20 1.4 折 4K $0.0286 / 张 官方 $0.20 1.4 折",
      "—",
      "—",
      "—",
      "OpenAI",
      "100.00%",
      "不用于训练",
      "2026年4月21日"
    ]
  },
  {
    "id": "jev-1.14.0",
    "name": "Jev 1.14.0 TypeSafe",
    "href": "/models/jev-1.14.0",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "64K",
    "input": {
      "official": 0.084,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 0,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "TypeSafe"
    ],
    "sla": 99.64,
    "safety": "不用于训练",
    "release": "2026年10月14日",
    "raw": [
      "64K",
      "$0.084",
      "$0",
      "—",
      "—",
      "—",
      "TypeSafe",
      "99.64%",
      "不用于训练",
      "2026年10月14日"
    ]
  },
  {
    "id": "jev-1.13.0",
    "name": "Jev 1.13.0 TypeSafe",
    "href": "/models/jev-1.13.0",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "64K",
    "input": {
      "official": 0.084,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 0,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [
      "TypeSafe"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月15日",
    "raw": [
      "64K",
      "$0.084",
      "$0",
      "—",
      "—",
      "—",
      "TypeSafe",
      "100.00%",
      "不用于训练",
      "2026年9月15日"
    ]
  },
  {
    "id": "hy4-flash",
    "name": "HY4 Flash",
    "href": "/models/hy4-flash",
    "vendor": "Tencent",
    "discountLabel": "8折",
    "discount": 8,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.0714,
      "ours": 0.0571,
      "ladder": false
    },
    "output": {
      "official": 0.2857,
      "ours": 0.2286,
      "ladder": false
    },
    "cache": {
      "official": 0.0029,
      "ours": 0.0023,
      "ladder": false
    },
    "ttftMs": 1723,
    "tps": 243,
    "providers": [
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月16日",
    "raw": [
      "1,048,576",
      "$0.0714 $0.0571",
      "$0.2857 $0.2286",
      "$0.0029 $0.0023",
      "1723ms",
      "243 tok/s",
      "腾讯云",
      "100.00%",
      "不用于训练",
      "2026年11月16日"
    ]
  },
  {
    "id": "hy4",
    "name": "HY4",
    "href": "/models/hy4",
    "vendor": "Tencent",
    "discountLabel": "8折",
    "discount": 8,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.8571,
      "ours": 0.6857,
      "ladder": false
    },
    "output": {
      "official": 2.5714,
      "ours": 2.0571,
      "ladder": false
    },
    "cache": {
      "official": 0.0429,
      "ours": 0.0343,
      "ladder": false
    },
    "ttftMs": 1588,
    "tps": 79,
    "providers": [
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年11月4日",
    "raw": [
      "1,048,576",
      "$0.8571 $0.6857",
      "$2.5714 $2.0571",
      "$0.0429 $0.0343",
      "1588ms",
      "79 tok/s",
      "腾讯云",
      "100.00%",
      "不用于训练",
      "2026年11月4日"
    ]
  },
  {
    "id": "doubao-seed-2.1-pro",
    "name": "Doubao Seed 2.1 Pro",
    "href": "/models/doubao-seed-2.1-pro",
    "vendor": "ByteDance",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.8571,
      "ours": 0.4286,
      "ladder": false
    },
    "output": {
      "official": 4.2857,
      "ours": 2.1429,
      "ladder": false
    },
    "cache": {
      "official": 0.1714,
      "ours": 0.0857,
      "ladder": false
    },
    "ttftMs": 3750,
    "tps": 50,
    "providers": [
      "火山引擎"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年6月23日",
    "raw": [
      "1,048,576",
      "$0.8571 $0.4286",
      "$4.2857 $2.1429",
      "$0.1714 $0.0857",
      "3750ms",
      "50 tok/s",
      "火山引擎",
      "100.00%",
      "不用于训练",
      "2026年6月23日"
    ]
  },
  {
    "id": "doubao-seed-2.1-lite",
    "name": "Doubao Seed 2.1 Lite",
    "href": "/models/doubao-seed-2.1-lite",
    "vendor": "ByteDance",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.1143,
      "ours": 0.0571,
      "ladder": false
    },
    "output": {
      "official": 0.3857,
      "ours": 0.1929,
      "ladder": false
    },
    "cache": {
      "official": 0.0229,
      "ours": 0.0114,
      "ladder": false
    },
    "ttftMs": 2382,
    "tps": 76,
    "providers": [
      "火山引擎"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年6月23日",
    "raw": [
      "1,048,576",
      "$0.1143 $0.0571",
      "$0.3857 $0.1929",
      "$0.0229 $0.0114",
      "2382ms",
      "76 tok/s",
      "火山引擎",
      "100.00%",
      "不用于训练",
      "2026年6月23日"
    ]
  },
  {
    "id": "doubao-seed-2.0-lite",
    "name": "Doubao Seed 2.0 Lite ByteDance",
    "href": "/models/doubao-seed-2.0-lite",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "256K",
    "input": {
      "official": 0.0857,
      "ours": null,
      "ladder": true
    },
    "output": {
      "official": 0.5143,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.0171,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 1330,
    "tps": 51,
    "providers": [
      "火山引擎"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年2月14日",
    "raw": [
      "256K",
      "$0.0857 上下文阶梯定价",
      "$0.5143",
      "$0.0171",
      "1330ms",
      "51 tok/s",
      "火山引擎",
      "100.00%",
      "不用于训练",
      "2026年2月14日"
    ]
  },
  {
    "id": "minimax-m3.1-flash",
    "name": "MiniMax M3.1 Flash",
    "href": "/models/minimax-m3.1-flash",
    "vendor": "MiniMax",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.15,
      "ours": 0.075,
      "ladder": false
    },
    "output": {
      "official": 0.6,
      "ours": 0.3,
      "ladder": false
    },
    "cache": {
      "official": 0.015,
      "ours": 0.0075,
      "ladder": false
    },
    "ttftMs": 3219,
    "tps": 203,
    "providers": [
      "MiniMax"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年10月19日",
    "raw": [
      "1M",
      "$0.15 $0.075",
      "$0.6 $0.3",
      "$0.015 $0.0075",
      "3219ms",
      "203 tok/s",
      "MiniMax",
      "100.00%",
      "不用于训练",
      "2026年10月19日"
    ]
  },
  {
    "id": "kimi-k3.1-pro",
    "name": "Kimi K3.1 Pro",
    "href": "/models/kimi-k3.1-pro",
    "vendor": "Moonshot",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 1,
      "ladder": false
    },
    "output": {
      "official": 10,
      "ours": 5,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.1,
      "ladder": false
    },
    "ttftMs": 6817,
    "tps": 47,
    "providers": [
      "Moonshot"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年10月23日",
    "raw": [
      "1M",
      "$2 $1",
      "$10 $5",
      "$0.2 $0.1",
      "6817ms",
      "47 tok/s",
      "Moonshot",
      "100.00%",
      "不用于训练",
      "2026年10月23日"
    ]
  },
  {
    "id": "qwen3.8-max",
    "name": "Qwen3.8 Max",
    "href": "/models/qwen3.8-max",
    "vendor": "Qwen",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.7143,
      "ours": 0.8572,
      "ladder": false
    },
    "output": {
      "official": 5.1429,
      "ours": 2.5715,
      "ladder": false
    },
    "cache": {
      "official": 0.2143,
      "ours": 0.1072,
      "ladder": false
    },
    "ttftMs": 5805,
    "tps": 41,
    "providers": [
      "阿里云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年8月3日",
    "raw": [
      "1M",
      "$1.7143 $0.8572",
      "$5.1429 $2.5715",
      "$0.2143 $0.1072",
      "5805ms",
      "41 tok/s",
      "阿里云",
      "100.00%",
      "不用于训练",
      "2026年8月3日"
    ]
  },
  {
    "id": "qwen3.8-flash",
    "name": "Qwen3.8 Flash",
    "href": "/models/qwen3.8-flash",
    "vendor": "Qwen",
    "discountLabel": "5.8折",
    "discount": 5.8,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.1143,
      "ours": 0.066,
      "ladder": false
    },
    "output": {
      "official": 0.3857,
      "ours": 0.2225,
      "ladder": false
    },
    "cache": {
      "official": 0.0143,
      "ours": 0.0083,
      "ladder": false
    },
    "ttftMs": 2919,
    "tps": 81,
    "providers": [
      "阿里云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年8月26日",
    "raw": [
      "1M",
      "$0.1143 $0.066",
      "$0.3857 $0.2225",
      "$0.0143 $0.0083",
      "2919ms",
      "81 tok/s",
      "阿里云",
      "100.00%",
      "不用于训练",
      "2026年8月26日"
    ]
  },
  {
    "id": "qwen3.7-max",
    "name": "Qwen 3.7 Max",
    "href": "/models/qwen3.7-max",
    "vendor": "Qwen",
    "discountLabel": "6.7折",
    "discount": 6.7,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.7143,
      "ours": 1.1434,
      "ladder": false
    },
    "output": {
      "official": 5.1429,
      "ours": 3.4303,
      "ladder": false
    },
    "cache": {
      "official": 0.3429,
      "ours": 0.2287,
      "ladder": false
    },
    "ttftMs": 4756,
    "tps": 140,
    "providers": [
      "阿里云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年5月20日",
    "raw": [
      "1M",
      "$1.7143 $1.1434",
      "$5.1429 $3.4303",
      "$0.3429 $0.2287",
      "4756ms",
      "140 tok/s",
      "阿里云",
      "100.00%",
      "不用于训练",
      "2026年5月20日"
    ]
  },
  {
    "id": "qwen3.7-flash",
    "name": "Qwen3.7 Flash Qwen",
    "href": "/models/qwen3.7-flash",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.0286,
      "ours": null,
      "ladder": true
    },
    "output": {
      "official": 0.1143,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.0057,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 549,
    "tps": 101,
    "providers": [
      "阿里云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年7月21日",
    "raw": [
      "1M",
      "$0.0286 上下文阶梯定价",
      "$0.1143",
      "$0.0057",
      "549ms",
      "101 tok/s",
      "阿里云",
      "100.00%",
      "不用于训练",
      "2026年7月21日"
    ]
  },
  {
    "id": "gemini-3-pro-image",
    "name": "Gemini 3 Pro Image",
    "href": "/models/gemini-3-pro-image",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "image",
    "upcoming": false,
    "context": "-",
    "input": {
      "official": 2,
      "ours": 1.26,
      "ladder": false
    },
    "output": {
      "official": 120,
      "ours": 75.6,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 4263,
    "tps": 103,
    "providers": [
      "Google"
    ],
    "sla": 84.62,
    "safety": "不用于训练",
    "release": "2025年11月20日",
    "raw": [
      "-",
      "$2 $1.26",
      "$120 $75.6",
      "—",
      "4263ms",
      "103 tok/s",
      "Google",
      "84.62%",
      "不用于训练",
      "2025年11月20日"
    ]
  },
  {
    "id": "mimo-v2.6-pro",
    "name": "MiMo V2.6 Pro",
    "href": "/models/mimo-v2.6-pro",
    "vendor": "Xiaomi",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.4286,
      "ours": 0.2143,
      "ladder": false
    },
    "output": {
      "official": 0.8571,
      "ours": 0.4286,
      "ladder": false
    },
    "cache": {
      "official": 0.0036,
      "ours": 0.0018,
      "ladder": false
    },
    "ttftMs": 2379,
    "tps": 116,
    "providers": [
      "Xiaomi"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1,048,576",
      "$0.4286 $0.2143",
      "$0.8571 $0.4286",
      "$0.0036 $0.0018",
      "2379ms",
      "116 tok/s",
      "Xiaomi",
      "100.00%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "mimo-v2.6-flash",
    "name": "MiMo V2.6 Flash",
    "href": "/models/mimo-v2.6-flash",
    "vendor": "Xiaomi",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1,048,576",
    "input": {
      "official": 0.1429,
      "ours": 0.0715,
      "ladder": false
    },
    "output": {
      "official": 0.2857,
      "ours": 0.1429,
      "ladder": false
    },
    "cache": {
      "official": 0.0029,
      "ours": 0.0014,
      "ladder": false
    },
    "ttftMs": 2584,
    "tps": 146,
    "providers": [
      "Xiaomi"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月22日",
    "raw": [
      "1,048,576",
      "$0.1429 $0.0715",
      "$0.2857 $0.1429",
      "$0.0029 $0.0014",
      "2584ms",
      "146 tok/s",
      "Xiaomi",
      "100.00%",
      "不用于训练",
      "2026年9月22日"
    ]
  },
  {
    "id": "MiniMax-M3",
    "name": "MiniMax M3",
    "href": "/models/MiniMax-M3",
    "vendor": "MiniMax",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.3,
      "ours": 0.15,
      "ladder": true
    },
    "output": {
      "official": 1.2,
      "ours": 0.6,
      "ladder": false
    },
    "cache": {
      "official": 0.06,
      "ours": 0.03,
      "ladder": false
    },
    "ttftMs": 6805,
    "tps": 126,
    "providers": [
      "MiniMax"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年6月1日",
    "raw": [
      "1M",
      "$0.3 $0.15 上下文阶梯定价",
      "$1.2 $0.6",
      "$0.06 $0.03",
      "6805ms",
      "126 tok/s",
      "MiniMax",
      "100.00%",
      "不用于训练",
      "2026年6月1日"
    ]
  },
  {
    "id": "grok-4.7",
    "name": "Grok 4.7",
    "href": "/models/grok-4.7",
    "vendor": "Xai",
    "discountLabel": "1.5折",
    "discount": 1.5,
    "modality": "text",
    "upcoming": false,
    "context": "500K",
    "input": {
      "official": 2,
      "ours": 0.3,
      "ladder": true
    },
    "output": {
      "official": 6,
      "ours": 0.9,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.075,
      "ladder": false
    },
    "ttftMs": 3398,
    "tps": 56,
    "providers": [
      "xAI"
    ],
    "sla": 98.94,
    "safety": "不用于训练",
    "release": "2026年9月21日",
    "raw": [
      "500K",
      "$2 $0.3 上下文阶梯定价",
      "$6 $0.9",
      "$0.5 $0.075",
      "3398ms",
      "56 tok/s",
      "xAI",
      "98.94%",
      "不用于训练",
      "2026年9月21日"
    ]
  },
  {
    "id": "gemini-nano-banana-2.1",
    "name": "Nano Banana 2.1",
    "href": "/models/gemini-nano-banana-2.1",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "image",
    "upcoming": false,
    "context": "-",
    "input": {
      "official": 1.5,
      "ours": 0.945,
      "ladder": false
    },
    "output": {
      "official": 30,
      "ours": 18.9,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 13539,
    "tps": 50,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.28,
    "safety": "不用于训练",
    "release": "2026年10月6日",
    "raw": [
      "-",
      "$1.5 $0.945",
      "$30 $18.9",
      "—",
      "13539ms",
      "50 tok/s",
      "Google Vertex",
      "99.28%",
      "不用于训练",
      "2026年10月6日"
    ]
  },
  {
    "id": "claude-haiku-5-5",
    "name": "Claude Haiku 5.5",
    "href": "/models/claude-haiku-5-5",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.1,
      "ours": 0.029,
      "ladder": true
    },
    "output": {
      "official": 0.5,
      "ours": 0.145,
      "ladder": false
    },
    "cache": {
      "official": 0.01,
      "ours": 0.0029,
      "ladder": false
    },
    "ttftMs": 1951,
    "tps": 106,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.91,
    "safety": "不用于训练",
    "release": "2026年10月7日",
    "raw": [
      "1M",
      "$0.1 $0.029 上下文阶梯定价",
      "$0.5 $0.145",
      "$0.01 $0.0029",
      "1951ms",
      "106 tok/s",
      "Anthropic Bedrock",
      "99.91%",
      "不用于训练",
      "2026年10月7日"
    ]
  },
  {
    "id": "claude-opus-5",
    "name": "Claude Opus 5",
    "href": "/models/claude-opus-5",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 1.445,
      "ladder": false
    },
    "output": {
      "official": 25,
      "ours": 7.225,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.1445,
      "ladder": false
    },
    "ttftMs": 2130,
    "tps": 135,
    "providers": [
      "Anthropic",
      "Bedrock",
      "Vertex"
    ],
    "sla": 99.93,
    "safety": "不用于训练",
    "release": "2026年7月24日",
    "raw": [
      "1M",
      "$5 $1.445",
      "$25 $7.225",
      "$0.5 $0.1445",
      "2130ms",
      "135 tok/s",
      "Anthropic Bedrock Vertex",
      "99.93%",
      "不用于训练",
      "2026年7月24日"
    ]
  },
  {
    "id": "claude-fable-5-1",
    "name": "Claude Fable 5.1",
    "href": "/models/claude-fable-5-1",
    "vendor": "Anthropic",
    "discountLabel": "3折",
    "discount": 3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 10,
      "ours": 2.99,
      "ladder": false
    },
    "output": {
      "official": 50,
      "ours": 14.95,
      "ladder": false
    },
    "cache": {
      "official": 0.25,
      "ours": 0.0748,
      "ladder": false
    },
    "ttftMs": 2370,
    "tps": 126,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.83,
    "safety": "不用于训练",
    "release": "2026年9月15日",
    "raw": [
      "1M",
      "$10 $2.99",
      "$50 $14.95",
      "$0.25 $0.0748",
      "2370ms",
      "126 tok/s",
      "Anthropic Bedrock",
      "99.83%",
      "不用于训练",
      "2026年9月15日"
    ]
  },
  {
    "id": "claude-fable-5",
    "name": "Claude Fable 5",
    "href": "/models/claude-fable-5",
    "vendor": "Anthropic",
    "discountLabel": "3折",
    "discount": 3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 10,
      "ours": 3,
      "ladder": false
    },
    "output": {
      "official": 50,
      "ours": 15,
      "ladder": false
    },
    "cache": {
      "official": 1,
      "ours": 0.3,
      "ladder": false
    },
    "ttftMs": 2053,
    "tps": 138,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.66,
    "safety": "不用于训练",
    "release": "2026年6月9日",
    "raw": [
      "1M",
      "$10 $3",
      "$50 $15",
      "$1 $0.3",
      "2053ms",
      "138 tok/s",
      "Anthropic Bedrock",
      "99.66%",
      "不用于训练",
      "2026年6月9日"
    ]
  },
  {
    "id": "claude-sonnet-5",
    "name": "Claude Sonnet 5",
    "href": "/models/claude-sonnet-5",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 0.572,
      "ladder": false
    },
    "output": {
      "official": 10,
      "ours": 2.86,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.0572,
      "ladder": false
    },
    "ttftMs": 2075,
    "tps": 134,
    "providers": [
      "Anthropic",
      "Bedrock",
      "Vertex"
    ],
    "sla": 99.94,
    "safety": "不用于训练",
    "release": "2026年6月30日",
    "raw": [
      "1M",
      "$2 $0.572",
      "$10 $2.86",
      "$0.2 $0.0572",
      "2075ms",
      "134 tok/s",
      "Anthropic Bedrock Vertex",
      "99.94%",
      "不用于训练",
      "2026年6月30日"
    ]
  },
  {
    "id": "claude-opus-4-8",
    "name": "Claude Opus 4.8",
    "href": "/models/claude-opus-4-8",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 1.43,
      "ladder": false
    },
    "output": {
      "official": 25,
      "ours": 7.15,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.143,
      "ladder": false
    },
    "ttftMs": 2219,
    "tps": 146,
    "providers": [
      "Anthropic",
      "Bedrock",
      "Vertex"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年5月28日",
    "raw": [
      "1M",
      "$5 $1.43",
      "$25 $7.15",
      "$0.5 $0.143",
      "2219ms",
      "146 tok/s",
      "Anthropic Bedrock Vertex",
      "100.00%",
      "不用于训练",
      "2026年5月28日"
    ]
  },
  {
    "id": "claude-opus-4-7",
    "name": "Claude Opus 4.7",
    "href": "/models/claude-opus-4-7",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 1.43,
      "ladder": false
    },
    "output": {
      "official": 25,
      "ours": 7.15,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.143,
      "ladder": false
    },
    "ttftMs": 2017,
    "tps": 131,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 99.61,
    "safety": "不用于训练",
    "release": "2026年4月16日",
    "raw": [
      "1M",
      "$5 $1.43",
      "$25 $7.15",
      "$0.5 $0.143",
      "2017ms",
      "131 tok/s",
      "Anthropic Bedrock",
      "99.61%",
      "不用于训练",
      "2026年4月16日"
    ]
  },
  {
    "id": "claude-sonnet-4-6",
    "name": "Claude Sonnet 4.6",
    "href": "/models/claude-sonnet-4-6",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 3,
      "ours": 0.858,
      "ladder": false
    },
    "output": {
      "official": 15,
      "ours": 4.29,
      "ladder": false
    },
    "cache": {
      "official": 0.3,
      "ours": 0.0858,
      "ladder": false
    },
    "ttftMs": 1970,
    "tps": 127,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年2月17日",
    "raw": [
      "1M",
      "$3 $0.858",
      "$15 $4.29",
      "$0.3 $0.0858",
      "1970ms",
      "127 tok/s",
      "Anthropic Bedrock",
      "100.00%",
      "不用于训练",
      "2026年2月17日"
    ]
  },
  {
    "id": "claude-opus-4-6",
    "name": "Claude Opus 4.6",
    "href": "/models/claude-opus-4-6",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 5,
      "ours": 1.43,
      "ladder": false
    },
    "output": {
      "official": 25,
      "ours": 7.15,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.143,
      "ladder": false
    },
    "ttftMs": 2277,
    "tps": 102,
    "providers": [
      "Anthropic"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年2月5日",
    "raw": [
      "1M",
      "$5 $1.43",
      "$25 $7.15",
      "$0.5 $0.143",
      "2277ms",
      "102 tok/s",
      "Anthropic",
      "100.00%",
      "不用于训练",
      "2026年2月5日"
    ]
  },
  {
    "id": "claude-haiku-4-5",
    "name": "Claude Haiku 4.5",
    "href": "/models/claude-haiku-4-5",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "200K",
    "input": {
      "official": 1,
      "ours": 0.29,
      "ladder": false
    },
    "output": {
      "official": 5,
      "ours": 1.45,
      "ladder": false
    },
    "cache": {
      "official": 0.1,
      "ours": 0.029,
      "ladder": false
    },
    "ttftMs": 2318,
    "tps": 97,
    "providers": [
      "Anthropic",
      "Bedrock"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2025年10月15日",
    "raw": [
      "200K",
      "$1 $0.29",
      "$5 $1.45",
      "$0.1 $0.029",
      "2318ms",
      "97 tok/s",
      "Anthropic Bedrock",
      "100.00%",
      "不用于训练",
      "2025年10月15日"
    ]
  },
  {
    "id": "claude-haiku-4-5-20251001",
    "name": "Claude Haiku 4.5 (20251001)",
    "href": "/models/claude-haiku-4-5-20251001",
    "vendor": "Anthropic",
    "discountLabel": "2.9折",
    "discount": 2.9,
    "modality": "text",
    "upcoming": false,
    "context": "-",
    "input": {
      "official": 1,
      "ours": 0.29,
      "ladder": false
    },
    "output": {
      "official": 5,
      "ours": 1.45,
      "ladder": false
    },
    "cache": {
      "official": 0.1,
      "ours": 0.029,
      "ladder": false
    },
    "ttftMs": 1933,
    "tps": 103,
    "providers": [
      "Anthropic"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2025年10月15日",
    "raw": [
      "-",
      "$1 $0.29",
      "$5 $1.45",
      "$0.1 $0.029",
      "1933ms",
      "103 tok/s",
      "Anthropic",
      "100.00%",
      "不用于训练",
      "2025年10月15日"
    ]
  },
  {
    "id": "gemini-3.8-flash",
    "name": "Gemini 3.8 Flash",
    "href": "/models/gemini-3.8-flash",
    "vendor": "Google",
    "discountLabel": "1折",
    "discount": 1,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.75,
      "ours": 0.0773,
      "ladder": false
    },
    "output": {
      "official": 3.75,
      "ours": 0.3863,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0077,
      "ladder": false
    },
    "ttftMs": 3565,
    "tps": 156,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.99,
    "safety": "不用于训练",
    "release": "2026年9月2日",
    "raw": [
      "1M",
      "$0.75 $0.0773",
      "$3.75 $0.3863",
      "$0.075 $0.0077",
      "3565ms",
      "156 tok/s",
      "Google Vertex",
      "99.99%",
      "不用于训练",
      "2026年9月2日"
    ]
  },
  {
    "id": "gemini-3.8-flash",
    "name": "Gemini Flash Latest",
    "href": "/models/gemini-3.8-flash",
    "vendor": "Google · 指向 Gemini 3.8 Flash",
    "discountLabel": "1折",
    "discount": 1,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.75,
      "ours": 0.0773,
      "ladder": false
    },
    "output": {
      "official": 3.75,
      "ours": 0.3863,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0077,
      "ladder": false
    },
    "ttftMs": 3565,
    "tps": 156,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.99,
    "safety": "不用于训练",
    "release": "2026年9月2日",
    "raw": [
      "1M",
      "$0.75 $0.0773",
      "$3.75 $0.3863",
      "$0.075 $0.0077",
      "3565ms",
      "156 tok/s",
      "Google Vertex",
      "99.99%",
      "不用于训练",
      "2026年9月2日"
    ]
  },
  {
    "id": "gemini-3.7-flash",
    "name": "Gemini 3.7 Flash",
    "href": "/models/gemini-3.7-flash",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.75,
      "ours": 0.4718,
      "ladder": false
    },
    "output": {
      "official": 3.75,
      "ours": 2.3588,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0472,
      "ladder": false
    },
    "ttftMs": 2693,
    "tps": 98,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 97.52,
    "safety": "不用于训练",
    "release": "2026年8月13日",
    "raw": [
      "1M",
      "$0.75 $0.4718",
      "$3.75 $2.3588",
      "$0.075 $0.0472",
      "2693ms",
      "98 tok/s",
      "Google Vertex",
      "97.52%",
      "不用于训练",
      "2026年8月13日"
    ]
  },
  {
    "id": "gemini-3.6-flash",
    "name": "Gemini 3.6 Flash",
    "href": "/models/gemini-3.6-flash",
    "vendor": "Google",
    "discountLabel": "6.8折",
    "discount": 6.8,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.75,
      "ours": 0.5063,
      "ladder": false
    },
    "output": {
      "official": 3.75,
      "ours": 2.5313,
      "ladder": false
    },
    "cache": {
      "official": 0.075,
      "ours": 0.0506,
      "ladder": false
    },
    "ttftMs": 5650,
    "tps": 379,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 78.57,
    "safety": "不用于训练",
    "release": "2026年7月21日",
    "raw": [
      "1M",
      "$0.75 $0.5063",
      "$3.75 $2.5313",
      "$0.075 $0.0506",
      "5650ms",
      "379 tok/s",
      "Google Vertex",
      "78.57%",
      "不用于训练",
      "2026年7月21日"
    ]
  },
  {
    "id": "gemini-3.5-flash",
    "name": "Gemini 3.5 Flash",
    "href": "/models/gemini-3.5-flash",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.5,
      "ours": 0.9435,
      "ladder": false
    },
    "output": {
      "official": 9,
      "ours": 5.661,
      "ladder": false
    },
    "cache": {
      "official": 0.15,
      "ours": 0.0944,
      "ladder": false
    },
    "ttftMs": 1559,
    "tps": 158,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年5月19日",
    "raw": [
      "1M",
      "$1.5 $0.9435",
      "$9 $5.661",
      "$0.15 $0.0944",
      "1559ms",
      "158 tok/s",
      "Google Vertex",
      "100.00%",
      "不用于训练",
      "2026年5月19日"
    ]
  },
  {
    "id": "gemini-3.5-flash-lite",
    "name": "Gemini 3.5 Flash Lite",
    "href": "/models/gemini-3.5-flash-lite",
    "vendor": "Google",
    "discountLabel": "1.4折",
    "discount": 1.4,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.3,
      "ours": 0.0429,
      "ladder": false
    },
    "output": {
      "official": 2.5,
      "ours": 0.3575,
      "ladder": false
    },
    "cache": {
      "official": 0.03,
      "ours": 0.0043,
      "ladder": false
    },
    "ttftMs": 1486,
    "tps": 362,
    "providers": [
      "Google"
    ],
    "sla": 99.97,
    "safety": "不用于训练",
    "release": "2026年7月21日",
    "raw": [
      "1M",
      "$0.3 $0.0429",
      "$2.5 $0.3575",
      "$0.03 $0.0043",
      "1486ms",
      "362 tok/s",
      "Google",
      "99.97%",
      "不用于训练",
      "2026年7月21日"
    ]
  },
  {
    "id": "gemini-3.5-flash-lite",
    "name": "Gemini Flash Lite Latest",
    "href": "/models/gemini-3.5-flash-lite",
    "vendor": "Google · 指向 Gemini 3.5 Flash Lite",
    "discountLabel": "1.4折",
    "discount": 1.4,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.3,
      "ours": 0.0429,
      "ladder": false
    },
    "output": {
      "official": 2.5,
      "ours": 0.3575,
      "ladder": false
    },
    "cache": {
      "official": 0.03,
      "ours": 0.0043,
      "ladder": false
    },
    "ttftMs": 1486,
    "tps": 362,
    "providers": [
      "Google"
    ],
    "sla": 99.97,
    "safety": "不用于训练",
    "release": "2026年7月21日",
    "raw": [
      "1M",
      "$0.3 $0.0429",
      "$2.5 $0.3575",
      "$0.03 $0.0043",
      "1486ms",
      "362 tok/s",
      "Google",
      "99.97%",
      "不用于训练",
      "2026年7月21日"
    ]
  },
  {
    "id": "gemini-3.1-pro-preview",
    "name": "Gemini 3.1 Pro Preview",
    "href": "/models/gemini-3.1-pro-preview",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 1.258,
      "ladder": true
    },
    "output": {
      "official": 12,
      "ours": 7.548,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.1258,
      "ladder": false
    },
    "ttftMs": 8427,
    "tps": 206,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.49,
    "safety": "不用于训练",
    "release": "2026年2月19日",
    "raw": [
      "1M",
      "$2 $1.258 上下文阶梯定价",
      "$12 $7.548",
      "$0.2 $0.1258",
      "8427ms",
      "206 tok/s",
      "Google Vertex",
      "99.49%",
      "不用于训练",
      "2026年2月19日"
    ]
  },
  {
    "id": "gemini-3.1-pro-preview",
    "name": "Gemini Pro Latest",
    "href": "/models/gemini-3.1-pro-preview",
    "vendor": "Google · 指向 Gemini 3.1 Pro Preview",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 2,
      "ours": 1.258,
      "ladder": true
    },
    "output": {
      "official": 12,
      "ours": 7.548,
      "ladder": false
    },
    "cache": {
      "official": 0.2,
      "ours": 0.1258,
      "ladder": false
    },
    "ttftMs": 8427,
    "tps": 206,
    "providers": [
      "Google",
      "Vertex"
    ],
    "sla": 99.49,
    "safety": "不用于训练",
    "release": "2026年2月19日",
    "raw": [
      "1M",
      "$2 $1.258 上下文阶梯定价",
      "$12 $7.548",
      "$0.2 $0.1258",
      "8427ms",
      "206 tok/s",
      "Google Vertex",
      "99.49%",
      "不用于训练",
      "2026年2月19日"
    ]
  },
  {
    "id": "gemini-3.1-flash-image",
    "name": "Gemini 3.1 Flash Image",
    "href": "/models/gemini-3.1-flash-image",
    "vendor": "Google",
    "discountLabel": "6.3折",
    "discount": 6.3,
    "modality": "image",
    "upcoming": false,
    "context": "-",
    "input": {
      "official": 0.5,
      "ours": 0.315,
      "ladder": false
    },
    "output": {
      "official": 60,
      "ours": 37.8,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 1516,
    "tps": 209,
    "providers": [
      "Google"
    ],
    "sla": 99.25,
    "safety": "不用于训练",
    "release": "2026年2月26日",
    "raw": [
      "-",
      "$0.5 $0.315",
      "$60 $37.8",
      "—",
      "1516ms",
      "209 tok/s",
      "Google",
      "99.25%",
      "不用于训练",
      "2026年2月26日"
    ]
  },
  {
    "id": "deepseek-flash",
    "name": "DeepSeek V4.1 Flash",
    "href": "/models/deepseek-flash",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.15,
      "ours": 0.1275,
      "ladder": false
    },
    "output": {
      "official": 0.6,
      "ours": 0.51,
      "ladder": false
    },
    "cache": {
      "official": 0.003,
      "ours": 0.0026,
      "ladder": false
    },
    "ttftMs": 901,
    "tps": 133,
    "providers": [
      "DeepSeek",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月10日",
    "raw": [
      "1M",
      "$0.15 $0.1275",
      "$0.6 $0.51",
      "$0.003 $0.0026",
      "901ms",
      "133 tok/s",
      "DeepSeek 火山引擎 腾讯云",
      "100.00%",
      "不用于训练",
      "2026年9月10日"
    ]
  },
  {
    "id": "gemini-3.1-flash-lite-preview",
    "name": "Gemini 3.1 Flash Lite Preview",
    "href": "/models/gemini-3.1-flash-lite-preview",
    "vendor": "Google",
    "discountLabel": "1.4折",
    "discount": 1.4,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.25,
      "ours": 0.0357,
      "ladder": false
    },
    "output": {
      "official": 1.5,
      "ours": 0.2145,
      "ladder": false
    },
    "cache": {
      "official": 0.025,
      "ours": 0.0036,
      "ladder": false
    },
    "ttftMs": 1528,
    "tps": 525,
    "providers": [
      "Google"
    ],
    "sla": 99.54,
    "safety": "不用于训练",
    "release": "2026年3月3日",
    "raw": [
      "1M",
      "$0.25 $0.0357",
      "$1.5 $0.2145",
      "$0.025 $0.0036",
      "1528ms",
      "525 tok/s",
      "Google",
      "99.54%",
      "不用于训练",
      "2026年3月3日"
    ]
  },
  {
    "id": "deepseek-flash-free",
    "name": "DeepSeek V4.1 Flash福利版",
    "href": "/models/deepseek-flash-free",
    "vendor": "DeepSeek",
    "discountLabel": "0.01折",
    "discount": 0.01,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.15,
      "ours": 0.0001,
      "ladder": false
    },
    "output": {
      "official": 0.6,
      "ours": 0.0006,
      "ladder": false
    },
    "cache": {
      "official": 0.003,
      "ours": 0,
      "ladder": false
    },
    "ttftMs": 1043,
    "tps": 131,
    "providers": [
      "DeepSeek",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年9月10日",
    "raw": [
      "1M",
      "$0.15 $0.0001",
      "$0.6 $0.0006",
      "$0.003 $0",
      "1043ms",
      "131 tok/s",
      "DeepSeek 火山引擎 腾讯云",
      "100.00%",
      "不用于训练",
      "2026年9月10日"
    ]
  },
  {
    "id": "deepseek-v4-flash-vision-exp",
    "name": "DeepSeek V4 Flash Vision Exp",
    "href": "/models/deepseek-v4-flash-vision-exp",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.15,
      "ours": 0.1275,
      "ladder": false
    },
    "output": {
      "official": 0.6,
      "ours": 0.51,
      "ladder": false
    },
    "cache": {
      "official": 0.003,
      "ours": 0.0026,
      "ladder": false
    },
    "ttftMs": 4023,
    "tps": 156,
    "providers": [
      "DeepSeek",
      "百度云",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 99.97,
    "safety": "不用于训练",
    "release": "2026年8月21日",
    "raw": [
      "1M",
      "$0.15 $0.1275",
      "$0.6 $0.51",
      "$0.003 $0.0026",
      "4023ms",
      "156 tok/s",
      "DeepSeek 百度云 火山引擎 腾讯云",
      "99.97%",
      "不用于训练",
      "2026年8月21日"
    ]
  },
  {
    "id": "deepseek-v4-pro",
    "name": "DeepSeek V4 Pro 正式版",
    "href": "/models/deepseek-v4-pro",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.66,
      "ours": 0.561,
      "ladder": false
    },
    "output": {
      "official": 1.98,
      "ours": 1.683,
      "ladder": false
    },
    "cache": {
      "official": 0.022,
      "ours": 0.0187,
      "ladder": false
    },
    "ttftMs": 710,
    "tps": 63,
    "providers": [
      "DeepSeek",
      "百度云",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年8月13日",
    "raw": [
      "1M",
      "$0.66 $0.561",
      "$1.98 $1.683",
      "$0.022 $0.0187",
      "710ms",
      "63 tok/s",
      "DeepSeek 百度云 火山引擎 腾讯云",
      "100.00%",
      "不用于训练",
      "2026年8月13日"
    ]
  },
  {
    "id": "deepseek-v4-pro-260425",
    "name": "DeepSeek V4 Pro 260425",
    "href": "/models/deepseek-v4-pro-260425",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "-",
    "input": {
      "official": 1.74,
      "ours": 1.479,
      "ladder": false
    },
    "output": {
      "official": 3.48,
      "ours": 2.958,
      "ladder": false
    },
    "cache": {
      "official": 0.145,
      "ours": 0.1233,
      "ladder": false
    },
    "ttftMs": 3440,
    "tps": 71,
    "providers": [
      "火山引擎"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年4月25日",
    "raw": [
      "-",
      "$1.74 $1.479",
      "$3.48 $2.958",
      "$0.145 $0.1233",
      "3440ms",
      "71 tok/s",
      "火山引擎",
      "100.00%",
      "不用于训练",
      "2026年4月25日"
    ]
  },
  {
    "id": "deepseek-v4-flash",
    "name": "DeepSeek V4 Flash",
    "href": "/models/deepseek-v4-flash",
    "vendor": "DeepSeek",
    "discountLabel": "8.5折",
    "discount": 8.5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.44,
      "ours": 0.374,
      "ladder": false
    },
    "output": {
      "official": 1.32,
      "ours": 1.122,
      "ladder": false
    },
    "cache": {
      "official": 0.014,
      "ours": 0.0119,
      "ladder": false
    },
    "ttftMs": 832,
    "tps": 243,
    "providers": [
      "DeepSeek",
      "百度云",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年4月24日",
    "raw": [
      "1M",
      "$0.44 $0.374",
      "$1.32 $1.122",
      "$0.014 $0.0119",
      "832ms",
      "243 tok/s",
      "DeepSeek 百度云 火山引擎 腾讯云",
      "100.00%",
      "不用于训练",
      "2026年4月24日"
    ]
  },
  {
    "id": "deepseek-v4-flash-free",
    "name": "DeepSeek V4 Flash福利版",
    "href": "/models/deepseek-v4-flash-free",
    "vendor": "DeepSeek",
    "discountLabel": "0.01折",
    "discount": 0.01,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.44,
      "ours": 0.0004,
      "ladder": false
    },
    "output": {
      "official": 1.32,
      "ours": 0.0013,
      "ladder": false
    },
    "cache": {
      "official": 0.014,
      "ours": 0,
      "ladder": false
    },
    "ttftMs": 1000,
    "tps": 137,
    "providers": [
      "DeepSeek",
      "百度云",
      "火山引擎",
      "腾讯云"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年4月24日",
    "raw": [
      "1M",
      "$0.44 $0.0004",
      "$1.32 $0.0013",
      "$0.014 $0",
      "1000ms",
      "137 tok/s",
      "DeepSeek 百度云 火山引擎 腾讯云",
      "100.00%",
      "不用于训练",
      "2026年4月24日"
    ]
  },
  {
    "id": "glm-5.3-flash",
    "name": "GLM-5.3-Flash (Ox Alpha)",
    "href": "/models/glm-5.3-flash",
    "vendor": "GLM",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.114,
      "ours": 0.057,
      "ladder": false
    },
    "output": {
      "official": 0.4,
      "ours": 0.2,
      "ladder": false
    },
    "cache": {
      "official": 0.03,
      "ours": 0.015,
      "ladder": false
    },
    "ttftMs": 2315,
    "tps": 150,
    "providers": [
      "Z.AI"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年8月26日",
    "raw": [
      "1M",
      "$0.114 $0.057",
      "$0.4 $0.2",
      "$0.03 $0.015",
      "2315ms",
      "150 tok/s",
      "Z.AI",
      "100.00%",
      "不用于训练",
      "2026年8月26日"
    ]
  },
  {
    "id": "glm-5.3-flash-free",
    "name": "GLM 5.3 Flash福利版",
    "href": "/models/glm-5.3-flash-free",
    "vendor": "GLM",
    "discountLabel": "0.01折",
    "discount": 0.01,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.114,
      "ours": 0.0001,
      "ladder": false
    },
    "output": {
      "official": 0.4,
      "ours": 0.0004,
      "ladder": false
    },
    "cache": {
      "official": 0.03,
      "ours": 0,
      "ladder": false
    },
    "ttftMs": 1902,
    "tps": 170,
    "providers": [
      "Z.AI"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年8月26日",
    "raw": [
      "1M",
      "$0.114 $0.0001",
      "$0.4 $0.0004",
      "$0.03 $0",
      "1902ms",
      "170 tok/s",
      "Z.AI",
      "100.00%",
      "不用于训练",
      "2026年8月26日"
    ]
  },
  {
    "id": "glm-5.3",
    "name": "GLM-5.3",
    "href": "/models/glm-5.3",
    "vendor": "GLM",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.4,
      "ours": 0.7,
      "ladder": false
    },
    "output": {
      "official": 4.4,
      "ours": 2.2,
      "ladder": false
    },
    "cache": {
      "official": 0.26,
      "ours": 0.13,
      "ladder": false
    },
    "ttftMs": 2661,
    "tps": 170,
    "providers": [
      "Z.AI"
    ],
    "sla": 99.87,
    "safety": "不用于训练",
    "release": "2026年8月14日",
    "raw": [
      "1M",
      "$1.4 $0.7",
      "$4.4 $2.2",
      "$0.26 $0.13",
      "2661ms",
      "170 tok/s",
      "Z.AI",
      "99.87%",
      "不用于训练",
      "2026年8月14日"
    ]
  },
  {
    "id": "glm-5.2",
    "name": "GLM-5.2",
    "href": "/models/glm-5.2",
    "vendor": "GLM",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 1.4,
      "ours": 0.7,
      "ladder": false
    },
    "output": {
      "official": 4.4,
      "ours": 2.2,
      "ladder": false
    },
    "cache": {
      "official": 0.26,
      "ours": 0.13,
      "ladder": false
    },
    "ttftMs": 1419,
    "tps": 137,
    "providers": [
      "Z.AI"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年6月16日",
    "raw": [
      "1M",
      "$1.4 $0.7",
      "$4.4 $2.2",
      "$0.26 $0.13",
      "1419ms",
      "137 tok/s",
      "Z.AI",
      "100.00%",
      "不用于训练",
      "2026年6月16日"
    ]
  },
  {
    "id": "grok-4.6",
    "name": "Grok 4.6",
    "href": "/models/grok-4.6",
    "vendor": "Xai",
    "discountLabel": "1.5折",
    "discount": 1.5,
    "modality": "text",
    "upcoming": false,
    "context": "500K",
    "input": {
      "official": 2,
      "ours": 0.3,
      "ladder": false
    },
    "output": {
      "official": 6,
      "ours": 0.9,
      "ladder": false
    },
    "cache": {
      "official": 0.5,
      "ours": 0.075,
      "ladder": false
    },
    "ttftMs": 3619,
    "tps": 60,
    "providers": [
      "xAI"
    ],
    "sla": 99.77,
    "safety": "不用于训练",
    "release": "2026年8月12日",
    "raw": [
      "500K",
      "$2 $0.3",
      "$6 $0.9",
      "$0.5 $0.075",
      "3619ms",
      "60 tok/s",
      "xAI",
      "99.77%",
      "不用于训练",
      "2026年8月12日"
    ]
  },
  {
    "id": "kimi-k3",
    "name": "Kimi K3",
    "href": "/models/kimi-k3",
    "vendor": "Moonshot",
    "discountLabel": "5折",
    "discount": 5,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 3,
      "ours": 1.5,
      "ladder": false
    },
    "output": {
      "official": 15,
      "ours": 7.5,
      "ladder": false
    },
    "cache": {
      "official": 0.3,
      "ours": 0.15,
      "ladder": false
    },
    "ttftMs": 3302,
    "tps": 178,
    "providers": [
      "Moonshot"
    ],
    "sla": 100,
    "safety": "不用于训练",
    "release": "2026年7月16日",
    "raw": [
      "1M",
      "$3 $1.5",
      "$15 $7.5",
      "$0.3 $0.15",
      "3302ms",
      "178 tok/s",
      "Moonshot",
      "100.00%",
      "不用于训练",
      "2026年7月16日"
    ]
  },
  {
    "id": "minimax-m4",
    "name": "MiniMax M4 MiniMax",
    "href": "/models/minimax-m4",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "text",
    "upcoming": false,
    "context": "1M",
    "input": {
      "official": 0.8,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 3.1,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.05,
      "ours": null,
      "ladder": false
    },
    "ttftMs": 1726,
    "tps": 96,
    "providers": [
      "MiniMax"
    ],
    "sla": 99.88,
    "safety": "不用于训练",
    "release": "2026年12月4日",
    "raw": [
      "1M",
      "$0.8",
      "$3.1",
      "$0.05",
      "1726ms",
      "96 tok/s",
      "MiniMax",
      "99.88%",
      "不用于训练",
      "2026年12月4日"
    ]
  },
  {
    "id": "claude-opus-5-6",
    "name": "Claude Opus 5.6",
    "href": "/models/claude-opus-5-6",
    "vendor": "Anthropic",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "step-5",
    "name": "Step 5",
    "href": "/models/step-5",
    "vendor": "stepfun",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "2026年12月1日",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "2026年12月1日"
    ]
  },
  {
    "id": "gpt-6.1-terra-pro",
    "name": "GPT-6.1 Terra Pro",
    "href": "/models/gpt-6.1-terra-pro",
    "vendor": "OpenAI",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": 1,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 5,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.05,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "$1",
      "$5",
      "$0.05",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "mistral-large-4",
    "name": "Mistral Large 4",
    "href": "/models/mistral-large-4",
    "vendor": "Mistral AI",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "1M",
    "input": {
      "official": 0.7,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 2.1,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": 0.07,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "2026年10月29日",
    "raw": [
      "1M",
      "$0.7",
      "$2.1",
      "$0.07",
      "—",
      "—",
      "—",
      "—",
      "—",
      "2026年10月29日"
    ]
  },
  {
    "id": "claude-mythos-5-5",
    "name": "Claude Mythos 5.5",
    "href": "/models/claude-mythos-5-5",
    "vendor": "Anthropic",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "claude-fable-5-5",
    "name": "Claude Fable 5.5",
    "href": "/models/claude-fable-5-5",
    "vendor": "Anthropic",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "gemini-decision-1",
    "name": "Gemini Decision",
    "href": "/models/gemini-decision-1",
    "vendor": "Google",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": 0.1,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": 0,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "2026年11月11日",
    "raw": [
      "未公布",
      "$0.1",
      "$0",
      "—",
      "—",
      "—",
      "—",
      "—",
      "—",
      "2026年11月11日"
    ]
  },
  {
    "id": "qwen4",
    "name": "Qwen 4",
    "href": "/models/qwen4",
    "vendor": "Alibaba",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "gemini-omni-pro",
    "name": "Gemini Omni Pro",
    "href": "/models/gemini-omni-pro",
    "vendor": "Google",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "gemini-krypton",
    "name": "Gemini Krypton",
    "href": "/models/gemini-krypton",
    "vendor": "Google",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "seedream-5.5",
    "name": "Seedream 5.5",
    "href": "/models/seedream-5.5",
    "vendor": "ByteDance",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "gestalt",
    "name": "Gestalt",
    "href": "/models/gestalt",
    "vendor": "Stealth",
    "discountLabel": "即将上线",
    "discount": null,
    "modality": "text",
    "upcoming": true,
    "context": "未公布",
    "input": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": "未公布",
    "raw": [
      "未公布",
      "未公布",
      "未公布",
      "未公布",
      "—",
      "—",
      "—",
      "—",
      "—",
      "未公布"
    ]
  },
  {
    "id": "video/seedance-2-5",
    "name": "Seedance 2.5 字节跳动 · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/seedance-2-5",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–30s",
    "input": {
      "official": 0.09,
      "ours": 0.97,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–30s",
      "$0.090 / 秒起9 折 5 秒 720p 一条约 $0.97",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/seedance-2-5-flex",
    "name": "Seedance 2.5 Flex 字节跳动 · 视频 · 文生 · 参考生",
    "href": "/models/video/seedance-2-5-flex",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–30s",
    "input": {
      "official": 0.11,
      "ours": 0.54,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–30s",
      "$0.11 / 秒起5 折 5 秒 720p 一条约 $0.54",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/seedance-2-0",
    "name": "Seedance 2.0 字节跳动 · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/seedance-2-0",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–15s",
    "input": {
      "official": 0.059,
      "ours": 0.64,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–15s",
      "$0.059 / 秒起9 折 5 秒 720p 一条约 $0.64",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/seedance-2-0-fast",
    "name": "Seedance 2.0 Fast 字节跳动 · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/seedance-2-0-fast",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–15s",
    "input": {
      "official": 0.048,
      "ours": 0.51,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–15s",
      "$0.048 / 秒起9 折 5 秒 720p 一条约 $0.51",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/seedance-2-0-mini",
    "name": "Seedance 2.0 Mini 字节跳动 · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/seedance-2-0-mini",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–15s",
    "input": {
      "official": 0.03,
      "ours": 0.32,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–15s",
      "$0.030 / 秒起9 折 5 秒 720p 一条约 $0.32",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/minimax-h3-max",
    "name": "MiniMax H3 Max MiniMax · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/minimax-h3-max",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "5–15s",
    "input": {
      "official": 0.071,
      "ours": 0.36,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "5–15s",
      "$0.071 / 秒起 5 秒 768p 一条约 $0.36",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/minimax-h3",
    "name": "MiniMax H3 MiniMax · 视频 · 文生 · 图生 · 参考生",
    "href": "/models/video/minimax-h3",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–15s",
    "input": {
      "official": 0.071,
      "ours": 0.36,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–15s",
      "$0.071 / 秒起 5 秒 768p 一条约 $0.36",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  },
  {
    "id": "video/seedance-2-0-flex",
    "name": "Seedance 2.0 Flex 字节跳动 · 视频 · 文生 · 参考生",
    "href": "/models/video/seedance-2-0-flex",
    "vendor": null,
    "discountLabel": null,
    "discount": null,
    "modality": "video",
    "upcoming": false,
    "context": "4–15s",
    "input": {
      "official": 0.087,
      "ours": 0.43,
      "ladder": false
    },
    "output": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "cache": {
      "official": null,
      "ours": null,
      "ladder": false
    },
    "ttftMs": null,
    "tps": null,
    "providers": [],
    "sla": null,
    "safety": null,
    "release": null,
    "raw": [
      "4–15s",
      "$0.087 / 秒起6.1 折 5 秒 720p 一条约 $0.43",
      "—",
      "—",
      "—",
      "",
      "—",
      "—",
      "—"
    ]
  }
]

export const VENDORS: string[] = [
  "Alibaba",
  "Anthropic",
  "ByteDance",
  "DeepSeek",
  "GLM",
  "Google",
  "Google · 指向 Gemini 3.1 Pro Preview",
  "Google · 指向 Gemini 3.5 Flash Lite",
  "Google · 指向 Gemini 3.8 Flash",
  "MiniMax",
  "Mistral AI",
  "Moonshot",
  "OpenAI",
  "Qwen",
  "Stealth",
  "Tencent",
  "Xai",
  "Xiaomi",
  "stepfun"
]

export const MODEL_COUNT = MODELS.length
