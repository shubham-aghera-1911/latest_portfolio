import { Router } from 'express'
import { submitContact } from '../controllers/contact.js'
import { contactLimiter } from '../middleware/rateLimit.js'

const router = Router()
router.get('/health', (_req, res) => res.json({ ok: true }))
router.post('/contact', contactLimiter, submitContact)
export default router
