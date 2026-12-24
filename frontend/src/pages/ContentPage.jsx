import {
  ArrowUpRight,
  Armchair,
  Coffee,
  Flower2,
  Heart,
  Leaf,
  Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const experiences = [
  { icon: Coffee, title: 'The unhurried morning', note: 'Breakfast and dining details to be confirmed' },
  { icon: Flower2, title: 'Space to restore', note: 'Wellness facilities to be confirmed' },
  { icon: Armchair, title: 'A place to unwind', note: 'Guest spaces to be confirmed' },
  { icon: Leaf, title: 'A thoughtful stay', note: 'Sustainability details to be confirmed' },
]

const galleryImages = [
  { image: '/images/editorial-interior.jpg', alt: 'Quietly layered hotel interior', label: 'The quiet details' },
  { image: '/images/editorial-bedroom.jpg', alt: 'Softly lit guest room', label: 'A place to rest' },
  { image: '/images/editorial-dining.jpg', alt: 'Warm, inviting dining setting', label: 'Around the table' },
  { image: '/images/editorial-suite.jpg', alt: 'A considered hotel suite', label: 'Room to exhale' },
  { image: '/images/editorial-hotel.jpg', alt: 'Hotel exterior in the evening', label: 'An evening arrival' },
]

const pageDetails = {
  about: {
    eyebrow: 'An idea made for welcoming',
    title: <>Hospitality, with<br />heart.</>,
    description: 'A little more thoughtful. A little less ordinary. Get to know the spirit behind Velvet & Stone.',
    image: '/images/editorial-suite.jpg',
    alt: 'A welcoming hotel suite, styled with warm textures',
  },
  facilities: {
    eyebrow: 'The pleasure is in the details',
    title: <>Space for the<br />good things.</>,
    description: 'An early look at the experiences we are shaping around a more considered stay.',
    image: '/images/editorial-dining.jpg',
    alt: 'Warm hospitality in an intimate, softly lit space',
  },
  gallery: {
    eyebrow: 'A feeling, in frames',
    title: <>Take a closer<br />look.</>,
    description: 'A moodboard for the textures, moments, and little pauses that make a stay feel like yours.',
    image: '/images/editorial-interior.jpg',
    alt: 'Soft tones and natural materials in a restful hotel interior',
  },
}

function AboutContent() {
  return (
    <>
      <section className="story-grid page-section">
        <div className="story-image-wrap">
          <img alt="Illustrative interior moodboard image" className="story-image" loading="lazy" src="/images/editorial-interior.jpg" />
          <span className="image-caption">Illustrative interior reference</span>
        </div>
        <div className="story-copy">
          <span className="eyebrow">A note on how we welcome</span>
          <h2 className="display-title">The smallest gestures say the most.</h2>
          <p>
            We imagine a hotel where thoughtful design and heartfelt
            hospitality come together — never too much, never too little, just
            the feeling that you are exactly where you need to be.
          </p>
          <p>
            Velvet &amp; Stone is being brought to life around one simple
            thought: a genuinely lovely stay can change the pace of everything.
          </p>
          <span className="signature">Where elegance meets comfort.</span>
        </div>
      </section>
      <section className="values-section">
        <SectionHeading
          eyebrow="A feeling, not a formula"
          title="The way it should feel."
          description="Good hospitality is less about grand gestures, and more about getting the feeling right."
        />
        <div className="value-grid">
          <article><span>01</span><Heart size={20} /><h3>Genuinely warm</h3><p>Welcomed as you are. Looked after in the ways that count.</p></article>
          <article><span>02</span><Sparkles size={20} /><h3>Quietly considered</h3><p>Less noise. More thoughtful detail, ease, and space to breathe.</p></article>
          <article><span>03</span><Leaf size={20} /><h3>Room to be you</h3><p>A slower rhythm, a soft landing, and space for your own kind of stay.</p></article>
        </div>
      </section>
    </>
  )
}

function FacilitiesContent() {
  return (
    <section className="experiences-section page-section">
      <div className="preview-notice">
        <span className="preview-dot" />
        <p>Concept preview — the hotel has not yet confirmed which amenities or services are available.</p>
      </div>
      <SectionHeading
        eyebrow="Thoughtful things, to look forward to"
        title="The little moments matter."
        description="These are directions for the guest experience, not a list of hotel services. Confirmed facilities will be published when provided."
      />
      <div className="experience-grid">
        {experiences.map(({ icon: Icon, title, note }, index) => (
          <article className="experience-card" key={title}>
            <span className="experience-number">0{index + 1}</span>
            <Icon aria-hidden="true" size={23} strokeWidth={1.4} />
            <h3>{title}</h3>
            <p>{note}</p>
          </article>
        ))}
      </div>
      <div className="experiences-cta">
        <p>Have a question about a future stay?</p>
        <Link className="text-link" to="/contact">Talk to us <ArrowUpRight size={15} /></Link>
      </div>
    </section>
  )
}

function GalleryContent() {
  return (
    <section className="gallery-section page-section">
      <div className="preview-notice">
        <span className="preview-dot" />
        <p>Image moodboard — these locally stored editorial images are illustrative, not verified photographs of the hotel's spaces.</p>
      </div>
      <div className="gallery-grid">
        {galleryImages.map(({ image, alt, label }, index) => (
          <figure className={`gallery-tile gallery-tile--${index + 1}`} key={label}>
            <img alt={alt} loading="lazy" src={image} />
            <figcaption><span>0{index + 1}</span>{label}</figcaption>
          </figure>
        ))}
      </div>
      <p className="gallery-caption"><span className="eyebrow">A first impression</span> Real photographs of the hotel will replace this illustrative collection.</p>
    </section>
  )
}

function ContentPage({ page }) {
  const details = pageDetails[page]

  return (
    <>
      <PageHero {...details} title={details.title} />
      {page === 'about' && <AboutContent />}
      {page === 'facilities' && <FacilitiesContent />}
      {page === 'gallery' && <GalleryContent />}
    </>
  )
}

export default ContentPage
