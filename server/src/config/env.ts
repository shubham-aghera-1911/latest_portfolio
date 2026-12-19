import 'dotenv/config'

const bool = (v: string | undefined, d = false) => (v === undefined ? d : v === 'true')

export const env = {
  port: Number(process.env.PORT ?? 5050),
  isProd: process.env.NODE_ENV === 'production',
  origins: (process.env.CLIENT_ORIGIN ?? 'http://localhost:5173')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  smtp: {
    host: process.env.SMTP_HOST ?? '',
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: bool(process.env.SMTP_SECURE),
    user: process.env.SMTP_USER ?? '',
    pass: process.env.SMTP_PASS ?? '',
  },
  contactTo: process.env.CONTACT_TO ?? '',
  contactFrom: process.env.CONTACT_FROM ?? process.env.SMTP_USER ?? '',
  dryRun: bool(process.env.MAIL_DRY_RUN),
}
