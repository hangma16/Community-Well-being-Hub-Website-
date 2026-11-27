import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import { stories } from '../data.js';

export default function News() {
  const [f, setF] = useState('All');
  const list = stories.filter((s) => f === 'All' || s.type === f);
  return (
    <>
      <PageHead title="News and success stories" lead="What is happening at the hub, and the people making it happen." />
      <section className="section wrap">
        <div className="chips" role="group" aria-label="Filter stories">
          {['All', 'News', 'Success story'].map((t) => <button key={t} className="chip" aria-pressed={f === t} onClick={() => setF(t)}>{t === 'Success story' ? 'Success stories' : t}</button>)}
        </div>
        <div className="grid grid--2">
          {list.map((n) => (
            <article key={n.id} className="card">
              <p className="eyebrow">{n.type} · {n.date}</p>
              <h2 className="h3">{n.title}</h2>
              <p>{n.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
