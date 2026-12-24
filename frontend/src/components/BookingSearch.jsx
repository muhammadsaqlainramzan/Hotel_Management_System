import { CalendarDays, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

function localDate(date) {
  const offset = date.getTimezoneOffset()
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

const today = localDate(new Date())
const tomorrow = localDate(new Date(Date.now() + 86_400_000))

export default function BookingSearch({ compact = false }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || today)
  const [checkOut, setCheckOut] = useState(searchParams.get('checkOut') || tomorrow)
  const initialGuests = searchParams.get('guests')
  const [guests, setGuests] = useState(
    initialGuests && /^[1-6]$/.test(initialGuests) ? initialGuests : '2',
  )

  function updateCheckIn(value) {
    setCheckIn(value)
    if (value >= checkOut) {
      const next = new Date(`${value}T12:00:00`)
      next.setDate(next.getDate() + 1)
      setCheckOut(localDate(next))
    }
  }

  function updateCheckOut(value) {
    if (value <= checkIn) {
      const next = new Date(`${checkIn}T12:00:00`)
      next.setDate(next.getDate() + 1)
      setCheckOut(localDate(next))
      return
    }
    setCheckOut(value)
  }

  const search = new URLSearchParams({ checkIn, checkOut, guests }).toString()

  return (
    <form
      className={`booking-search${compact ? ' booking-search--compact' : ''}`}
      onSubmit={(event) => {
        event.preventDefault()
        navigate(`/rooms?${search}`)
      }}
    >
      <label className="search-field">
        <span className="search-icon"><CalendarDays size={16} /></span>
        <span className="search-copy">
          <span className="search-label">Check in</span>
          <input
            aria-label="Check-in date"
            min={today}
            onChange={(event) => updateCheckIn(event.target.value)}
            required
            type="date"
            value={checkIn}
          />
        </span>
      </label>
      <span aria-hidden="true" className="search-divider" />
      <label className="search-field">
        <span className="search-icon"><CalendarDays size={16} /></span>
        <span className="search-copy">
          <span className="search-label">Check out</span>
          <input
            aria-label="Check-out date"
            min={checkIn}
            onChange={(event) => updateCheckOut(event.target.value)}
            required
            type="date"
            value={checkOut}
          />
        </span>
      </label>
      <span aria-hidden="true" className="search-divider" />
      <label className="search-field search-field--guests">
        <span className="search-icon"><UsersRound size={17} /></span>
        <span className="search-copy">
          <span className="search-label">Guests</span>
          <select
            aria-label="Number of guests"
            onChange={(event) => setGuests(event.target.value)}
            value={guests}
          >
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
            <option value="6">6 guests</option>
          </select>
        </span>
      </label>
      <button aria-label="Explore room options; live availability not yet connected" className="button button--dark search-button" type="submit">
        Explore stays <span aria-hidden="true">↗</span>
      </button>
    </form>
  )
}
