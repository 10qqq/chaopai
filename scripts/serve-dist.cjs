const fs = require('node:fs')
const http = require('node:http')
const path = require('node:path')
const { fileURLToPath } = require('node:url')

const root = path.resolve(__dirname, '..', 'dist')
const port = Number(process.env.PORT || 5173)
const host = process.env.HOST || '127.0.0.1'

const mimeTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url || '/', `http://${host}:${port}`)
  const pathname = decodeURIComponent(url.pathname)
  const requestedPath = path.normalize(path.join(root, pathname))
  const safePath = requestedPath.startsWith(root) ? requestedPath : root
  const filePath = fs.existsSync(safePath) && fs.statSync(safePath).isFile()
    ? safePath
    : path.join(root, 'index.html')
  const ext = path.extname(filePath)

  fs.createReadStream(filePath)
    .on('error', () => {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
      response.end('Not found')
    })
    .once('open', () => {
      response.writeHead(200, {
        'content-type': mimeTypes[ext] || 'application/octet-stream',
      })
    })
    .pipe(response)
})

server.listen(port, host, () => {
  console.log(`Serving ${root} at http://${host}:${port}/`)
})
