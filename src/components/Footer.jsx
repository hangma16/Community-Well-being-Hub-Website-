import { Link } from 'react-router-dom';
import { contact } from '../data.js';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__grid">
        <div>
          <h2 className="footer__brand">Community Wellbeing Hub</h2>
          <p>A free, friendly place for health, wellbeing and connection. Run with your local authority and local volunteers.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/news">News and stories</Link></li>
            <li><Link to="/book">Book a place</Link></li>
          </ul>
        </div>
        <div>
          <h3>Visit us</h3>
          <address>{contact.address[0]}<br />{contact.address[1]}<br />{contact.hours}</address>
        </div>
        <div>
          <h3>Get in touch</h3>
          <p><a href={`tel:${contact.tel}`}>{contact.phone}</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        </div>
      </div>
      <div className="wrap footer__base">
        <span>© 2026 Community Wellbeing Hub</span>
        <span>In an emergency call 999. For urgent mental health support call 111.</span>
      </div>
    </footer>
  );
}
