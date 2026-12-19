import type { RequestHandler } from 'express'
import { z } from 'zod'
import { MailNotConfiguredError, sendContactMail } from '../services/mailer.js'

const schema = z.object({
  name: z.string().trim().min(2, 'Name is too short').max(80),
  email: z.string().trim().email('Enter a valid email').max(120),
  subject: z.string().trim().min(3, 'Subject is too short').max(120),
  message: z.string().trim().min(10, 'Message is too short').max(4000),
  website: z.string().max(0).optional(), // honeypot: must stay empty
  startedAt: z.number().int(), // client timestamp when the form was first shown
})

const MIN_FILL_MS = 2500
const MAX_LINKS = 3

export const submitContact: RequestHandler = async (req, res, next) => {
  const parsed = schema.safeParse(req.body)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const i of parsed.error.issues) fields[String(i.path[0])] = i.message
    // A filled honeypot / malformed body is pretended-success for bots.
    if (fields.website) return void res.json({ ok: true })
    return void res.status(400).json({ ok: false, error: 'Please check the form.', fields })
  }
  const d = parsed.data
  const elapsed = Date.now() - d.startedAt
  const links = (d.message.match(/https?:\/\//gi) ?? []).length
  // Bots submit instantly or stuff links; accept silently without sending.
  if (elapsed < MIN_FILL_MS || links > MAX_LINKS) return void res.json({ ok: true })

  try {
    await sendContactMail({ ...d, ip: req.ip })
    res.json({ ok: true })
  } catch (e) {
    if (e instanceof MailNotConfiguredError) {
      return void res.status(503).json({ ok: false, error: 'Messaging is not configured yet. Please email directly.' })
    }
    next(e)
  }
}
