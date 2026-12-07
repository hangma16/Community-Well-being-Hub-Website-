/* Community Wellbeing Hub: interactivity for the static HTML pages */

// ---- Booking confirmation email (EmailJS, https://www.emailjs.com) ----
// Fill these in from your EmailJS dashboard. Leave blank to skip sending.
const EMAILJS = {
  publicKey: '',   // Account > General > Public Key
  serviceId: '',   // Email Services > Service ID
  templateId: '',  // Email Templates > Template ID
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const validEmail = (s) => /^\S+@\S+\.\S+$/.test(s);

// Show or hide an inline error and link it to its field (WCAG 3.3.1)
function setError(field, errEl, on) {
  errEl.hidden = !on;
  if (field) {
    field.setAttribute('aria-invalid', on);
    on ? field.setAttribute('aria-describedby', errEl.id) : field.removeAttribute('aria-describedby');
  }
  return on;
}
const focusFirstError = (form) => $('[aria-invalid="true"]', form)?.focus();

// ---- Mobile menu (every page) ----
const burger = $('.burger');
const menu = $('#primary-nav');
function setMenu(open) {
  menu.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
window.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

// ---- Services: search, category filter, "What to expect" ----
if ($('#svc-list')) {
  const search = $('#svc-search');
  const cards = $$('#svc-list > article');
  let cat = 'All';
  const filter = () => {
    const q = search.value.toLowerCase();
    let shown = 0;
    cards.forEach((c) => {
      const text = $$('.eyebrow, h2, p, li', c).map((el) => el.textContent).join(' ').toLowerCase();
      const ok = (cat === 'All' || c.dataset.cat === cat) && text.includes(q);
      c.hidden = !ok;
      shown += ok;
    });
    $('#svc-count').textContent = `${shown} ${shown === 1 ? 'service' : 'services'} shown`;
    $('#svc-empty').hidden = shown > 0;
  };
  search.addEventListener('input', filter);
  $('#svc-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    cat = b.dataset.cat;
    $$('#svc-chips .chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
    filter();
  });
  $$('.disclose').forEach((b) => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    b.setAttribute('aria-expanded', open);
    document.getElementById(b.getAttribute('aria-controls')).hidden = !open;
  }));
}

// ---- News: filter chips ----
if ($('#news-chips')) {
  $('#news-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    $$('#news-chips .chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
    $$('#news-list > article').forEach((a) => { a.hidden = b.dataset.type !== 'All' && a.dataset.type !== b.dataset.type; });
  });
}

// ---- Events: calendar + list ----
if ($('#cal-grid')) {
  const items = $$('#ev-list > li');
  const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  let view = { y: 2026, m: 11 };
  let sel = null;

  const monthTitle = () => new Date(view.y, view.m, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });

  // Rebuild the day buttons when the month changes (December 2026 is already in the HTML)
  function buildGrid() {
    const title = monthTitle();
    const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
    const count = new Date(view.y, view.m + 1, 0).getDate();
    let html = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => `<span class="cal__dow">${d}</span>`).join('');
    html += '<span></span>'.repeat(first);
    for (let d = 1; d <= count; d++) {
      const k = iso(view.y, view.m, d);
      const n = items.filter((li) => li.dataset.date === k).length;
      html += `<button class="cal__day${n ? ' has' : ''}" data-date="${k}" aria-pressed="false" aria-label="${d} ${title}${n ? `, ${n} ${n === 1 ? 'event' : 'events'}` : ''}">${d}</button>`;
    }
    $('#cal-grid').innerHTML = html;
    $('#cal-title').textContent = title;
  }

  function update() {
    const prefix = iso(view.y, view.m, 1).slice(0, 7);
    let shown = 0;
    items.forEach((li) => {
      const ok = sel ? li.dataset.date === sel : li.dataset.date.startsWith(prefix);
      li.hidden = !ok;
      shown += ok;
    });
    $$('#cal-grid .cal__day').forEach((b) => {
      b.classList.toggle('sel', b.dataset.date === sel);
      b.setAttribute('aria-pressed', b.dataset.date === sel);
    });
    $('#cal-all').hidden = !sel;
    $('#ev-heading').textContent = sel
      ? 'Events on ' + new Date(sel + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
      : 'All events in ' + monthTitle();
    $('#ev-empty').textContent = `Nothing planned for this ${sel ? 'day' : 'month'} yet. Try another date.`;
    $('#ev-empty').hidden = shown > 0;
  }

  const go = (n) => {
    const d = new Date(view.y, view.m + n, 1);
    view = { y: d.getFullYear(), m: d.getMonth() };
    sel = null;
    buildGrid();
    update();
  };
  $('#cal-prev').addEventListener('click', () => go(-1));
  $('#cal-next').addEventListener('click', () => go(1));
  $('#cal-all').addEventListener('click', () => { sel = null; update(); });
  $('#cal-grid').addEventListener('click', (e) => {
    const b = e.target.closest('.cal__day');
    if (!b) return;
    sel = sel === b.dataset.date ? null : b.dataset.date;
    update();
  });
}

// ---- Contact form ----
if ($('#contact-form')) {
  const form = $('#contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, msg } = form.elements;
    const bad = [
      setError(name, $('#e-name'), !name.value.trim()),
      setError(email, $('#e-email'), !validEmail(email.value)),
      setError(msg, $('#e-msg'), msg.value.trim().length < 5),
    ].some(Boolean);
    if (bad) return setTimeout(() => focusFirstError(form));
    $('#sent-name').textContent = name.value.split(' ')[0];
    $('#sent-email').textContent = email.value;
    form.hidden = true;
    $('#contact-sent').hidden = false;
  });
}

