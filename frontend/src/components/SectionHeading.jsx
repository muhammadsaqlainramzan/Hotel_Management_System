export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'dark',
}) {
  return (
    <div
      className={`section-heading section-heading--${align} section-heading--${tone}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
