import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { env } from './config/env.js'
import routes from './routes/index.js'
import { globalLimiter } from './middleware/rateLimit.js'
import { errorHandler, notFound } from './middleware/errors.js'

const app = express()
app.set('trust proxy', 1) // correct client IPs behind Render/Vercel proxies
app.disable('x-powered-by')
app.use(helmet())

const allowedPreviewOrigin =
  /^https:\/\/latest-portfolio-[a-z0-9]+-shubhamgamer1911-1810s-projects\.vercel\.app$/

app.use(
  cors({
    origin(origin, cb) {
      const allowed =
        !origin ||
        env.origins.includes(origin) ||
        allowedPreviewOrigin.test(origin)

      if (allowed) {
        return cb(null, true)
      }

      console.error('CORS blocked origin:', origin)
      return cb(new Error('Origin not allowed'))
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
  }),
)

app.use(express.json({ limit: '16kb' }))
app.use('/api', globalLimiter, routes)
app.use(notFound)
app.use(errorHandler)

app.listen(env.port, () => console.log(`API listening on :${env.port}`))
