import { ArrowUpRight, CalendarDays, CircleHelp, UsersRound } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import BookingSearch from '../components/BookingSearch.jsx'
import InquiryForm from '../components/InquiryForm.jsx'
import PageHero from '../components/PageHero.jsx'

function ReservationPage() {
  const [searchParams] = useSearchParams()

  return (
    <>
      <PageHero
        description="Start imagining the dates. We’ll be upfront about what is ready to book and what still needs a personal conversation."
        eyebrow="Your time away begins here"
        image="/images/editorial-suite.jpg"
        imageAlt="An imagined, welcoming suite for a restful stay"
        title={<>Make room<br />for a stay.</>}
      />
      <section className="reservation-section page-section">
        <div className="reservation-main">
          <span className="eyebrow">Step 01 · Your dates</span>
          <h2 className="display-title">When would you like to stay?</h2>
          <p>Choose your dates and number of guests to start a planning enquiry.</p>
          <BookingSearch />
          <div className="availability-alert availability-alert--spaced">
            <CircleHelp aria-hidden="true" size={18} />
            <span>
              This is a planning preview, not a live reservation system. We
              cannot check availability, quote rates, or hold a room yet.
            </span>
          </div>
          <div className="reservation-summary">
            <CalendarDays aria-hidden="true" size={19} />
            <div>
              <span>Your selected dates</span>
              <p>{searchParams.get('checkIn') || 'Choose a check-in date'} <span>→</span> {searchParams.get('checkOut') || 'Choose a check-out date'}</p>
            </div>
            <UsersRound aria-hidden="true" size={19} />
            <span>{searchParams.get('guests') ? `${searchParams.get('guests')} guests` : 'Guests'}</span>
          </div>
        </div>
        <aside className="reservation-aside">
          <span className="eyebrow">Step 02 · A personal note</span>
          <h2>Start a conversation.</h2>
          <p>Share your details below. For now, this form validates your information in the browser only — it does not send an enquiry to the hotel.</p>
          <InquiryForm compact />
          <div className="reservation-next">
            <ArrowUpRight aria-hidden="true" size={16} />
            <span>Nothing is confirmed until the hotel completes its confirmation process.</span>
          </div>
        </aside>
      </section>
    </>
  )
}

export default ReservationPage
