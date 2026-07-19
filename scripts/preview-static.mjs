import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve } from 'node:path'

const root = resolve('.output/public')
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2'
}

if (!existsSync(root)) {
  console.error('Build estatico nao encontrado. Rode pnpm generate primeiro.')
  process.exit(1)
}

createServer((request, response) => {
  const urlPath = decodeURIComponent((request.url || '/').split('?')[0] || '/')
  let filePath = resolve(join(root, urlPath))

  if (!filePath.startsWith(root)) {
    response.writeHead(403)
    response.end('Forbidden')
    return
  }

  if (existsSync(filePath) && statSync(filePath).isDirectory()) {
    filePath = join(filePath, 'index.html')
  }

  if (!existsSync(filePath)) {
    filePath = join(root, '200.html')
  }

  response.writeHead(200, {
    'Content-Type': contentTypes[extname(filePath)] || 'application/octet-stream'
  })
  createReadStream(filePath).pipe(response)
}).listen(port, host, () => {
  console.log(`Preview estatico em http://${host}:${port}`)
})
