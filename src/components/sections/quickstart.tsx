import { useMemo, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Check, Copy, ExternalLink, Terminal } from 'lucide-react'
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { SimpleSelect } from '@/components/ui/select'
import { MODELS } from '@/data/models'
import { cn } from '@/lib/utils'

type Lang = 'python' | 'typescript' | 'curl' | 'go' | 'java' | 'rust' | 'php' | 'ruby'
type Client = 'api' | 'codex' | 'claude' | 'cli' | 'other'

const LANGS: { value: Lang; label: string; file: string }[] = [
  { value: 'python', label: 'Python', file: 'main.py' },
  { value: 'typescript', label: 'TypeScript', file: 'main.ts' },
  { value: 'curl', label: 'curl', file: 'request.sh' },
  { value: 'go', label: 'Go', file: 'main.go' },
  { value: 'java', label: 'Java', file: 'Main.java' },
  { value: 'rust', label: 'Rust', file: 'main.rs' },
  { value: 'php', label: 'PHP', file: 'index.php' },
  { value: 'ruby', label: 'Ruby', file: 'main.rb' },
]

const CLIENTS: { value: Client; label: string }[] = [
  { value: 'api', label: 'API' },
  { value: 'codex', label: 'Codex 客户端' },
  { value: 'claude', label: 'Claude 客户端' },
  { value: 'cli', label: '命令行' },
  { value: 'other', label: '其他' },
]

const TEXT_MODELS = MODELS.filter((m) => !m.upcoming && m.modality === 'text' && m.id)

function buildCode(lang: Lang, model: string): string {
  switch (lang) {
    case 'python':
      return `from openai import OpenAI

client = OpenAI(
    base_url="https://api.teamorouter.com/v1",  # 只改这一行
    api_key="<TEAMOROUTER_API_KEY>",
)
response = client.chat.completions.create(
    model="${model}",
    messages=[{"role": "user", "content": "Hello"}],
)
print(response.choices[0].message.content)`
    case 'typescript':
      return `import OpenAI from 'openai'

const client = new OpenAI({
  baseURL: 'https://api.teamorouter.com/v1', // 只改这一行
  apiKey: process.env.TEAMOROUTER_API_KEY,
})

const response = await client.chat.completions.create({
  model: '${model}',
  messages: [{ role: 'user', content: 'Hello' }],
})
console.log(response.choices[0].message.content)`
    case 'curl':
      return `curl https://api.teamorouter.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TEAMOROUTER_API_KEY" \\
  -d '{
    "model": "${model}",
    "messages": [{"role": "user", "content": "Hello"}]
  }'`
    case 'go':
      return `package main

import (
	"context"
	"fmt"
	openai "github.com/sashabaranov/go-openai"
)

func main() {
	cfg := openai.DefaultConfig("<TEAMOROUTER_API_KEY>")
	cfg.BaseURL = "https://api.teamorouter.com/v1" // 只改这一行
	client := openai.NewClientWithConfig(cfg)

	resp, err := client.CreateChatCompletion(context.Background(),
		openai.ChatCompletionRequest{
			Model:    "${model}",
			Messages: []openai.ChatCompletionMessage{{Role: "user", Content: "Hello"}},
		})
	if err != nil {
		panic(err)
	}
	fmt.Println(resp.Choices[0].Message.Content)
}`
    case 'java':
      return `import com.openai.client.OpenAIClient;
import com.openai.client.okhttp.OpenAIOkHttpClient;
import com.openai.models.chat.completions.*;

public class Main {
  public static void main(String[] args) {
    OpenAIClient client = OpenAIOkHttpClient.builder()
        .baseUrl("https://api.teamorouter.com/v1") // 只改这一行
        .apiKey(System.getenv("TEAMOROUTER_API_KEY"))
        .build();

    ChatCompletion completion = client.chat().completions().create(
        ChatCompletionCreateParams.builder()
            .model("${model}")
            .addUserMessage("Hello")
            .build());
    System.out.println(completion.choices().get(0).message().content());
  }
}`
    case 'rust':
      return `use async_openai::{
    config::OpenAIConfig,
    types::{ChatCompletionRequestUserMessageArgs, CreateChatCompletionRequestArgs},
    Client,
};

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let cfg = OpenAIConfig::new()
        .with_api_base("https://api.teamorouter.com/v1") // 只改这一行
        .with_api_key(std::env::var("TEAMOROUTER_API_KEY")?);
    let client = Client::with_config(cfg);

    let req = CreateChatCompletionRequestArgs::default()
        .model("${model}")
        .messages([ChatCompletionRequestUserMessageArgs::default()
            .content("Hello")
            .build()?])
        .build()?;
    let resp = client.chat().create(req).await?;
    println!("{}", resp.choices[0].message.content.as_ref().unwrap());
    Ok(())
}`
    case 'php':
      return `<?php
$client = OpenAI::factory()
    ->withBaseUri('https://api.teamorouter.com/v1') // 只改这一行
    ->withApiKey(getenv('TEAMOROUTER_API_KEY'))
    ->make();

$response = $client->chat()->create([
    'model' => '${model}',
    'messages' => [['role' => 'user', 'content' => 'Hello']],
]);
echo $response->choices[0]->message->content;`
    case 'ruby':
      return `require 'openai'

client = OpenAI::Client.new(
  uri_base: 'https://api.teamorouter.com/v1', # 只改这一行
  access_token: ENV.fetch('TEAMOROUTER_API_KEY')
)

response = client.chat(
  parameters: {
    model: '${model}',
    messages: [{ role: 'user', content: 'Hello' }]
  }
)
puts response.dig('choices', 0, 'message', 'content')`
  }
}

