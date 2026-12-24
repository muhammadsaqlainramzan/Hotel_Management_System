import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import BookingSearch from '../components/BookingSearch.jsx'
import RoomCard from '../components/RoomCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const previewRooms = [
  {
    category: 'A quieter kind of luxury',
    name: 'The Velvet Suite',
    description:
      'An invitation to settle in. Room details and confirmed facilities will be added by the hotel.',
    image: '/images/editorial-suite.jpg',
    alt: 'Thoughtfully layered hotel suite in warm natural tones',
  },
  {
    category: 'A sense of place',
    name: 'The Stone Residence',
    description:
      'Space to pause and make yourself at home. Accommodation details are being prepared.',
    image: '/images/editorial-bedroom.jpg',
    alt: 'Softly lit bedroom with a calm, neutral palette',
  },
  {
    category: 'Made for lingering',
    name: 'The Garden Room',
    description:
      'A more personal take on the overnight. Room details and live availability are not connected yet.',
    image: '/images/editorial-interior.jpg',
    alt: 'A peaceful, considered hotel interior with natural textures',
  },
]

function HomePage() {
  return (
    <>
      <section className="home-hero">
        <img
          alt="Velvet & Stone Hotel, presented against the evening sky"
          className="home-hero-image"
          fetchPriority="high"
          src="/images/hotel-exterior.png"
        />
        <div className="home-hero-shade" />
        <div className="home-hero-copy">
          <span className="eyebrow eyebrow--light">A more considered stay</span>
          <h1 className="hero-title">
            Where elegance
            <br />
            meets <i>comfort.</i>
          </h1>
          <p>Come as you are. Find room to unwind. Leave feeling a little more like yourself.</p>
          <Link className="button button--gold" to="/book">
            Plan your stay <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <a aria-label="Scroll to explore the hotel" className="hero-scroll" href="#welcome">
          <span>Scroll to discover</span>
          <ArrowDown aria-hidden="true" size={15} />
        </a>
        <span aria-hidden="true" className="hero-side-note">VELVET &amp; STONE · EST. WITH INTENTION</span>
      </section>

      <section aria-label="Search your stay" className="search-section">
        <div className="search-intro">
          <span className="eyebrow">Make yourself at home</span>
          <h2>Find your dates.</h2>
        </div>
        <BookingSearch />
        <p className="search-note">Planning preview only — live rates and room availability are not connected.</p>
      </section>

      <section className="welcome-section page-section" id="welcome">
        <div className="welcome-photo-wrap">
          <img
            alt="Illustrative hotel architecture moodboard reference"
            className="welcome-photo"
            loading="lazy"
            src="/images/editorial-hotel.jpg"
          />
          <span className="image-caption">Illustrative interior reference</span>
          <span aria-hidden="true" className="welcome-photo-marker">V&amp;S / 01</span>
        </div>
        <div className="welcome-copy">
          <span className="eyebrow">Welcome to Velvet &amp; Stone</span>
          <h2 className="display-title">The art of a well-spent stay.</h2>
          <p>
            Not just somewhere to sleep. A thoughtfully imagined place to
            arrive, exhale, and feel taken care of.
          </p>
          <p className="muted-copy">
            We believe the best hospitality is quietly remembered: a warm
            welcome, a lovely room, and the freedom to settle into your own
            rhythm.
          </p>
          <Link className="text-link" to="/about">
            Get to know us <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="room-section page-section">
        <SectionHeading
          description="An early glimpse of the accommodation collection. Confirmed room details, prices, and availability will follow."
          eyebrow="Space to settle into"
          title="Stay a little longer."
        />
        <div className="room-grid">
          {previewRooms.map((room, index) => <RoomCard index={index} key={room.name} room={room} />)}
        </div>
        <div className="room-section-footer">
          <span className="availability-note"><Sparkles size={14} /> Collection preview — inventory is not yet bookable.</span>
          <Link className="button button--outline-dark" to="/rooms">
            Explore the collection <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </div>
      </section>

      <section className="experience-band">
        <img
          alt="Illustrative hospitality moodboard image"
          className="experience-image"
          loading="lazy"
          src="/images/editorial-dining.jpg"
        />
        <div className="experience-overlay" />
        <div className="experience-copy">
          <span className="eyebrow eyebrow--light">Time, well spent</span>
          <h2 className="display-title">A little less rush.<br />A little more <i>room.</i></h2>
          <p>Small moments make a stay. Discover what we’re dreaming up for yours.</p>
          <span className="experience-image-note">Illustrative imagery — hotel photography coming soon.</span>
          <Link className="text-link text-link--light" to="/facilities">
            Explore the experience <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </section>

      <section className="closing-section page-section">
        <span aria-hidden="true" className="closing-ornament">V<span>&amp;</span>S</span>
        <span className="eyebrow">Your next chapter can wait here</span>
        <h2 className="display-title">Whenever you’re ready.</h2>
        <p>Start imagining a stay. We’ll share the practical details as they’re confirmed.</p>
        <Link className="button button--dark" to="/book">Make an enquiry <ArrowUpRight aria-hidden="true" size={16} /></Link>
        <span className="location-preview"><MapPin aria-hidden="true" size={14} /> Hotel location details coming soon</span>
      </section>
    </>
  )
}

export default HomePage
