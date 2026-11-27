import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import { services } from '../data.js';

const cats = ['All', ...new Set(services.map((s) => s.cat))];

export default function Services() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState({});
  const list = services.filter((s) => (cat === 'All' || s.cat === cat) && (s.title + s.cat + s.desc + s.details.join(' ')).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Service directory" lead="Choose a service to see what it offers and how to get started. All services are free." />
      <section className="section wrap">
        <div className="toolbar">
          <label className="field toolbar__search" htmlFor="svc-search"><span>Search services</span>
            <input id="svc-search" type="search" placeholder="For example: anxiety, walking, parenting" value={q} onChange={(e) => setQ(e.target.value)} /></label>
          <div className="chips" role="group" aria-label="Filter by category">
            {cats.map((c) => <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
          </div>
        </div>
        <p className="muted" role="status">{list.length} {list.length === 1 ? 'service' : 'services'} shown</p>
        <div className="grid grid--3 grid--top">
          {list.map((s) => {
            const isOpen = !!open[s.id];
            return (
              <article key={s.id} className="card">
                <p className="eyebrow">{s.cat}</p>
                <h2 className="h3">{s.title}</h2>
                <p>{s.desc}</p>
                <button className="disclose" aria-expanded={isOpen} aria-controls={`p-${s.id}`} onClick={() => setOpen({ ...open, [s.id]: !isOpen })}>
                  What to expect<span className="chev" aria-hidden="true" />
                </button>
                <div id={`p-${s.id}`} hidden={!isOpen}>
                  <ul className="ticks">{s.details.map((d) => <li key={d}>{d}</li>)}</ul>
                  <Link to="/contact" className="btn btn--ghost btn--sm">Ask about this service</Link>
                </div>
              </article>
            );
          })}
        </div>
        {list.length === 0 && <p className="empty">No services match your search. Try a shorter word, or <Link to="/contact">ask our team</Link>.</p>}
      </section>
    </>
  );
}
