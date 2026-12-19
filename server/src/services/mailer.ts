import nodemailer from 'nodemailer'
import { env } from '../config/env.js'

export interface ContactMessage { name: string; email: string; subject: string; message: string; ip?: string }

export class MailNotConfiguredError extends Error {}

let transporter: nodemailer.Transporter | null = null
const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.secure,
      auth: env.smtp.user ? { user: env.smtp.user, pass: env.smtp.pass } : undefined,
    })
  }
  return transporter
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function sendContactMail(m: ContactMessage) {
  if (env.dryRun) {
    console.log('[MAIL_DRY_RUN] contact message:', { ...m })
    return
  }
  if (!env.smtp.host || !env.contactTo || !env.contactFrom) {
    throw new MailNotConfiguredError('SMTP / CONTACT_TO is not configured')
  }
  await getTransporter().sendMail({
    from: env.contactFrom,
    to: env.contactTo,
    replyTo: `${m.name.replace(/[\r\n<>"]/g, '')} <${m.email}>`,
    subject: `[Portfolio] ${m.subject}`.replace(/[\r\n]/g, ' '),
    text: `From: ${m.name} <${m.email}>\n\n${m.message}`,
    html: `<p><b>${esc(m.name)}</b> &lt;${esc(m.email)}&gt;</p><p style="white-space:pre-wrap">${esc(m.message)}</p>`,
  })
}
