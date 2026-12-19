import { Github, Linkedin, Mail } from 'lucide-react'
import { social } from '../data/portfolio'

export default function SocialLinks({ className = '' }: { className?: string }) {
  const items = [
    social.email && { href: `mailto:${social.email}`, label: 'Email', text: social.email, icon: <Mail size={16} aria-hidden /> },
    social.github && { href: social.github, label: 'GitHub', text: 'GitHub', icon: <Github size={16} aria-hidden /> },
    social.linkedin && { href: social.linkedin, label: 'LinkedIn', text: 'LinkedIn', icon: <Linkedin size={16} aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; text: string; icon: React.ReactNode }[]
  if (!items.length) return import.meta.env.DEV ? <p className={`note ${className}`}>Dev hint: set email/GitHub/LinkedIn in src/data/portfolio.ts</p> : null
  return (
    <ul className={`social ${className}`}>
      {items.map((i) => (
        <li key={i.label}><a href={i.href} target={i.label === 'Email' ? undefined : '_blank'} rel="noopener noreferrer" aria-label={i.label} data-cursor>{i.icon}<span>{i.text}</span></a></li>
      ))}
    </ul>
  )
}
