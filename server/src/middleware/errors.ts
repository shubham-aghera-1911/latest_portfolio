import type { ErrorRequestHandler, RequestHandler } from 'express'
import { env } from '../config/env.js'

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ ok: false, error: 'Not found' })
}

// Never leak stack traces or internals to the client.
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err?.message === 'Origin not allowed') return void res.status(403).json({ ok: false, error: 'Origin not allowed' })
  console.error('[error]', env.isProd ? err?.message : err)
  const status = err?.type === 'entity.too.large' ? 413 : err?.type === 'entity.parse.failed' ? 400 : 500
  const msg = ({ 413: 'Payload too large', 400: 'Invalid request body', 500: 'Something went wrong' } as Record<number, string>)[status]
  res.status(status).json({ ok: false, error: msg })
}
