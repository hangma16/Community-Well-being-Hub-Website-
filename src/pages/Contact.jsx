import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import { contact } from '../data.js';
import { validEmail, focusFirstError } from '../utils.js';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: '', email: '', topic: 'General question', msg: '' });
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const x = {};
    if (!f.name.trim()) x.name = 'Enter your name.';
    if (!validEmail(f.email)) x.email = 'Enter an email address like name@example.com.';
    if (f.msg.trim().length < 5) x.msg = 'Write a short message so we know how to help.';
    setErr(x);
    if (Object.keys(x).length) setTimeout(() => focusFirstError(form));
    else setSent(true);
  };
  return (
    <>
      <PageHead title="Contact and support" lead="We usually reply within one working day. For urgent help, use the numbers on this page." />
      <section className="section wrap split split--form">
        {sent ? (
          <div className="card success" role="status"><h2>Message sent</h2><p>Thank you, {f.name.split(' ')[0]}. We will reply to {f.email} soon.</p></div>
        ) : (
          <form className="card form" noValidate onSubmit={submit}>
            <label className="field"><span>Your name</span><input value={f.name} onChange={set('name')} autoComplete="name" aria-invalid={!!err.name} aria-describedby={err.name ? 'e-name' : undefined} />{err.name && <em id="e-name" className="error">{err.name}</em>}</label>
            <label className="field"><span>Email address</span><input type="email" value={f.email} onChange={set('email')} autoComplete="email" aria-invalid={!!err.email} aria-describedby={err.email ? 'e-email' : undefined} />{err.email && <em id="e-email" className="error">{err.email}</em>}</label>
            <label className="field"><span>What is it about?</span><select value={f.topic} onChange={set('topic')}>{['General question', 'Using a service', 'Volunteering', 'Feedback', 'Website help'].map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="field"><span>Message</span><textarea rows="5" value={f.msg} onChange={set('msg')} aria-invalid={!!err.msg} aria-describedby={err.msg ? 'e-msg' : undefined} />{err.msg && <em id="e-msg" className="error">{err.msg}</em>}</label>
            <div><button className="btn btn--primary" type="submit">Send message</button></div>
          </form>
        )}
        <aside className="card help">
          <h2 className="h3">Other ways to reach us</h2>
          <dl className="facts">
            <dt>Phone</dt><dd><a href={`tel:${contact.tel}`}>{contact.phone}</a></dd>
            <dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            <dt>Visit</dt><dd>{contact.address.join(', ')}<br />{contact.hours}. Step-free entrance.</dd>
          </dl>
          <p className="alert"><b>In an emergency</b> call 999. For urgent mental health support call 111.</p>
        </aside>
      </section>
    </>
  );
}
