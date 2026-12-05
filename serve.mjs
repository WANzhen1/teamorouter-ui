import http from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, join, normalize } from 'node:path'
import { gzipSync } from 'node:zlib'

const ROOT = new URL('./dist/', import.meta.url).pathname
const PORT = Number(process.env.PORT || 4175)
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}
const COMPRESS = new Set(['.html', '.js', '.css', '.json', '.svg'])

http
  .createServer((req, res) => {
    const url = (req.url || '/').split('?')[0]
    let file = join(ROOT, normalize(decodeURIComponent(url)))
    let stat = null
    try {
      stat = statSync(file)
      if (stat.isDirectory()) {
        file = join(file, 'index.html')
        stat = statSync(file)
      }
    } catch {
      file = join(ROOT, 'index.html')
      try {
        stat = statSync(file)
      } catch {
        res.writeHead(404).end('not found')
        return
      }
    }
    const ext = extname(file)
    const type = TYPES[ext] || 'application/octet-stream'
    const headers = { 'Content-Type': type, 'Cache-Control': 'no-cache' }
    const accept = String(req.headers['accept-encoding'] || '')
    if (COMPRESS.has(ext) && accept.includes('gzip')) {
      const chunks = []
      const stream = createReadStream(file)
      stream.on('data', (c) => chunks.push(c))
      stream.on('end', () => {
        const body = gzipSync(Buffer.concat(chunks), { level: 9 })
        res.writeHead(200, { ...headers, 'Content-Encoding': 'gzip', 'Content-Length': body.length })
        res.end(body)
      })
      return
    }
    res.writeHead(200, { ...headers, 'Content-Length': stat.size })
    createReadStream(file).pipe(res)
  })
  .listen(PORT, '0.0.0.0', () => console.log('serving dist on', PORT))
