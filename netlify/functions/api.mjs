import { handler as expressHandler } from '../../backend/dist/serverless.js'

export async function handler(event, context) {
  const prefix = '/.netlify/functions/api'

  const path = event.path.startsWith(prefix)
    ? event.path.slice(prefix.length)
    : event.path

  const normalizedPath =
    path === '/api' || path.startsWith('/api/')
      ? path
      : `/api${path.startsWith('/') ? path : `/${path}`}`

  return expressHandler(
    { ...event, path: normalizedPath },
    context
  )
}
