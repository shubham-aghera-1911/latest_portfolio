import { useRef, useState } from 'react'
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react'
import SectionHead from './SectionHead'
import SocialLinks from './SocialLinks'
import Reveal from './Reveal'
import { useMagnetic } from '../hooks/useMagnetic'

const API = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')
type Fields = 'name' | 'email' | 'subject' | 'message'
type Status = 'idle' | 'loading' | 'success' | 'error'

function validate(v: Record<Fields, string>) {
  const e: Partial<Record<Fields, string>> = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export default function Contact() {
  const started = useRef(Date.now())
  const btn = useMagnetic<HTMLButtonElement>(0.2)
  const [vals, setVals] = useState<Record<Fields, string>>({ name: '', email: '', subject: '', message: '' })
  const [errs, setErrs] = useState<Partial<Record<Fields, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const [serverMsg, setServerMsg] = useState('')
  const [honey, setHoney] = useState('')

  const set = (k: Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setVals((v) => ({ ...v, [k]: e.target.value }))
    if (errs[k]) setErrs((x) => ({ ...x, [k]: undefined }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(vals)
    setErrs(found)
    if (Object.keys(found).length) return
    setStatus('loading'); setServerMsg('')
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...vals, website: honey, startedAt: started.current }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && data.ok) { setStatus('success'); setVals({ name: '', email: '', subject: '', message: '' }); return }
      if (data.fields) setErrs(data.fields)
      setServerMsg(data.error ?? 'Something went wrong. Please try again.')
      setStatus('error')
    } catch {
      setServerMsg('Could not reach the server. Check your connection and try again.')
      setStatus('error')
    }
  }

  const field = (k: Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className={`field ${errs[k] ? 'has-error' : ''}`}>
      <label htmlFor={`c-${k}`}>{label}</label>
      {k === 'message'
        ? <textarea id="c-message" rows={5} maxLength={4000} value={vals.message} onChange={set('message')} aria-invalid={!!errs.message} aria-describedby={errs.message ? 'e-message' : undefined} />
        : <input id={`c-${k}`} value={vals[k]} onChange={set(k)} maxLength={120} aria-invalid={!!errs[k]} aria-describedby={errs[k] ? `e-${k}` : undefined} {...props} />}
      {errs[k] && <p className="err" id={`e-${k}`}>{errs[k]}</p>}
    </div>
  )

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <div>
          <SectionHead id="contact" title="Let's build something." />
          <Reveal>
            <p className="lead">Have an idea, an opportunity, or an interesting problem to solve? Let&rsquo;s connect.</p>
            <SocialLinks className="contact-social" />
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit} noValidate>
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
            {field('subject', 'Subject')}
            {field('message', 'Message')}
            <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} /></label></div>
            <button ref={btn} className="btn btn-primary" type="submit" disabled={status === 'loading'} data-cursor>
              {status === 'loading' ? <><Loader2 size={16} className="spin" aria-hidden /> Sending…</> : <><Send size={16} aria-hidden /> Send message</>}
            </button>
            <div role="status" aria-live="polite" className="form-status">
              {status === 'success' && <p className="ok"><CheckCircle2 size={16} aria-hidden /> Message sent. Thank you — I&rsquo;ll get back to you soon.</p>}
              {status === 'error' && <p className="bad"><TriangleAlert size={16} aria-hidden /> {serverMsg}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
