import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { SOCIAL_LINKS, CONTACT_INFO } from '../../constants/config';
import './Footer.css';

const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const wisdomLogoSrc = 'https://i.ibb.co/placeholder/wisdom-logo.png'; // replaced by uploaded logo

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About TeenSpace', href: '/#about' },
    { label: 'Upcoming Events', href: '/#events' },
    { label: 'Photo Gallery', href: '/#gallery' },
    { label: 'Register Now', href: '/register' },
    { label: 'Contact Us', href: '/#contact' },
  ];

  const socialLinks = [
    { icon: <InstagramIcon size={20} />, href: SOCIAL_LINKS.instagram, label: 'Instagram', color: '#E1306C' },
    { icon: <FacebookIcon size={20} />, href: SOCIAL_LINKS.facebook, label: 'Facebook', color: '#1877F2' },
    { icon: <YoutubeIcon size={20} />, href: SOCIAL_LINKS.youtube, label: 'YouTube', color: '#FF0000' },
    { icon: <MessageCircle size={20} />, href: SOCIAL_LINKS.whatsapp, label: 'WhatsApp', color: '#25D366' },
  ];

  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-icon">TS</div>
                <div>
                  <div className="footer-logo-name">TeenSpace</div>
                  <div className="footer-logo-sub">Thrissur District</div>
                </div>
              </div>
              <p className="footer-tagline">
                Empowering the youth of Thrissur District through leadership, creativity, and community impact.
              </p>
              <div className="footer-social">
                {socialLinks.map(social => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label={social.label}
                    style={{ '--social-color': social.color }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-col">
              <h4 className="footer-col-title">Quick Links</h4>
              <ul className="footer-links">
                {quickLinks.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="footer-link">
                      <span className="footer-link-arrow">›</span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="footer-col">
              <h4 className="footer-col-title">Contact Us</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <Mail size={16} className="footer-contact-icon" />
                  <a href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
                </li>
                <li className="footer-contact-item">
                  <Phone size={16} className="footer-contact-icon" />
                  <a href={`tel:${CONTACT_INFO.phone}`}>{CONTACT_INFO.phone}</a>
                </li>
                <li className="footer-contact-item">
                  <MapPin size={16} className="footer-contact-icon" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              </ul>

              <div className="footer-register-cta">
                <Link to="/register" className="btn-primary footer-register-btn">
                  Join TeenSpace →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-copyright">
              © {new Date().getFullYear()} TeenSpace Thrissur District. All rights reserved.
            </p>
            <div className="footer-credit">
              <p className="footer-credit-text">
                Made with <Heart size={14} className="heart-icon" /> by
              </p>
              {/* Wisdom Students Logo */}
              <div className="wisdom-logo-container">
                <img
                  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 60'%3E%3Ctext x='10' y='45' font-family='serif' font-size='32' font-weight='bold' fill='white'%3EWISDOM%3C/text%3E%3Ctext x='120' y='45' font-family='sans-serif' font-size='28' font-weight='900' fill='white'%3Estudents%3C/text%3E%3C/svg%3E"
                  alt="Wisdom Students"
                  className="wisdom-logo-img"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="wisdom-logo-fallback" style={{ display: 'none' }}>
                  <span className="ws-badge">WS</span>
                  <span>Wisdom Students</span>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-conducted">
            <div className="conducted-badge">
              <span>Conducted by</span>
              <strong>Wisdom Students – Thrissur District</strong>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
