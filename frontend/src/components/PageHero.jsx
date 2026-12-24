export default function PageHero({ eyebrow, title, description, image, imageAlt }) {
  return (
    <section className="page-hero">
      {image && (
        <img alt={imageAlt || ''} className="page-hero-image" src={image} />
      )}
      <div className="page-hero-shade" />
      <div className="page-hero-copy">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1 className="display-title">{title}</h1>
        {description && <p>{description}</p>}
      </div>
    </section>
  )
}
