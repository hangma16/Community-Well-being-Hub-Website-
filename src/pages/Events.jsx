import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import EventCard from '../components/EventCard.jsx';
import { events } from '../data.js';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

export default function Events() {
  const [view, setView] = useState({ y: 2026, m: 11 });
  const [sel, setSel] = useState(null);
  const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
  const count = new Date(view.y, view.m + 1, 0).getDate();
  const title = new Date(view.y, view.m, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  const go = (n) => { const d = new Date(view.y, view.m + n, 1); setView({ y: d.getFullYear(), m: d.getMonth() }); setSel(null); };
  const monthPrefix = iso(view.y, view.m, 1).slice(0, 7);
  const shown = events.filter((e) => (sel ? e.date === sel : e.date.startsWith(monthPrefix)));
  return (
    <>
      <PageHead title="Events and activities" lead="Pick a date on the calendar or scroll the list. Every event is free to attend." />
      <section className="section wrap split">
        <div className="cal card" role="group" aria-label="Event calendar">
          <div className="cal__head">
            <button onClick={() => go(-1)} aria-label="Previous month">‹</button>
            <h2>{title}</h2>
            <button onClick={() => go(1)} aria-label="Next month">›</button>
          </div>
          <div className="cal__grid">
            {days.map((d) => <span key={d} className="cal__dow">{d}</span>)}
            {Array.from({ length: first }).map((_, i) => <span key={'b' + i} />)}
            {Array.from({ length: count }, (_, i) => i + 1).map((d) => {
              const k = iso(view.y, view.m, d);
              const n = events.filter((e) => e.date === k).length;
              return (
                <button key={d} className={'cal__day' + (n ? ' has' : '') + (sel === k ? ' sel' : '')} aria-pressed={sel === k}
                  aria-label={`${d} ${title}${n ? `, ${n} ${n === 1 ? 'event' : 'events'}` : ''}`} onClick={() => setSel(sel === k ? null : k)}>{d}</button>
              );
            })}
          </div>
          <p className="muted legend"><span className="swatch" aria-hidden="true" /> Days with events</p>
          {sel && <button className="btn btn--ghost btn--sm" onClick={() => setSel(null)}>Show whole month</button>}
        </div>
        <div>
          <h2 className="h3" role="status">{sel ? 'Events on ' + new Date(sel + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : 'All events in ' + title}</h2>
          {shown.length === 0 && <p className="empty">Nothing planned for this {sel ? 'day' : 'month'} yet. Try another date.</p>}
          <ul className="evlist plain">{shown.map((e) => <EventCard key={e.id} e={e} />)}</ul>
        </div>
      </section>
    </>
  );
}
