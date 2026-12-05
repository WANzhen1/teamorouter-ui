/** The code samples the original editor shows, with lightweight token colours. */
type Token = { v: string; k?: 's' | 'c' }

export type Lang = 'python' | 'typescript' | 'curl' | 'go' | 'java' | 'rust' | 'php' | 'ruby'

export const LANG_FILE: Record<Lang, string> = {
  python: 'main.py',
  typescript: 'main.ts',
  curl: 'request.sh',
  go: 'main.go',
  java: 'Main.java',
  rust: 'main.rs',
  php: 'main.php',
  ruby: 'main.rb',
}

const BASE = 'https://api.teamorouter.com/v1'

function py(model: string): Token[][] {
  return [
    [{ v: 'from openai import OpenAI', k: 'c' }],
    [],
    [{ v: 'client = ' }, { v: 'OpenAI(' }],
    [{ v: '    base_url=' }, { v: `"${BASE}"`, k: 's' }, { v: ',  # 只改这一行', k: 'c' }],
    [{ v: '    api_key=' }, { v: '"<TEAMOROUTER_API_KEY>"', k: 's' }, { v: ',' }],
    [{ v: ')' }],
    [],
    [{ v: 'response = client.chat.completions.create(' }],
    [{ v: '    model=' }, { v: `"${model}"`, k: 's' }, { v: ',' }],
    [{ v: '    messages=[{' }, { v: '"role"', k: 's' }, { v: ': ' }, { v: '"user"', k: 's' }, { v: ', ' }, { v: '"content"', k: 's' }, { v: ': ' }, { v: '"Hello"', k: 's' }, { v: '}],' }],
    [{ v: ')' }],
    [],
    [{ v: 'print(response.choices[0].message.content)' }],
  ]
}

function ts(model: string): Token[][] {
  return [
    [{ v: "import OpenAI from 'openai'", k: 'c' }],
    [],
    [{ v: 'const client = new OpenAI({' }],
    [{ v: '  baseURL: ' }, { v: `'${BASE}'`, k: 's' }, { v: ', // 只改这一行', k: 'c' }],
    [{ v: '  apiKey: ' }, { v: "'<TEAMOROUTER_API_KEY>'", k: 's' }, { v: ',' }],
    [{ v: '})' }],
    [],
    [{ v: 'const res = await client.chat.completions.create({' }],
    [{ v: '  model: ' }, { v: `'${model}'`, k: 's' }, { v: ',' }],
    [{ v: "  messages: [{ role: 'user', content: 'Hello' }]," }],
    [{ v: '})' }],
    [],
    [{ v: 'console.log(res.choices[0].message.content)' }],
  ]
}

function curl(model: string): Token[][] {
  return [
    [{ v: `curl ${BASE}/chat/completions \\`, k: 'c' }],
    [{ v: '  -H ' }, { v: '"Authorization: Bearer $TEAMOROUTER_API_KEY"', k: 's' }, { v: ' \\' }],
    [{ v: '  -H ' }, { v: '"Content-Type: application/json"', k: 's' }, { v: ' \\' }],
    [{ v: '  -d ' }, { v: `'{"model":"${model}","messages":[{"role":"user","content":"Hello"}]}'`, k: 's' }],
    [],
    [{ v: '# 只改 Base URL，其余请求保持不变', k: 'c' }],
  ]
}

function go(model: string): Token[][] {
  return [
    [{ v: 'package main', k: 'c' }],
    [],
    [{ v: 'import (' }],
    [{ v: '    ' }, { v: '"context"', k: 's' }],
    [{ v: '    ' }, { v: '"fmt"', k: 's' }],
    [{ v: '    ' }, { v: '"github.com/openai/openai-go"', k: 's' }],
    [{ v: ')' }],
    [],
    [{ v: 'func main() {' }],
    [{ v: '    client := openai.NewClient(' }, { v: '"<TEAMOROUTER_API_KEY>"', k: 's' }, { v: ')' }],
    [{ v: '    client.BaseURL = ' }, { v: `"${BASE}"`, k: 's' }, { v: ' // 只改这一行', k: 'c' }],
    [{ v: `    // model: "${model}"`, k: 'c' }],
    [{ v: '    _ = context.Background()' }],
    [{ v: '    fmt.Println("ok")' }],
    [{ v: '}' }],
  ]
}

export function codeFor(lang: Lang, model: string): Token[][] {
  switch (lang) {
    case 'python':
      return py(model)
    case 'typescript':
      return ts(model)
    case 'curl':
      return curl(model)
    case 'go':
      return go(model)
    default:
      return py(model)
  }
}

/** Renders `<div class="ln"><i>n</i><span>tokens</span></div>` rows. */
export function CodeLines({ lines }: { lines: Token[][] }) {
  return (
    <pre id="qsxPre" tabIndex={0}>
      {lines.map((tokens, i) => (
        <div className="ln" key={i}>
          <i>{i + 1}</i>
          <span>
            {tokens.length === 0 ? ' ' : null}
            {tokens.map((t, j) => (
              <span key={j} className={t.k}>
                {t.v}
              </span>
            ))}
          </span>
        </div>
      ))}
    </pre>
  )
}
