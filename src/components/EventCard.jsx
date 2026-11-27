import { Link } from 'react-router-dom';
import { day, monthShort } from '../utils.js';

export default function EventCard({ e }) {
  return (
    <li className="ev">
      <div className="ev__date" aria-hidden="true"><b>{day(e.date)}</b><span>{monthShort(e.date)}</span></div>
      <div className="ev__body">
        <p className="eyebrow">{e.cat}</p>
        <h3>{e.title}</h3>
        <p className="meta">{e.time} · {e.place} · {e.spots} places</p>
      </div>
      <Link to={`/book?event=${e.id}`} className="btn btn--primary btn--sm">Book<span className="sr"> {e.title}</span></Link>
    </li>
  );
}
