import { ArrowUpRight, BedDouble, CircleHelp } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import BookingSearch from '../components/BookingSearch.jsx'
import PageHero from '../components/PageHero.jsx'
import RoomCard from '../components/RoomCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const rooms = [
  {
    category: 'A quieter kind of luxury',
    name: 'The Velvet Suite',
    description: 'A restful retreat imagined for slow mornings and unhurried evenings.',
    image: '/images/editorial-suite.jpg',
    alt: 'Comfortable suite interior with warm, natural textures',
  },
  {
    category: 'A sense of place',
    name: 'The Stone Residence',
    description: 'A considered space for a longer pause and a little more room to settle in.',
    image: '/images/editorial-bedroom.jpg',
    alt: 'Soft neutral hotel bedroom with understated details',
  },
  {
    category: 'Made for lingering',
    name: 'The Garden Room',
    description: 'An intimate-feeling stay with a softer, slower point of view.',
    image: '/images/editorial-interior.jpg',
    alt: 'Relaxed interior with calm, soft lighting',
  },
]

function RoomsPage() {
  const [searchParams] = useSearchParams()
  const searchedDates = searchParams.has('checkIn')

  return (
    <>
      <PageHero
        description="A first look at a thoughtfully imagined collection. The hotel's room inventory and rates have not been added yet."
        eyebrow="A place to call yours"
        image="/images/editorial-hotel.jpg"
        imageAlt="Illustrative hotel facade moodboard image"
        title={<>Rooms &amp;<br />residences.</>}
      />
      <section className="rooms-introduction page-section">
        <div className="rooms-title-row">
          <div>
            <span className="eyebrow">An invitation to unwind</span>
            <h2 className="display-title">A room to exhale in.</h2>
          </div>
          <p>
            Every detail below is a visual direction, not confirmed room
            information. Live inventory, amenities, prices and guest capacities
            still need to be provided by the hotel.
          </p>
        </div>
        {searchedDates && (
          <div aria-live="polite" className="availability-alert">
            <CircleHelp aria-hidden="true" size={18} />
            <span>Your dates are ready to explore, but live availability hasn’t been connected yet. No rooms have been reserved.</span>
          </div>
        )}
        <div className="room-grid room-grid--page">
          {rooms.map((room, index) => <RoomCard index={index} key={room.name} room={room} />)}
        </div>
        <div className="coming-soon-note">
          <BedDouble aria-hidden="true" size={22} />
          <div>
            <h3>Looking for something specific?</h3>
            <p>Room details, rates, and booking are coming once the hotel catalogue is connected.</p>
          </div>
          <ArrowUpRight aria-hidden="true" className="coming-soon-arrow" size={20} />
        </div>
      </section>
      <section className="date-search-section page-section">
        <SectionHeading
          eyebrow="Start with the dates"
          title="When would you like to stay?"
          description="This preview will remember your dates while you explore. It does not check live hotel availability."
        />
        <BookingSearch />
      </section>
    </>
  )
}

export default RoomsPage
