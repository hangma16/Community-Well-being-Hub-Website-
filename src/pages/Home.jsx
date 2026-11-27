import { Link } from 'react-router-dom';
import heroImage from '../components/hero.jpg';
import EventCard from '../components/EventCard.jsx';
import { services, events, stories } from '../data.js';

const quick = [
  ['/services', 'Find support', 'Browse services by need'],
  ['/events', 'Join an event', 'Workshops, groups and classes'],
  ['/book', 'Book a place', 'Takes about two minutes'],
  ['/contact', 'Talk to us', 'Call, email or drop in'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero__grid">
          <div>
            <p className="eyebrow">Free for all residents</p>
            <h1>A welcoming place to feel better, together</h1>
            <p className="lead">Find local health and wellbeing services, join friendly events and meet people who care. Everyone is welcome, whatever your age or background.</p>
            <div className="row">
              <Link to="/services" className="btn btn--primary btn--lg">Find a service</Link>
              <Link to="/events" className="btn btn--ghost btn--lg">See what is on</Link>
            </div>
          </div>
          <img className="hero__img" src={heroImage} width="600" height="600" alt="Community members gathering together for a wellbeing event" />
        </div>
        <dl className="wrap stats" aria-label="Key facts">
          <div><dt>Visits last year</dt><dd>25,000+</dd></div>
          <div><dt>Weekly sessions</dt><dd>40</dd></div>
          <div><dt>Volunteers</dt><dd>90</dd></div>
        </dl>
      </section>

      <section className="section wrap" aria-label="Quick actions">
        <ul className="grid grid--4 plain">
          {quick.map(([to, t, d]) => (
            <li key={to}><Link to={to} className="card card--link"><h2 className="h4">{t}</h2><p>{d}</p><span className="more" aria-hidden="true">Go</span></Link></li>
          ))}
        </ul>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="section__head"><h2>How we can help</h2><Link to="/services" className="link">All services</Link></div>
          <div className="grid grid--3">
            {services.slice(0, 3).map((s) => (
              <article key={s.id} className="card">
                <p className="eyebrow">{s.cat}</p>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/services" className="link">Learn more<span className="sr"> about {s.title}</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section__head"><h2>Coming up</h2><Link to="/events" className="link">Full calendar</Link></div>
        <ul className="evlist plain">{events.slice(0, 4).map((e) => <EventCard key={e.id} e={e} />)}</ul>
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <div className="section__head"><h2>Stories from our community</h2><Link to="/news" className="link">More stories</Link></div>
          <div className="grid grid--2">
            {stories.slice(0, 2).map((n) => (
              <article key={n.id} className="card">
                <p className="eyebrow">{n.type} · {n.date}</p>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap">
          <h2>Not sure where to start?</h2>
          <p>Pop in for a cup of tea and a chat. No appointment needed.</p>
          <Link to="/contact" className="btn btn--light btn--lg">Contact us</Link>
        </div>
      </section>
    </>
  );
}
