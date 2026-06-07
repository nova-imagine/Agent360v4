/**
 * NOVA Analytics Agent 360 — Production Server
 * Azure Web App (Node.js 18+) compatible server
 * Serves static files from ./public and Hono app from dist/index.js
 */

import { createServer } from 'node:http'
import { readFileSync, existsSync } from 'node:fs'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = parseInt(process.env.PORT || '8000', 10)
const NODE_ENV = process.env.NODE_ENV || 'production'

// MIME types for static file serving
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
}

// Serve static files from public directory
function serveStaticFile(urlPath, res) {
  const publicDir = join(__dirname, 'public')
  let filePath = join(publicDir, urlPath)

  if (existsSync(filePath) && !filePath.includes('..')) {
    const ext = extname(filePath)
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream'
    try {
      const content = readFileSync(filePath)
      res.writeHead(200, {
        'Content-Type': mimeType,
        'Cache-Control': NODE_ENV === 'production' ? 'public, max-age=86400' : 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      })
      res.end(content)
      return true
    } catch {
      return false
    }
  }
  return false
}

async function startServer() {
  let honoApp = null

  // Try to load the built Hono app from dist/index.js
  try {
    const distPath = join(__dirname, 'dist', 'index.js')
    if (existsSync(distPath)) {
      const module = await import(distPath)
      honoApp = module.default
      console.log(`✅ Loaded Hono app from dist/index.js`)
    } else {
      console.warn(`⚠️  dist/index.js not found — run 'npm run build' first`)
    }
  } catch (err) {
    console.error(`❌ Failed to load Hono app:`, err.message)
  }

  const server = createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://localhost:${PORT}`)
    const pathname = url.pathname

    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')

    if (req.method === 'OPTIONS') {
      res.writeHead(204)
      res.end()
      return
    }

    // Security headers
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('X-Frame-Options', 'SAMEORIGIN')
    res.setHeader('X-XSS-Protection', '1; mode=block')

    // Serve static files from /public/static/*
    if (pathname.startsWith('/static/')) {
      const served = serveStaticFile(pathname, res)
      if (served) return
    }

    // Serve root public files (favicon, etc)
    if (pathname === '/favicon.ico' || pathname === '/favicon.svg' || pathname === '/robots.txt') {
      const served = serveStaticFile(pathname, res)
      if (served) return
    }

    // Use Hono app for all routes if available
    if (honoApp) {
      try {
        const honoReq = new Request(`http://localhost:${PORT}${req.url}`, {
          method: req.method,
          headers: Object.fromEntries(
            Object.entries(req.headers).filter(([, v]) => v !== undefined)
          ),
          body: ['GET', 'HEAD'].includes(req.method || 'GET') ? undefined : req,
        })

        const honoRes = await honoApp.fetch(honoReq)
        res.writeHead(honoRes.status, Object.fromEntries(honoRes.headers.entries()))
        const body = await honoRes.arrayBuffer()
        res.end(Buffer.from(body))
        return
      } catch (err) {
        console.error('Hono app error:', err)
      }
    }

    // Fallback: 404
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not Found')
  })

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 NOVA Analytics Agent 360`)
    console.log(`   Server running at http://0.0.0.0:${PORT}`)
    console.log(`   Environment: ${NODE_ENV}`)
    console.log(`   Node.js: ${process.version}`)
  })

  // Graceful shutdown
  function shutdown(signal) {
    console.log(`\n📴 Received ${signal}, shutting down gracefully...`)
    server.close(() => {
      console.log('✅ Server closed')
      process.exit(0)
    })
    setTimeout(() => {
      console.error('⚠️  Forced exit after timeout')
      process.exit(1)
    }, 10000)
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
}

startServer().catch((err) => {
  console.error('Fatal startup error:', err)
  process.exit(1)
})
