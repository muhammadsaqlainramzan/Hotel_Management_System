import { ArrowUpRight, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function RoomCard({ room, index = 0 }) {
  return (
    <article className={`room-card room-card--${index % 2}`}>
      <Link
        aria-label={`Learn about the ${room.name} accommodation concept`}
        className="room-image-wrap"
        to="/rooms"
      >
        <img alt={room.alt} className="room-image" loading="lazy" src={room.image} />
        <span className="room-image-tag">Collection preview</span>
      </Link>
      <div className="room-card-copy">
        <div className="room-card-topline">
          <span className="eyebrow">{room.category}</span>
          <span className="room-guests"><UsersRound size={14} /> Room details soon</span>
        </div>
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <Link className="text-link" to="/rooms">
          Discover the collection <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>
    </article>
  )
}
