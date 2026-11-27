import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageHead from '../components/PageHead.jsx';
import { events } from '../data.js';
import { dateLong, validEmail, focusFirstError } from '../utils.js';

const steps = ['Choose event', 'Your details', 'Check and confirm'];

export default function Booking() {
  const [params] = useSearchParams();
  const pre = events.some((e) => e.id === params.get('event')) ? params.get('event') : '';
  const [step, setStep] = useState(pre ? 1 : 0);
  const [f, setF] = useState({ event: pre, name: '', email: '', phone: '', guests: '1', needs: '' });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const formRef = useRef(null);
  const mounted = useRef(false);
  const ev = events.find((e) => e.id === f.event);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  // Move focus to the step heading when the step changes (keyboard and screen reader users)
  useEffect(() => {
    if (mounted.current) formRef.current?.querySelector('legend')?.focus();
    mounted.current = true;
  }, [step]);

  const validate = () => {
    const x = {};
    if (step === 0 && !f.event) x.event = 'Choose an event to continue.';
    if (step === 1) {
      if (!f.name.trim()) x.name = 'Enter your full name.';
      if (!validEmail(f.email)) x.email = 'Enter an email address like name@example.com.';
    }
    setErr(x);
    if (Object.keys(x).length) setTimeout(() => focusFirstError(formRef.current));
    return !Object.keys(x).length;
  };

  if (done) {
    const ref = 'HUB-' + (f.event + f.name.length + f.email.length).toUpperCase().replace(/\W/g, '');
    return (
      <section className="section wrap narrow">
        <div className="card success" role="status">
          <p className="eyebrow">Booking confirmed · {ref}</p>
          <h1 className="h2">You are booked in, {f.name.split(' ')[0]}</h1>
          <p>We have reserved {f.guests} {f.guests === '1' ? 'place' : 'places'} for <b>{ev.title}</b> on {dateLong(ev.date)}, {ev.time}. A confirmation will be sent to {f.email}.</p>
          <div className="row row--center"><Link to="/events" className="btn btn--primary">Back to events</Link><Link to="/" className="btn btn--ghost">Go to homepage</Link></div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHead title="Book a place" lead="Three short steps. You can go back at any time." />
      <section className="section wrap narrow">
        <ol className="steps" aria-label="Progress">
          {steps.map((s, i) => <li key={s} className={i === step ? 'cur' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}><span aria-hidden="true">{i + 1}</span>{s}<span className="sr">{i < step ? ' (completed)' : ''}</span></li>)}
        </ol>
        <form ref={formRef} className="card form" noValidate onSubmit={(e) => { e.preventDefault(); if (!validate()) return; step === 2 ? setDone(true) : setStep(step + 1); }}>
          {step === 0 && (
            <fieldset><legend tabIndex={-1}>Which event would you like to join?</legend>
              {events.map((e) => (
                <label key={e.id} className={'radio' + (f.event === e.id ? ' on' : '')}><input type="radio" name="event" value={e.id} checked={f.event === e.id} onChange={set('event')} aria-invalid={!!err.event} />
                  <span><b>{e.title}</b><small>{dateLong(e.date)}, {e.time}</small></span></label>
              ))}
              {err.event && <p className="error">{err.event}</p>}
            </fieldset>
          )}
          {step === 1 && (
            <fieldset><legend tabIndex={-1}>Tell us about you</legend>
              <p className="muted">Booking: <b>{ev.title}</b>, {dateLong(ev.date)} <button type="button" className="textbtn" onClick={() => setStep(0)}>Change</button></p>
              <label className="field"><span>Full name</span><input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} />{err.name && <em id="e-name" className="error">{err.name}</em>}</label>
              <label className="field"><span>Email address</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={err.email ? 'e-email' : undefined} />{err.email && <em id="e-email" className="error">{err.email}</em>}</label>
              <label className="field"><span>Phone (optional)</span><input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel" /></label>
              <label className="field"><span>Number of places</span><select value={f.guests} onChange={set('guests')}>{[1, 2, 3, 4].filter((n) => n <= ev.spots).map((n) => <option key={n}>{n}</option>)}</select></label>
              <label className="field"><span>Access needs or questions (optional)</span><textarea rows="3" value={f.needs} onChange={set('needs')} /></label>
            </fieldset>
          )}
          {step === 2 && (
            <fieldset><legend tabIndex={-1}>Check your booking</legend>
              <dl className="summary"><dt>Event</dt><dd>{ev.title}</dd><dt>When</dt><dd>{dateLong(ev.date)}, {ev.time}</dd><dt>Where</dt><dd>{ev.place}</dd><dt>Name</dt><dd>{f.name}</dd><dt>Email</dt><dd>{f.email}</dd><dt>Places</dt><dd>{f.guests}</dd>{f.needs && <><dt>Notes</dt><dd>{f.needs}</dd></>}</dl>
            </fieldset>
          )}
          <div className="row row--between">
            {step > 0 ? <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>Back</button> : <span />}
            <button type="submit" className="btn btn--primary">{step === 2 ? 'Confirm booking' : 'Continue'}</button>
          </div>
        </form>
      </section>
    </>
  );
}
