export default function SectionHead({ id, title, kicker }: { id: string; title: string; kicker?: string }) {
  return (
    <header className="section-head">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={`${id}-title`} className="display">{title}</h2>
    </header>
  )
}
