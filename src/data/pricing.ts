// Real pricing data scraped from teamorouter.com (live values at build time).
// USD per 1M tokens. `off` = official list price, `tr` = TeamoRouter price.

export interface PriceCell {
  main: string
  cache: string | null
}

export interface PriceRow {
  modelId: string
  name: string
  vendor: string
  mono: string
  sub: string
  cmpCtx: string
  href: string
  ctx: string
  inOff: PriceCell
  outOff: PriceCell
  inTr: PriceCell
  outTr: PriceCell
}

export interface FeaturedCard {
  modelId: string
  vendor: string
  name: string
  sub: string
  disc: string
  discEn: string | null
  href: string | null
  input: { off: string; now: string }
  output: { off: string; now: string }
}

export const FEATURED_CARDS: FeaturedCard[] = [
  {
    "modelId": "gemini-4-neon",
    "vendor": "google",
    "name": "Gemini 4 Neon",
    "sub": "Google · 上下文 1M",
    "disc": "1.7 折",
    "discEn": "83% off",
    "href": "/models/gemini-4-neon",
    "input": {
      "off": "$3",
      "now": "$0.513"
    },
    "output": {
      "off": "$15",
      "now": "$2.565"
    }
  },
  {
    "modelId": "gemini-4-hydrogen",
    "vendor": "google",
    "name": "Gemini 4 Hydrogen",
    "sub": "Google · 上下文 1M",
    "disc": "1.7 折",
    "discEn": "83% off",
    "href": "/models/gemini-4-hydrogen",
    "input": {
      "off": "$1.5",
      "now": "$0.2565"
    },
    "output": {
      "off": "$7.5",
      "now": "$1.2825"
    }
  },
  {
    "modelId": "claude-fable-5-2",
    "vendor": "anthropic",
    "name": "Claude Fable 5.2",
    "sub": "Anthropic · 上下文 1M",
    "disc": "3.1 折",
    "discEn": "65% off",
    "href": "/models/claude-fable-5-2",
    "input": {
      "off": "$8",
      "now": "$2.84"
    },
    "output": {
      "off": "$40",
      "now": "$14.2"
    }
  },
  {
    "modelId": "gpt-6.2-astra",
    "vendor": "openai",
    "name": "GPT 6.2 Astra",
    "sub": "OpenAI · 上下文 1M",
    "disc": "1.6 折",
    "discEn": "84% off",
    "href": "/models/gpt-6.2-astra",
    "input": {
      "off": "$8",
      "now": "$1.28"
    },
    "output": {
      "off": "$40",
      "now": "$6.4"
    }
  },
  {
    "modelId": "claude-opus-5-5",
    "vendor": "anthropic",
    "name": "Claude Opus 5.5",
    "sub": "Anthropic · 上下文 1M",
    "disc": "2.9 折",
    "discEn": "71% off",
    "href": "/models/claude-opus-5-5",
    "input": {
      "off": "$4",
      "now": "$1.18"
    },
    "output": {
      "off": "$20",
      "now": "$5.9"
    }
  },
  {
    "modelId": "deepseek-flash-1017",
    "vendor": "deepseek",
    "name": "Deepseek V4.1 Flash 1017",
    "sub": "DeepSeek · 上下文 1M",
    "disc": "8.5 折",
    "discEn": "15% off",
    "href": "/models/deepseek-flash-1017",
    "input": {
      "off": "$0.15",
      "now": "$0.1275"
    },
    "output": {
      "off": "$0.6",
      "now": "$0.51"
    }
  }
]

