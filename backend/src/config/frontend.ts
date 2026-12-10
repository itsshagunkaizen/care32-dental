import express from 'express'
import type { Express } from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { existsSync } from 'node:fs'

const currentDirectory = path.dirname(
  fileURLToPath(import.meta.url)
)

export function mountFrontend(app: Express) {
  const frontendDirectory = path.resolve(
    currentDirectory,
    '../../../frontend/dist'
  )

  const indexFile = path.join(
    frontendDirectory,
    'index.html'
  )

  if (!existsSync(indexFile)) {
    throw new Error('Production frontend build not found.')
  }

  app.use((req, res, next) => {
    if (
      req.path === '/admin' ||
      req.path.startsWith('/admin/')
    ) {
      res.setHeader(
        'X-Robots-Tag',
        'noindex, nofollow, noarchive'
      )
      res.setHeader('Cache-Control', 'no-store')
    }

    next()
  })

  app.use(
    express.static(frontendDirectory, {
      index: false,
      setHeaders(res, filePath) {
        if (
          filePath.includes(
            `${path.sep}assets${path.sep}`
          )
        ) {
          res.setHeader(
            'Cache-Control',
            'public, max-age=31536000, immutable'
          )
        } else {
          res.setHeader(
            'Cache-Control',
            'no-cache'
          )
        }
      },
    })
  )

  app.get('/{*splat}', (req, res, next) => {
    if (
      req.path === '/api' ||
      req.path.startsWith('/api/')
    ) {
      next()
      return
    }

    res.setHeader('Cache-Control', 'no-cache')

    if (
      req.path === '/admin' ||
      req.path.startsWith('/admin/')
    ) {
      res.setHeader('Cache-Control', 'no-store')
    }

    res.sendFile(indexFile)
  })
}
