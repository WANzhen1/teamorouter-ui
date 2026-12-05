// Generated from teamorouter.com/docs (2026-12-05). Do not edit by hand.
export interface DocsNavItem { label: string; to: string }
export interface DocsNavGroup { title: string; items: DocsNavItem[] }

export const DOCS_NAV: DocsNavGroup[] = [
  {
    "title": "概览",
    "items": [
      {
        "label": "快速开始",
        "to": "/docs/quickstart"
      },
      {
        "label": "模型与协议",
        "to": "/docs/api-integration"
      }
    ]
  },
  {
    "title": "编码 CLI 与桌面端",
    "items": [
      {
        "label": "Claude Code 命令行",
        "to": "/docs/install-claude-code"
      },
      {
        "label": "Codex 客户端",
        "to": "/docs/install-codex-desktop"
      },
      {
        "label": "Codex 命令行",
        "to": "/docs/install-codex"
      },
      {
        "label": "Claude 客户端",
        "to": "/docs/install-claude-desktop"
      },
      {
        "label": "Gemini CLI",
        "to": "/docs/install-gemini-cli"
      },
      {
        "label": "OpenCode",
        "to": "/docs/install-opencode"
      },
      {
        "label": "CC Switch",
        "to": "/docs/install-cc-switch"
      },
      {
        "label": "DeepSeek Harness",
        "to": "/docs/install-deepseek-harness"
      }
    ]
  },
  {
    "title": "IDE 与编辑器插件",
    "items": [
      {
        "label": "Cursor",
        "to": "/docs/install-cursor"
      },
      {
        "label": "VSCode + Cline",
        "to": "/docs/install-vscode-cline"
      },
      {
        "label": "VS Code + Copilot Chat",
        "to": "/docs/install-vscode-copilot"
      },
      {
        "label": "Kilo Code",
        "to": "/docs/install-kilo-code"
      },
      {
        "label": "Trae",
        "to": "/docs/install-trae"
      },
      {
        "label": "WorkBuddy",
        "to": "/docs/install-workbuddy"
      }
    ]
  },
  {
    "title": "对话客户端",
    "items": [
      {
        "label": "Cherry Studio",
        "to": "/docs/install-cherry-studio"
      },
      {
        "label": "Chatbox",
        "to": "/docs/install-chatbox"
      },
      {
        "label": "LobeChat",
        "to": "/docs/install-lobechat"
      },
      {
        "label": "NextChat",
        "to": "/docs/install-nextchat"
      },
      {
        "label": "LibreChat",
        "to": "/docs/install-librechat"
      },
      {
        "label": "SillyTavern",
        "to": "/docs/install-sillytavern"
      },
      {
        "label": "Open WebUI",
        "to": "/docs/install-open-webui"
      }
    ]
  },
  {
    "title": "SDK 与开发框架",
    "items": [
      {
        "label": "SDK 快速接入",
        "to": "/docs/sdk-quickstart"
      },
      {
        "label": "Vercel AI SDK",
        "to": "/docs/install-vercel-ai-sdk"
      },
      {
        "label": "从 OpenRouter 迁移",
        "to": "/docs/migrate-from-openrouter"
      }
    ]
  },
  {
    "title": "核心能力指南",
    "items": [
      {
        "label": "Prompt 缓存",
        "to": "/docs/prompt-caching"
      },
      {
        "label": "深度思考",
        "to": "/docs/reasoning"
      },
      {
        "label": "工具调用",
        "to": "/docs/tool-calling"
      },
      {
        "label": "结构化输出",
        "to": "/docs/structured-output"
      },
      {
        "label": "图像输入",
        "to": "/docs/image-input"
      },
      {
        "label": "快速模式",
        "to": "/docs/fast-mode"
      },
      {
        "label": "长上下文 1M",
        "to": "/docs/long-context"
      }
    ]
  },
  {
    "title": "计费、限流与排障",
    "items": [
      {
        "label": "速率限制",
        "to": "/docs/rate-limits"
      },
      {
        "label": "计费与扣费 FAQ",
        "to": "/docs/billing-faq"
      },
      {
        "label": "错误码",
        "to": "/docs/error-codes"
      }
    ]
  },
  {
    "title": "API 参考",
    "items": [
      {
        "label": "创建消息",
        "to": "/docs/messages"
      },
      {
        "label": "创建对话补全",
        "to": "/docs/chat-completions"
      },
      {
        "label": "创建 Responses 响应",
        "to": "/docs/responses"
      },
      {
        "label": "生成内容",
        "to": "/docs/gemini-generate"
      },
      {
        "label": "GPT Image 图像生成",
        "to": "/docs/images-generations"
      },
      {
        "label": "视频生成",
        "to": "/docs/video-generation-api"
      },
      {
        "label": "Jev API 调用",
        "to": "/docs/jev-api"
      },
      {
        "label": "Midjourney（MJ）API",
        "to": "/docs/midjourney-api"
      },
      {
        "label": "查询模型定价",
        "to": "/docs/models-pricing"
      }
    ]
  }
]

export interface ProtocolRow {
  name: string
  baseUrl: string
  header: string
  ref: string
}

export const PROTOCOL_ROWS: ProtocolRow[] = [
  {
    "name": "Anthropic 原生（Claude 唯一推荐）",
    "baseUrl": "https://api.teamorouter.com",
    "header": "x-api-key: sk-teamo-xxxxxx",
    "ref": "/docs/messages"
  },
  {
    "name": "OpenAI 兼容",
    "baseUrl": "https://api.teamorouter.com/v1",
    "header": "Authorization: Bearer sk-teamo-xxxxxx",
    "ref": "/docs/chat-completions"
  },
  {
    "name": "Google Gemini 原生",
    "baseUrl": "https://api.teamorouter.com",
    "header": "x-goog-api-key: sk-teamo-xxxxxx",
    "ref": "/docs/gemini-generate"
  },
  {
    "name": "TypeSafe (Jev)",
    "baseUrl": "https://api.teamorouter.com/v1/systemone",
    "header": "Authorization: Bearer sk-teamo-xxxxxx",
    "ref": "/docs/jev-api"
  },
  {
    "name": "MJ Tasks",
    "baseUrl": "https://api.teamorouter.com",
    "header": "Authorization: Bearer sk-teamo-xxxxxx",
    "ref": "/docs/midjourney-api"
  }
]

export const DOCS_INTRO = "TeamoRouter 同时提供 Anthropic 原生、OpenAI 兼容 与 Google Gemini 原生 协议，以及图像、视频与专有模型接口。选择对应协议的 Base URL 与请求头，即可直接通过官方 SDK 或任意兼容客户端调用。"

export const DOCS_KEY_NOTE = "文中的 sk-teamo-xxxxxx 请替换为你自己的 API Key，妥善保管、不要提交到代码仓库。"

export const DOCS_DEEP_DIVE = [
  {
    "label": "Prompt 缓存",
    "to": "/docs/prompt-caching"
  },
  {
    "label": "深度思考",
    "to": "/docs/reasoning"
  },
  {
    "label": "工具调用",
    "to": "/docs/tool-calling"
  },
  {
    "label": "结构化输出",
    "to": "/docs/structured-output"
  },
  {
    "label": "图像输入",
    "to": "/docs/image-input"
  },
  {
    "label": "快速模式",
    "to": "/docs/fast-mode"
  },
  {
    "label": "长上下文 1M",
    "to": "/docs/long-context"
  },
  {
    "label": "速率限制",
    "to": "/docs/rate-limits"
  },
  {
    "label": "错误码",
    "to": "/docs/error-codes"
  }
]