// ---- Booking wizard ----
if ($('#book-form')) {
  const form = $('#book-form');
  const steps = $$('fieldset[data-step]', form);
  const stepLabels = $$('#book-steps li');
  const radios = $$('input[name="event"]', form);
  const next = $('#book-next');
  let step = 0;

  const chosen = () => radios.find((r) => r.checked);
  // Event details come from the chosen radio's label in the HTML
  function eventInfo() {
    const r = chosen();
    const label = r.closest('label');
    const when = $('small', label).textContent;
    const cut = when.lastIndexOf(', ');
    return { id: r.value, title: $('b', label).textContent, date: when.slice(0, cut), time: when.slice(cut + 2), place: r.dataset.place };
  }
  function fillEvent() {
    const ev = eventInfo();
    $$('.js-ev-title').forEach((el) => (el.textContent = ev.title));
    $$('.js-ev-date').forEach((el) => (el.textContent = ev.date));
    $$('.js-ev-time').forEach((el) => (el.textContent = ev.time));
    $$('.js-ev-place').forEach((el) => (el.textContent = ev.place));
  }
  const markRadios = () => radios.forEach((r) => r.closest('label').classList.toggle('on', r.checked));

  function showStep(n, moveFocus = true) {
    step = n;
    steps.forEach((fs, i) => (fs.hidden = i !== n));
    stepLabels.forEach((li, i) => {
      li.className = i === n ? 'cur' : i < n ? 'done' : '';
      i === n ? li.setAttribute('aria-current', 'step') : li.removeAttribute('aria-current');
      $('.sr', li).textContent = i < n ? ' (completed)' : '';
    });
    $('#book-back').hidden = n === 0;
    $('#book-spacer').hidden = n > 0;
    next.textContent = n === 2 ? 'Confirm booking' : 'Continue';
    if (n > 0) fillEvent();
    if (n === 2) {
      const f = form.elements;
      $('#sum-name').textContent = f.name.value;
      $('#sum-email').textContent = f.email.value;
      $('#sum-guests').textContent = f.guests.value;
      $('#sum-notes').textContent = f.needs.value;
      $('#sum-notes').hidden = $('#sum-notes-dt').hidden = !f.needs.value;
    }
    // Move focus to the step heading (keyboard and screen reader users)
    if (moveFocus) $('legend', steps[n]).focus();
  }

  function sendBookingEmail(ev, ref) {
    const f = form.elements;
    if (!window.emailjs || !EMAILJS.publicKey || !EMAILJS.serviceId || !EMAILJS.templateId) {
      console.warn('EmailJS is not configured in script.js; skipping confirmation email.');
      return Promise.reject(new Error('not configured'));
    }
    return emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
      to_email: f.email.value,
      to_name: f.name.value,
      booking_ref: ref,
      event_title: ev.title,
      event_date: ev.date,
      event_time: ev.time,
      event_place: ev.place,
      guests: f.guests.value,
      phone: f.phone.value || '-',
      notes: f.needs.value || '-',
      hub_phone: '01948 352 847',
      hub_email: 'info@wellbeinghub.co.uk',
      hub_address: '12 Witton Lodge Road, Birmingham, B23 5LJ',
    }, { publicKey: EMAILJS.publicKey });
  }

  radios.forEach((r) => r.addEventListener('change', () => {
    markRadios();
    setError(null, $('#e-event'), false);
    radios.forEach((x) => x.setAttribute('aria-invalid', false));
  }));
  $('#book-change').addEventListener('click', () => showStep(0));
  $('#book-back').addEventListener('click', () => showStep(step - 1));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (next.disabled) return;
    const f = form.elements;
    if (step === 0) {
      const bad = setError(null, $('#e-event'), !chosen());
      radios.forEach((r) => r.setAttribute('aria-invalid', bad));
      if (bad) return setTimeout(() => focusFirstError(form));
      return showStep(1);
    }
    if (step === 1) {
      const bad = [
        setError(f.name, $('#e-name'), !f.name.value.trim()),
        setError(f.email, $('#e-email'), !validEmail(f.email.value)),
      ].some(Boolean);
      if (bad) return setTimeout(() => focusFirstError(form));
      return showStep(2);
    }
    // Step 3: confirm, send the email, then show the confirmation
    next.disabled = true;
    next.textContent = 'Confirming…';
    const ev = eventInfo();
    const ref = 'HUB-' + (ev.id + f.name.value.length + f.email.value.length).toUpperCase().replace(/\W/g, '');
    const mailed = await sendBookingEmail(ev, ref).then(() => true, (err) => { console.error('Email failed', err); return false; });
    const g = f.guests.value;
    $('#done-ref').textContent = ref;
    $('#done-name').textContent = f.name.value.split(' ')[0];
    $('#done-places').textContent = `${g} ${g === '1' ? 'place' : 'places'}`;
    $('#done-mail').textContent = mailed
      ? `A confirmation has been sent to ${f.email.value}.`
      : `We could not send a confirmation email to ${f.email.value} right now, so please note your reference.`;
    $('#book-wizard').hidden = true;
    $('#book-done').hidden = false;
    window.scrollTo(0, 0);
  });

  // Coming from a "Book" button (book.html?event=e3) skips straight to step 2
  const pre = radios.find((r) => r.value === new URLSearchParams(location.search).get('event'));
  if (pre) { pre.checked = true; markRadios(); showStep(1, false); }
  else showStep(0, false);
}
