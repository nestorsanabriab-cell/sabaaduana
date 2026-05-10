import { createServer } from 'http'
import { readFileSync, existsSync } from 'fs'
import { join, extname } from 'path'

const PORT = 7500
const ROOT = '/home/sabaestudioaduanero/htdocs/www.sabaestudioaduanero.com.py/dist'
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
}

const IMMUTABLE_EXTS = new Set(['.js', '.css', '.svg', '.ico', '.png', '.jpg', '.woff2', '.woff', '.ttf'])
const ONE_YEAR = 31536000

createServer((req, res) => {
  let url = req.url.split('?')[0]
  if (url === '/') url = '/index.html'

  const filePath = join(ROOT, url)
  if (!existsSync(filePath)) {
    res.writeHead(404)
    res.end('Not Found')
    return
  }

  const ext = extname(filePath)
  const contentType = MIME[ext] || 'application/octet-stream'
  const isImmutable = IMMUTABLE_EXTS.has(ext)

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': isImmutable
      ? `public, max-age=${ONE_YEAR}, immutable`
      : 'no-cache',
    'Access-Control-Allow-Origin': '*',
  })

  res.end(readFileSync(filePath))
}).listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