const CLIENT_NOTES: Record<Client, { title: string; body: string; cta?: { label: string; to: string } }> = {
  api: {
    title: '接入生产环境或 Agent Harness',
    body: '100% 协议兼容，只改一行 Base URL，即可接入生产环境。',
    cta: { label: '查看 API 文档', to: '/docs' },
  },
  codex: {
    title: '免 Key，一键接入 Codex',
    body: '下载 Teamo 客户端，自动完成配置（新手推荐）。',
    cta: { label: '下载客户端', to: '/download' },
  },
  claude: {
    title: 'Claude 客户端接入',
    body: '使用 Anthropic 原生协议，Base URL 指向 api.teamorouter.com。',
    cta: { label: '查看接入文档', to: '/docs' },
  },
  cli: {
    title: '命令行接入',
    body: '通过环境变量注入 Base URL 与 API Key，Claude Code / Codex CLI 通用。',
    cta: { label: '查看 CLI 文档', to: '/docs' },
  },
  other: {
    title: '其他兼容客户端',
    body: '同样适用于 Codex、Claude Desktop、OpenClaw、CC-Switch，以及任何兼容 OpenAI 协议的客户端。',
    cta: { label: '查看全部接入方式', to: '/docs' },
  },
}

export function Quickstart() {
  const [lang, setLang] = useState<Lang>('python')
  const [client, setClient] = useState<Client>('api')
  const [model, setModel] = useState('gpt-6.2-astra')
  const [copied, setCopied] = useState(false)

  const code = useMemo(() => buildCode(lang, model), [lang, model])
  const file = LANGS.find((l) => l.value === lang)?.file ?? 'main.py'
  const note = CLIENT_NOTES[client]

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="quickstart" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">快速开始</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            100% 协议兼容，只改一行 Base URL，即可接入生产环境；只需下载 Teamo 客户端，即可一键接入
            Codex / CC。
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
          <div className="space-y-4">
            <TabsRoot value={client} onValueChange={(v) => setClient(v as Client)}>
              <TabsList className="max-w-full">
                {CLIENTS.map((c) => (
                  <TabsTrigger key={c.value} value={c.value}>
                    {c.label}
                  </TabsTrigger>
                ))}
                <TabsIndicator />
              </TabsList>
            </TabsRoot>

            <div className="rounded-lg border border-border bg-card p-5">
              <h3 className="text-base font-medium">{note.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{note.body}</p>
              {note.cta ? (
                <Button variant="outline" size="sm" className="mt-4" render={<Link to={note.cta.to} />}>
                  {note.cta.label}
                  <ExternalLink className="size-3.5" />
                </Button>
              ) : null}
            </div>

            <div className="rounded-lg border border-border bg-card p-5">
              <div className="text-sm font-medium">模型</div>
              <p className="mt-1 text-xs text-muted-foreground">
                共 {TEXT_MODELS.length} 款文本模型可用
              </p>
              <SimpleSelect
                value={model}
                onValueChange={setModel}
                options={TEXT_MODELS.slice(0, 80).map((m) => ({ value: m.id, label: m.name }))}
                ariaLabel="选择模型"
                className="mt-3 w-full"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-center gap-2 border-b border-border bg-secondary/40 px-3 py-2">
              <Terminal className="size-3.5 text-muted-foreground" />
              <TabsRoot value={lang} onValueChange={(v) => setLang(v as Lang)} className="min-w-0 flex-1">
                <TabsList className="max-w-full bg-transparent p-0">
                  {LANGS.map((l) => (
                    <TabsTrigger key={l.value} value={l.value} className="text-xs">
                      {l.label}
                    </TabsTrigger>
                  ))}
                  <TabsIndicator />
                </TabsList>
              </TabsRoot>
              <span className="hidden font-mono text-[11px] text-muted-foreground sm:inline">{file}</span>
              <Button variant="ghost" size="icon" className="size-7" aria-label="复制代码" onClick={copy}>
                {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
              </Button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-6">
              <code>
                {code.split('\n').map((line, i) => (
                  <span key={i} className="flex">
                    <span className="w-8 shrink-0 pr-3 text-right text-muted-foreground/50 select-none">
                      {i + 1}
                    </span>
                    <span
                      className={cn(
                        line.includes('只改这一行') && 'text-[#fd924f]',
                        line.trimStart().startsWith('#') && 'text-muted-foreground',
                      )}
                    >
                      {line || ' '}
                    </span>
                  </span>
                ))}
              </code>
            </pre>
            <div className="border-t border-border bg-secondary/20 px-4 py-3 text-xs text-muted-foreground">
              把 Base URL 指向 TeamoRouter、填入你的 API Key，其余代码保持不变。
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