export const PRICE_ROWS: PriceRow[] = [
  {
    "modelId": "gemini-4-neon",
    "name": "Gemini 4 Neon",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-4-neon",
    "ctx": "1M",
    "inOff": {
      "main": "$3",
      "cache": "Cache $0.15"
    },
    "outOff": {
      "main": "$15",
      "cache": null
    },
    "inTr": {
      "main": "$0.513",
      "cache": "Cache $0.0257"
    },
    "outTr": {
      "main": "$2.565",
      "cache": null
    }
  },
  {
    "modelId": "gemini-4-hydrogen",
    "name": "Gemini 4 Hydrogen",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-4-hydrogen",
    "ctx": "1M",
    "inOff": {
      "main": "$1.5",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$7.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.2565",
      "cache": "Cache $0.0128"
    },
    "outTr": {
      "main": "$1.2825",
      "cache": null
    }
  },
  {
    "modelId": "gemini-4-hydrogen-free",
    "name": "Gemini 4 Hydrogen福利版",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-4-hydrogen-free",
    "ctx": "1M",
    "inOff": {
      "main": "$1.5",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$7.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.0015",
      "cache": "Cache $0.0001"
    },
    "outTr": {
      "main": "$0.0075",
      "cache": null
    }
  },
  {
    "modelId": "minimax-m4",
    "name": "MiniMax M4",
    "vendor": "minimax",
    "mono": "MIN",
    "sub": "MiniMax",
    "cmpCtx": "Context 1M",
    "href": "/models/minimax-m4",
    "ctx": "1M",
    "inOff": {
      "main": "$0.8",
      "cache": "Cache $0.05"
    },
    "outOff": {
      "main": "$3.1",
      "cache": null
    },
    "inTr": {
      "main": "$0.8",
      "cache": "Cache $0.05"
    },
    "outTr": {
      "main": "$3.1",
      "cache": null
    }
  },
  {
    "modelId": "claude-fable-5-2",
    "name": "Claude Fable 5.2",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-fable-5-2",
    "ctx": "1M",
    "inOff": {
      "main": "$8",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$40",
      "cache": null
    },
    "inTr": {
      "main": "$2.84",
      "cache": "Cache $0.071"
    },
    "outTr": {
      "main": "$14.2",
      "cache": null
    }
  },
  {
    "modelId": "claude-opus-5-5",
    "name": "Claude Opus 5.5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-opus-5-5",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$1.18",
      "cache": "Cache $0.059"
    },
    "outTr": {
      "main": "$5.9",
      "cache": null
    }
  },
  {
    "modelId": "gemini-4-carbon",
    "name": "Gemini 4 Carbon",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-4-carbon",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$1.112",
      "cache": "Cache $0.0556"
    },
    "outTr": {
      "main": "$5.56",
      "cache": null
    }
  },
  {
    "modelId": "claude-sonnet-5-5",
    "name": "Claude Sonnet 5.5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-sonnet-5-5",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.1"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$0.594",
      "cache": "Cache $0.0297"
    },
    "outTr": {
      "main": "$2.97",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.2-astra",
    "name": "GPT 6.2 Astra",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.2-astra",
    "ctx": "1M",
    "inOff": {
      "main": "$8",
      "cache": "Cache $0.4"
    },
    "outOff": {
      "main": "$40",
      "cache": null
    },
    "inTr": {
      "main": "$1.28",
      "cache": "Cache $0.064"
    },
    "outTr": {
      "main": "$6.4",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.2-astra (fast)",
    "name": "GPT 6.2 Astra (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.2-astra-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$16",
      "cache": "Cache $0.8"
    },
    "outOff": {
      "main": "$80",
      "cache": null
    },
    "inTr": {
      "main": "$2.56",
      "cache": "Cache $0.128"
    },
    "outTr": {
      "main": "$12.8",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6-astra",
    "name": "GPT-6 Astra",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6-astra",
    "ctx": "1M",
    "inOff": {
      "main": "$10",
      "cache": "Cache $1"
    },
    "outOff": {
      "main": "$50",
      "cache": null
    },
    "inTr": {
      "main": "$1.6",
      "cache": "Cache $0.16"
    },
    "outTr": {
      "main": "$8",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6-astra (fast)",
    "name": "GPT-6 Astra (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6-astra-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$20",
      "cache": "Cache $2"
    },
    "outOff": {
      "main": "$100",
      "cache": null
    },
    "inTr": {
      "main": "$3.2",
      "cache": "Cache $0.32"
    },
    "outTr": {
      "main": "$16",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.2-sol",
    "name": "GPT 6.2 Sol",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.2-sol",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.1"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$0.32",
      "cache": "Cache $0.016"
    },
    "outTr": {
      "main": "$1.6",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.2-sol (fast)",
    "name": "GPT 6.2 Sol (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.2-sol-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$0.64",
      "cache": "Cache $0.032"
    },
    "outTr": {
      "main": "$3.2",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.1-sol",
    "name": "GPT 6.1 Sol",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.1-sol",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.1"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$0.32",
      "cache": "Cache $0.016"
    },
    "outTr": {
      "main": "$1.6",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.1-sol (fast)",
    "name": "GPT 6.1 Sol (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.1-sol-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$0.64",
      "cache": "Cache $0.032"
    },
    "outTr": {
      "main": "$3.2",
      "cache": null
    }
  },
  {
    "modelId": "gemini-4-argon",
    "name": "Gemini 4 Argon",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-4-argon",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$1.152",
      "cache": "Cache $0.0576"
    },
    "outTr": {
      "main": "$5.76",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.5-sunburst",
    "name": "GPT Image 2.5 Sunburst",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.5-sunburst",
    "ctx": "—",
    "inOff": {
      "main": "$5",
      "cache": "Cache $1.25"
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$0.5",
      "cache": "Cache $0.125"
    },
    "outTr": {
      "main": "$3",
      "cache": null
    }
  },
  {
    "modelId": "claude-fable-5-1",
    "name": "Claude Fable 5.1",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-fable-5-1",
    "ctx": "1M",
    "inOff": {
      "main": "$10",
      "cache": "Cache $0.25"
    },
    "outOff": {
      "main": "$50",
      "cache": null
    },
    "inTr": {
      "main": "$3",
      "cache": "Cache $0.075"
    },
    "outTr": {
      "main": "$15",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.8-flash",
    "name": "Gemini 3.8 Flash",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.8-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.75",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$3.75",
      "cache": null
    },
    "inTr": {
      "main": "$0.075",
      "cache": "Cache $0.0075"
    },
    "outTr": {
      "main": "$0.375",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-flash",
    "name": "DeepSeek V4.1 Flash",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.15",
      "cache": "Cache $0.003"
    },
    "outOff": {
      "main": "$0.6",
      "cache": null
    },
    "inTr": {
      "main": "$0.1275",
      "cache": "Cache $0.0026"
    },
    "outTr": {
      "main": "$0.51",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-flash-free",
    "name": "DeepSeek V4.1 Flash福利版",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-flash-free",
    "ctx": "1M",
    "inOff": {
      "main": "$0.15",
      "cache": "Cache $0.003"
    },
    "outOff": {
      "main": "$0.6",
      "cache": null
    },
    "inTr": {
      "main": "$0.0002",
      "cache": "Cache $0"
    },
    "outTr": {
      "main": "$0.0006",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-flash-1017",
    "name": "Deepseek V4.1 Flash 1017",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-flash-1017",
    "ctx": "1M",
    "inOff": {
      "main": "$0.15",
      "cache": "Cache $0.003"
    },
    "outOff": {
      "main": "$0.6",
      "cache": null
    },
    "inTr": {
      "main": "$0.1275",
      "cache": "Cache $0.0026"
    },
    "outTr": {
      "main": "$0.51",
      "cache": null
    }
  },
  {
    "modelId": "grok-4.6",
    "name": "Grok 4.6",
    "vendor": "xai",
    "mono": "XAI",
    "sub": "Xai",
    "cmpCtx": "Context 500K",
    "href": "/models/grok-4.6",
    "ctx": "500K",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$6",
      "cache": null
    },
    "inTr": {
      "main": "$0.3",
      "cache": "Cache $0.075"
    },
    "outTr": {
      "main": "$0.9",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.6-flare-4k-upscale",
    "name": "GPT Image 2.6 Flare 4K Upscale",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.6-flare-4k-upscale",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.6-sunburst-4k-upscale",
    "name": "GPT Image 2.6 Sunburst 4K Upscale",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.6-sunburst-4k-upscale",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.6-sunburst",
    "name": "GPT Image 2.6 Sunburst",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.6-sunburst",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.6-flare",
    "name": "GPT Image 2.6 Flare",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.6-flare",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6.1-terra",
    "name": "GPT 6.1 Terra",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6.1-terra",
    "ctx": "1M",
    "inOff": {
      "main": "$1",
      "cache": "Cache $0.05"
    },
    "outOff": {
      "main": "$5",
      "cache": null
    },
    "inTr": {
      "main": "$0.171",
      "cache": "Cache $0.0086"
    },
    "outTr": {
      "main": "$0.855",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6-sol",
    "name": "GPT-6 Sol",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6-sol",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$0.32",
      "cache": "Cache $0.032"
    },
    "outTr": {
      "main": "$1.6",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6-sol (fast)",
    "name": "GPT-6 Sol (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6-sol-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$4",
      "cache": "Cache $0.4"
    },
    "outOff": {
      "main": "$20",
      "cache": null
    },
    "inTr": {
      "main": "$0.64",
      "cache": "Cache $0.064"
    },
    "outTr": {
      "main": "$3.2",
      "cache": null
    }
  },
  {
    "modelId": "gpt-6-luna",
    "name": "GPT-6 Luna",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-6-luna",
    "ctx": "1M",
    "inOff": {
      "main": "$0.1",
      "cache": "Cache $0.01"
    },
    "outOff": {
      "main": "$0.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.05",
      "cache": "Cache $0.005"
    },
    "outTr": {
      "main": "$0.25",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.6-sol",
    "name": "GPT-5.6 Sol",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.6-sol",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$0.81",
      "cache": "Cache $0.081"
    },
    "outTr": {
      "main": "$4.86",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.6-sol (fast)",
    "name": "GPT-5.6 Sol (Fast)",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.6-sol-fast",
    "ctx": "1M",
    "inOff": {
      "main": "$10",
      "cache": "Cache $1"
    },
    "outOff": {
      "main": "$60",
      "cache": null
    },
    "inTr": {
      "main": "$1.6",
      "cache": "Cache $0.16"
    },
    "outTr": {
      "main": "$9.6",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.6-terra",
    "name": "GPT-5.6 Terra",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.6-terra",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$12",
      "cache": null
    },
    "inTr": {
      "main": "$0.342",
      "cache": "Cache $0.0342"
    },
    "outTr": {
      "main": "$2.052",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.6-luna",
    "name": "GPT-5.6 Luna",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.6-luna",
    "ctx": "1M",
    "inOff": {
      "main": "$0.2",
      "cache": "Cache $0.02"
    },
    "outOff": {
      "main": "$1.2",
      "cache": null
    },
    "inTr": {
      "main": "$0.12",
      "cache": "Cache $0.012"
    },
    "outTr": {
      "main": "$0.72",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.5",
    "name": "GPT-5.5",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.5",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$3.015",
      "cache": "Cache $0.3015"
    },
    "outTr": {
      "main": "$18.09",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.4-mini",
    "name": "GPT-5.4-Mini",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.4-mini",
    "ctx": "1M",
    "inOff": {
      "main": "$0.75",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$4.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.618",
      "cache": "Cache $0.0618"
    },
    "outTr": {
      "main": "$3.708",
      "cache": null
    }
  },
  {
    "modelId": "gpt-5.4",
    "name": "GPT-5.4",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context 1M",
    "href": "/models/gpt-5.4",
    "ctx": "1M",
    "inOff": {
      "main": "$2.5",
      "cache": "Cache $0.25"
    },
    "outOff": {
      "main": "$15",
      "cache": null
    },
    "inTr": {
      "main": "$1.5",
      "cache": "Cache $0.15"
    },
    "outTr": {
      "main": "$9",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.5-sunburst-4k-upscale",
    "name": "GPT Image 2.5 Sunburst 4K Upscale",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.5-sunburst-4k-upscale",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.5-flare",
    "name": "GPT Image 2.5 Flare",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.5-flare",
    "ctx": "—",
    "inOff": {
      "main": "$5",
      "cache": "Cache $1.25"
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$0.5",
      "cache": "Cache $0.125"
    },
    "outTr": {
      "main": "$3",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2.5-flare-4k-upscale",
    "name": "GPT Image 2.5 Flare 4K Upscale",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2.5-flare-4k-upscale",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2",
    "name": "GPT Image 2",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2",
    "ctx": "—",
    "inOff": {
      "main": "$5",
      "cache": "Cache $1.25"
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$0.5",
      "cache": "Cache $0.125"
    },
    "outTr": {
      "main": "$3",
      "cache": null
    }
  },
  {
    "modelId": "gpt-image-2-4k-upscale",
    "name": "GPT Image 2 4K Upscale",
    "vendor": "openai",
    "mono": "OPE",
    "sub": "OpenAI",
    "cmpCtx": "Context —",
    "href": "/models/gpt-image-2-4k-upscale",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "claude-haiku-5-5",
    "name": "Claude Haiku 5.5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-haiku-5-5",
    "ctx": "1M",
    "inOff": {
      "main": "$0.1",
      "cache": "Cache $0.01"
    },
    "outOff": {
      "main": "$0.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.029",
      "cache": "Cache $0.0029"
    },
    "outTr": {
      "main": "$0.145",
      "cache": null
    }
  },
  {
    "modelId": "claude-opus-5",
    "name": "Claude Opus 5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-opus-5",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$25",
      "cache": null
    },
    "inTr": {
      "main": "$1.44",
      "cache": "Cache $0.144"
    },
    "outTr": {
      "main": "$7.2",
      "cache": null
    }
  },
  {
    "modelId": "claude-fable-5",
    "name": "Claude Fable 5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-fable-5",
    "ctx": "1M",
    "inOff": {
      "main": "$10",
      "cache": "Cache $1"
    },
    "outOff": {
      "main": "$50",
      "cache": null
    },
    "inTr": {
      "main": "$3",
      "cache": "Cache $0.3"
    },
    "outTr": {
      "main": "$15",
      "cache": null
    }
  },
  {
    "modelId": "claude-sonnet-5",
    "name": "Claude Sonnet 5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-sonnet-5",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$0.576",
      "cache": "Cache $0.0576"
    },
    "outTr": {
      "main": "$2.88",
      "cache": null
    }
  },
  {
    "modelId": "claude-opus-4-8",
    "name": "Claude Opus 4.8",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-opus-4-8",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$25",
      "cache": null
    },
    "inTr": {
      "main": "$1.43",
      "cache": "Cache $0.143"
    },
    "outTr": {
      "main": "$7.15",
      "cache": null
    }
  },
  {
    "modelId": "claude-opus-4-7",
    "name": "Claude Opus 4.7",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-opus-4-7",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$25",
      "cache": null
    },
    "inTr": {
      "main": "$1.43",
      "cache": "Cache $0.143"
    },
    "outTr": {
      "main": "$7.15",
      "cache": null
    }
  },
  {
    "modelId": "claude-sonnet-4-6",
    "name": "Claude Sonnet 4.6",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-sonnet-4-6",
    "ctx": "1M",
    "inOff": {
      "main": "$3",
      "cache": "Cache $0.3"
    },
    "outOff": {
      "main": "$15",
      "cache": null
    },
    "inTr": {
      "main": "$0.858",
      "cache": "Cache $0.0858"
    },
    "outTr": {
      "main": "$4.29",
      "cache": null
    }
  },
  {
    "modelId": "claude-opus-4-6",
    "name": "Claude Opus 4.6",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 1M",
    "href": "/models/claude-opus-4-6",
    "ctx": "1M",
    "inOff": {
      "main": "$5",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$25",
      "cache": null
    },
    "inTr": {
      "main": "$1.43",
      "cache": "Cache $0.143"
    },
    "outTr": {
      "main": "$7.15",
      "cache": null
    }
  },
  {
    "modelId": "claude-haiku-4-5-20251001",
    "name": "Claude Haiku 4.5 (20251001)",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context —",
    "href": "/models/claude-haiku-4-5-20251001",
    "ctx": "—",
    "inOff": {
      "main": "$1",
      "cache": "Cache $0.1"
    },
    "outOff": {
      "main": "$5",
      "cache": null
    },
    "inTr": {
      "main": "$0.29",
      "cache": "Cache $0.029"
    },
    "outTr": {
      "main": "$1.45",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.1-flash-lite-preview",
    "name": "Gemini 3.1 Flash Lite Preview",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.1-flash-lite-preview",
    "ctx": "1M",
    "inOff": {
      "main": "$0.25",
      "cache": "Cache $0.025"
    },
    "outOff": {
      "main": "$1.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.0358",
      "cache": "Cache $0.0036"
    },
    "outTr": {
      "main": "$0.2145",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3-pro-image",
    "name": "Gemini 3 Pro Image",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context —",
    "href": "/models/gemini-3-pro-image",
    "ctx": "—",
    "inOff": {
      "main": "$2",
      "cache": null
    },
    "outOff": {
      "main": "$120",
      "cache": null
    },
    "inTr": {
      "main": "$1.26",
      "cache": null
    },
    "outTr": {
      "main": "$75.6",
      "cache": null
    }
  },
  {
    "modelId": "gemini-nano-banana-2.1",
    "name": "Nano Banana 2.1",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context —",
    "href": "/models/gemini-nano-banana-2.1",
    "ctx": "—",
    "inOff": {
      "main": "$1.5",
      "cache": null
    },
    "outOff": {
      "main": "$30",
      "cache": null
    },
    "inTr": {
      "main": "$0.945",
      "cache": null
    },
    "outTr": {
      "main": "$18.9",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.7-flash",
    "name": "Gemini 3.7 Flash",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.7-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.75",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$3.75",
      "cache": null
    },
    "inTr": {
      "main": "$0.4718",
      "cache": "Cache $0.0472"
    },
    "outTr": {
      "main": "$2.3588",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.6-flash",
    "name": "Gemini 3.6 Flash",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.6-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.75",
      "cache": "Cache $0.075"
    },
    "outOff": {
      "main": "$3.75",
      "cache": null
    },
    "inTr": {
      "main": "$0.4718",
      "cache": "Cache $0.0472"
    },
    "outTr": {
      "main": "$2.3588",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.5-flash",
    "name": "Gemini 3.5 Flash",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.5-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$1.5",
      "cache": "Cache $0.15"
    },
    "outOff": {
      "main": "$9",
      "cache": null
    },
    "inTr": {
      "main": "$0.9435",
      "cache": "Cache $0.0944"
    },
    "outTr": {
      "main": "$5.661",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.5-flash-lite",
    "name": "Gemini 3.5 Flash Lite",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.5-flash-lite",
    "ctx": "1M",
    "inOff": {
      "main": "$0.3",
      "cache": "Cache $0.03"
    },
    "outOff": {
      "main": "$2.5",
      "cache": null
    },
    "inTr": {
      "main": "$0.0429",
      "cache": "Cache $0.0043"
    },
    "outTr": {
      "main": "$0.3575",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.1-pro-preview",
    "name": "Gemini 3.1 Pro Preview",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context 1M",
    "href": "/models/gemini-3.1-pro-preview",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$12",
      "cache": null
    },
    "inTr": {
      "main": "$1.264",
      "cache": "Cache $0.1264"
    },
    "outTr": {
      "main": "$7.584",
      "cache": null
    }
  },
  {
    "modelId": "gemini-3.1-flash-image",
    "name": "Gemini 3.1 Flash Image",
    "vendor": "google",
    "mono": "GOO",
    "sub": "Google",
    "cmpCtx": "Context —",
    "href": "/models/gemini-3.1-flash-image",
    "ctx": "—",
    "inOff": {
      "main": "$0.5",
      "cache": null
    },
    "outOff": {
      "main": "$60",
      "cache": null
    },
    "inTr": {
      "main": "$0.315",
      "cache": null
    },
    "outTr": {
      "main": "$37.8",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-v4-flash-vision-exp",
    "name": "DeepSeek V4 Flash Vision Exp",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-v4-flash-vision-exp",
    "ctx": "1M",
    "inOff": {
      "main": "$0.15",
      "cache": "Cache $0.003"
    },
    "outOff": {
      "main": "$0.6",
      "cache": null
    },
    "inTr": {
      "main": "$0.1275",
      "cache": "Cache $0.0026"
    },
    "outTr": {
      "main": "$0.51",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-v4-pro",
    "name": "DeepSeek V4 Pro 正式版",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-v4-pro",
    "ctx": "1M",
    "inOff": {
      "main": "$0.66",
      "cache": "Cache $0.022"
    },
    "outOff": {
      "main": "$1.98",
      "cache": null
    },
    "inTr": {
      "main": "$0.561",
      "cache": "Cache $0.0187"
    },
    "outTr": {
      "main": "$1.683",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-v4-pro-260425",
    "name": "DeepSeek V4 Pro 260425",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context —",
    "href": "/models/deepseek-v4-pro-260425",
    "ctx": "—",
    "inOff": {
      "main": "$1.74",
      "cache": "Cache $0.145"
    },
    "outOff": {
      "main": "$3.48",
      "cache": null
    },
    "inTr": {
      "main": "$1.479",
      "cache": "Cache $0.1233"
    },
    "outTr": {
      "main": "$2.958",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-v4-flash",
    "name": "DeepSeek V4 Flash",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-v4-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.44",
      "cache": "Cache $0.014"
    },
    "outOff": {
      "main": "$1.32",
      "cache": null
    },
    "inTr": {
      "main": "$0.374",
      "cache": "Cache $0.0119"
    },
    "outTr": {
      "main": "$1.122",
      "cache": null
    }
  },
  {
    "modelId": "deepseek-v4-flash-free",
    "name": "DeepSeek V4 Flash福利版",
    "vendor": "deepseek",
    "mono": "DEE",
    "sub": "DeepSeek",
    "cmpCtx": "Context 1M",
    "href": "/models/deepseek-v4-flash-free",
    "ctx": "1M",
    "inOff": {
      "main": "$0.44",
      "cache": "Cache $0.014"
    },
    "outOff": {
      "main": "$1.32",
      "cache": null
    },
    "inTr": {
      "main": "$0.0004",
      "cache": "Cache $0"
    },
    "outTr": {
      "main": "$0.0013",
      "cache": null
    }
  },
  {
    "modelId": "kimi-k3.1-pro",
    "name": "Kimi K3.1 Pro",
    "vendor": "moonshot",
    "mono": "MOO",
    "sub": "Moonshot",
    "cmpCtx": "Context 1M",
    "href": "/models/kimi-k3.1-pro",
    "ctx": "1M",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.2"
    },
    "outOff": {
      "main": "$10",
      "cache": null
    },
    "inTr": {
      "main": "$1.008",
      "cache": "Cache $0.1008"
    },
    "outTr": {
      "main": "$5.04",
      "cache": null
    }
  },
  {
    "modelId": "kimi-k3",
    "name": "Kimi K3",
    "vendor": "moonshot",
    "mono": "MOO",
    "sub": "Moonshot",
    "cmpCtx": "Context 1M",
    "href": "/models/kimi-k3",
    "ctx": "1M",
    "inOff": {
      "main": "$3",
      "cache": "Cache $0.3"
    },
    "outOff": {
      "main": "$15",
      "cache": null
    },
    "inTr": {
      "main": "$1.5",
      "cache": "Cache $0.15"
    },
    "outTr": {
      "main": "$7.5",
      "cache": null
    }
  },
  {
    "modelId": "grok-4.7",
    "name": "Grok 4.7",
    "vendor": "xai",
    "mono": "XAI",
    "sub": "Xai",
    "cmpCtx": "Context 500K",
    "href": "/models/grok-4.7",
    "ctx": "500K",
    "inOff": {
      "main": "$2",
      "cache": "Cache $0.5"
    },
    "outOff": {
      "main": "$6",
      "cache": null
    },
    "inTr": {
      "main": "$0.3",
      "cache": "Cache $0.075"
    },
    "outTr": {
      "main": "$0.9",
      "cache": null
    }
  },
  {
    "modelId": "jev-1.14.0",
    "name": "Jev 1.14.0",
    "vendor": "typesafe",
    "mono": "TYP",
    "sub": "TypeSafe",
    "cmpCtx": "Context 64K",
    "href": "/models/jev-1.14.0",
    "ctx": "64K",
    "inOff": {
      "main": "$0.042",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0.084",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "jev-1.13.0",
    "name": "Jev 1.13.0",
    "vendor": "typesafe",
    "mono": "TYP",
    "sub": "TypeSafe",
    "cmpCtx": "Context 64K",
    "href": "/models/jev-1.13.0",
    "ctx": "64K",
    "inOff": {
      "main": "$0.042",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0.084",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "qwen4-max",
    "name": "Qwen4 Max",
    "vendor": "qwen",
    "mono": "QWE",
    "sub": "Qwen",
    "cmpCtx": "Context 1M",
    "href": "/models/qwen4-max",
    "ctx": "1M",
    "inOff": {
      "main": "$1.413",
      "cache": "Cache $0.071"
    },
    "outOff": {
      "main": "$4.24",
      "cache": null
    },
    "inTr": {
      "main": "$1.413",
      "cache": "Cache $0.071"
    },
    "outTr": {
      "main": "$4.24",
      "cache": null
    }
  },
  {
    "modelId": "qwen3.8-max",
    "name": "Qwen3.8 Max",
    "vendor": "qwen",
    "mono": "QWE",
    "sub": "Qwen",
    "cmpCtx": "Context 1M",
    "href": "/models/qwen3.8-max",
    "ctx": "1M",
    "inOff": {
      "main": "$1.7143",
      "cache": "Cache $0.2143"
    },
    "outOff": {
      "main": "$5.1429",
      "cache": null
    },
    "inTr": {
      "main": "$0.8572",
      "cache": "Cache $0.1072"
    },
    "outTr": {
      "main": "$2.5715",
      "cache": null
    }
  },
  {
    "modelId": "qwen3.8-flash",
    "name": "Qwen 3.8 Flash",
    "vendor": "qwen",
    "mono": "QWE",
    "sub": "Qwen",
    "cmpCtx": "Context 1M",
    "href": "/models/qwen3.8-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.1143",
      "cache": "Cache $0.0143"
    },
    "outOff": {
      "main": "$0.3857",
      "cache": null
    },
    "inTr": {
      "main": "$0.0877",
      "cache": "Cache $0.011"
    },
    "outTr": {
      "main": "$0.2958",
      "cache": null
    }
  },
  {
    "modelId": "qwen3.7-max",
    "name": "Qwen 3.7 Max",
    "vendor": "qwen",
    "mono": "QWE",
    "sub": "Qwen",
    "cmpCtx": "Context 1M",
    "href": "/models/qwen3.7-max",
    "ctx": "1M",
    "inOff": {
      "main": "$1.7143",
      "cache": "Cache $0.3429"
    },
    "outOff": {
      "main": "$5.1429",
      "cache": null
    },
    "inTr": {
      "main": "$0.8572",
      "cache": "Cache $0.1715"
    },
    "outTr": {
      "main": "$2.5715",
      "cache": null
    }
  },
  {
    "modelId": "qwen3.7-flash",
    "name": "Qwen3.7 Flash",
    "vendor": "qwen",
    "mono": "QWE",
    "sub": "Qwen",
    "cmpCtx": "Context 1M",
    "href": "/models/qwen3.7-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.0286",
      "cache": "Cache $0.0057"
    },
    "outOff": {
      "main": "$0.1143",
      "cache": null
    },
    "inTr": {
      "main": "$0.0286",
      "cache": "Cache $0.0057"
    },
    "outTr": {
      "main": "$0.1143",
      "cache": null
    }
  },
  {
    "modelId": "glm-5.4",
    "name": "GLM-5.4",
    "vendor": "zhipu",
    "mono": "GLM",
    "sub": "GLM",
    "cmpCtx": "Context 1M",
    "href": "/models/glm-5.4",
    "ctx": "1M",
    "inOff": {
      "main": "$1.4",
      "cache": "Cache $0.26"
    },
    "outOff": {
      "main": "$4.4",
      "cache": null
    },
    "inTr": {
      "main": "$0.7056",
      "cache": "Cache $0.131"
    },
    "outTr": {
      "main": "$2.2176",
      "cache": null
    }
  },
  {
    "modelId": "glm-5.3-flash",
    "name": "GLM-5.3-Flash (Ox Alpha)",
    "vendor": "zhipu",
    "mono": "GLM",
    "sub": "GLM",
    "cmpCtx": "Context 1M",
    "href": "/models/glm-5.3-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.114",
      "cache": "Cache $0.03"
    },
    "outOff": {
      "main": "$0.4",
      "cache": null
    },
    "inTr": {
      "main": "$0.0571",
      "cache": "Cache $0.015"
    },
    "outTr": {
      "main": "$0.2004",
      "cache": null
    }
  },
  {
    "modelId": "glm-5.3-flash-free",
    "name": "GLM 5.3 Flash福利版",
    "vendor": "zhipu",
    "mono": "GLM",
    "sub": "GLM",
    "cmpCtx": "Context 1M",
    "href": "/models/glm-5.3-flash-free",
    "ctx": "1M",
    "inOff": {
      "main": "$0.114",
      "cache": "Cache $0.03"
    },
    "outOff": {
      "main": "$0.4",
      "cache": null
    },
    "inTr": {
      "main": "$0.0001",
      "cache": "Cache $0"
    },
    "outTr": {
      "main": "$0.0004",
      "cache": null
    }
  },
  {
    "modelId": "glm-5.3",
    "name": "GLM-5.3",
    "vendor": "zhipu",
    "mono": "GLM",
    "sub": "GLM",
    "cmpCtx": "Context 1M",
    "href": "/models/glm-5.3",
    "ctx": "1M",
    "inOff": {
      "main": "$1.4",
      "cache": "Cache $0.26"
    },
    "outOff": {
      "main": "$4.4",
      "cache": null
    },
    "inTr": {
      "main": "$0.7",
      "cache": "Cache $0.13"
    },
    "outTr": {
      "main": "$2.2",
      "cache": null
    }
  },
  {
    "modelId": "glm-5.2",
    "name": "GLM-5.2",
    "vendor": "zhipu",
    "mono": "GLM",
    "sub": "GLM",
    "cmpCtx": "Context 1M",
    "href": "/models/glm-5.2",
    "ctx": "1M",
    "inOff": {
      "main": "$1.4",
      "cache": "Cache $0.26"
    },
    "outOff": {
      "main": "$4.4",
      "cache": null
    },
    "inTr": {
      "main": "$0.7",
      "cache": "Cache $0.13"
    },
    "outTr": {
      "main": "$2.2",
      "cache": null
    }
  },
  {
    "modelId": "doubao-seed-2.1-pro",
    "name": "Doubao Seed 2.1 Pro",
    "vendor": "bytedance",
    "mono": "BYT",
    "sub": "ByteDance",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/doubao-seed-2.1-pro",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.8571",
      "cache": "Cache $0.1714"
    },
    "outOff": {
      "main": "$4.2857",
      "cache": null
    },
    "inTr": {
      "main": "$0.4354",
      "cache": "Cache $0.0871"
    },
    "outTr": {
      "main": "$2.1771",
      "cache": null
    }
  },
  {
    "modelId": "doubao-seed-2.1-lite",
    "name": "Doubao Seed 2.1 Lite",
    "vendor": "bytedance",
    "mono": "BYT",
    "sub": "ByteDance",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/doubao-seed-2.1-lite",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.1143",
      "cache": "Cache $0.0229"
    },
    "outOff": {
      "main": "$0.3857",
      "cache": null
    },
    "inTr": {
      "main": "$0.0571",
      "cache": "Cache $0.0114"
    },
    "outTr": {
      "main": "$0.1929",
      "cache": null
    }
  },
  {
    "modelId": "doubao-seed-2.0-lite",
    "name": "Doubao Seed 2.0 Lite",
    "vendor": "bytedance",
    "mono": "BYT",
    "sub": "ByteDance",
    "cmpCtx": "Context 256K",
    "href": "/models/doubao-seed-2.0-lite",
    "ctx": "256K",
    "inOff": {
      "main": "$0.0857",
      "cache": "Cache $0.0171"
    },
    "outOff": {
      "main": "$0.5143",
      "cache": null
    },
    "inTr": {
      "main": "$0.0857",
      "cache": "Cache $0.0171"
    },
    "outTr": {
      "main": "$0.5143",
      "cache": null
    }
  },
  {
    "modelId": "mj_imagine",
    "name": "Midjourney MJ",
    "vendor": "midjourney",
    "mono": "MID",
    "sub": "Midjourney",
    "cmpCtx": "Context —",
    "href": "/models/mj_imagine",
    "ctx": "—",
    "inOff": {
      "main": "$0",
      "cache": null
    },
    "outOff": {
      "main": "$0",
      "cache": null
    },
    "inTr": {
      "main": "$0",
      "cache": null
    },
    "outTr": {
      "main": "$0",
      "cache": null
    }
  },
  {
    "modelId": "minimax-m3.1-flash",
    "name": "MiniMax M3.1 Flash",
    "vendor": "minimax",
    "mono": "MIN",
    "sub": "MiniMax",
    "cmpCtx": "Context 1M",
    "href": "/models/minimax-m3.1-flash",
    "ctx": "1M",
    "inOff": {
      "main": "$0.15",
      "cache": "Cache $0.015"
    },
    "outOff": {
      "main": "$0.6",
      "cache": null
    },
    "inTr": {
      "main": "$0.075",
      "cache": "Cache $0.0075"
    },
    "outTr": {
      "main": "$0.3",
      "cache": null
    }
  },
  {
    "modelId": "MiniMax-M3",
    "name": "MiniMax M3",
    "vendor": "minimax",
    "mono": "MIN",
    "sub": "MiniMax",
    "cmpCtx": "Context 1M",
    "href": "/models/MiniMax-M3",
    "ctx": "1M",
    "inOff": {
      "main": "$0.3",
      "cache": "Cache $0.06"
    },
    "outOff": {
      "main": "$1.2",
      "cache": null
    },
    "inTr": {
      "main": "$0.15",
      "cache": "Cache $0.03"
    },
    "outTr": {
      "main": "$0.6",
      "cache": null
    }
  },
  {
    "modelId": "hy4-flash",
    "name": "HY4 Flash",
    "vendor": "tencent",
    "mono": "TEN",
    "sub": "Tencent",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/hy4-flash",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.0714",
      "cache": "Cache $0.0029"
    },
    "outOff": {
      "main": "$0.2857",
      "cache": null
    },
    "inTr": {
      "main": "$0.0571",
      "cache": "Cache $0.0023"
    },
    "outTr": {
      "main": "$0.2286",
      "cache": null
    }
  },
  {
    "modelId": "hy4",
    "name": "HY4",
    "vendor": "tencent",
    "mono": "TEN",
    "sub": "Tencent",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/hy4",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.8571",
      "cache": "Cache $0.0429"
    },
    "outOff": {
      "main": "$2.5714",
      "cache": null
    },
    "inTr": {
      "main": "$0.6857",
      "cache": "Cache $0.0343"
    },
    "outTr": {
      "main": "$2.0571",
      "cache": null
    }
  },
  {
    "modelId": "mimo-v2.6-pro",
    "name": "MiMo V2.6 Pro",
    "vendor": "xiaomi",
    "mono": "XIA",
    "sub": "Xiaomi",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/mimo-v2.6-pro",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.4286",
      "cache": "Cache $0.0036"
    },
    "outOff": {
      "main": "$0.8571",
      "cache": null
    },
    "inTr": {
      "main": "$0.2143",
      "cache": "Cache $0.0018"
    },
    "outTr": {
      "main": "$0.4286",
      "cache": null
    }
  },
  {
    "modelId": "mimo-v2.6-flash",
    "name": "MiMo V2.6 Flash",
    "vendor": "xiaomi",
    "mono": "XIA",
    "sub": "Xiaomi",
    "cmpCtx": "Context 1,048,576",
    "href": "/models/mimo-v2.6-flash",
    "ctx": "1,048,576",
    "inOff": {
      "main": "$0.1429",
      "cache": "Cache $0.0029"
    },
    "outOff": {
      "main": "$0.2857",
      "cache": null
    },
    "inTr": {
      "main": "$0.072",
      "cache": "Cache $0.0015"
    },
    "outTr": {
      "main": "$0.144",
      "cache": null
    }
  },
  {
    "modelId": "claude-haiku-4-5",
    "name": "Claude Haiku 4.5",
    "vendor": "anthropic",
    "mono": "ANT",
    "sub": "Anthropic",
    "cmpCtx": "Context 200K",
    "href": "/models/claude-haiku-4-5",
    "ctx": "200K",
    "inOff": {
      "main": "$1",
      "cache": "Cache $0.1"
    },
    "outOff": {
      "main": "$5",
      "cache": null
    },
    "inTr": {
      "main": "$0.294",
      "cache": "Cache $0.0294"
    },
    "outTr": {
      "main": "$1.47",
      "cache": null
    }
  }
]

export const VENDOR_FILTERS = [
  { key: 'featured', label: '精选' },
  { key: 'openai', label: 'OpenAI' },
  { key: 'anthropic', label: 'Anthropic' },
  { key: 'google', label: 'Google' },
  { key: 'deepseek', label: 'DeepSeek' },
  { key: 'moonshot', label: 'Moonshot' },
  { key: 'xai', label: 'Xai' },
  { key: 'typesafe', label: 'TypeSafe' },
  { key: 'qwen', label: 'Qwen' },
  { key: 'zhipu', label: 'GLM' },
  { key: 'bytedance', label: 'Bytedance' },
  { key: 'midjourney', label: 'Midjourney' },
  { key: 'minimax', label: 'Minimax' },
  { key: 'tencent', label: 'Tencent' },
  { key: 'xiaomi', label: 'Xiaomi' },
] as const
