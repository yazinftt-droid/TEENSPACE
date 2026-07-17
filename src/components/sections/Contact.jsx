import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { CONTACT_INFO, SOCIAL_LINKS } from '../../constants/config';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Contact.css';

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

export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', msg: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.msg) return;
    setSuccess(true);
    setForm({ name: '', email: '', msg: '' });
    setTimeout(() => setSuccess(false), 5000);
  };

  const socials = [
    { icon: <InstagramIcon size={18} />, href: SOCIAL_LINKS.instagram },
    { icon: <FacebookIcon size={18} />, href: SOCIAL_LINKS.facebook },
    { icon: <YoutubeIcon size={18} />, href: SOCIAL_LINKS.youtube },
  ];

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      <div className="container">
        <h2 className="section-title">Get in <span className="gradient-text">Touch</span></h2>
        <p className="section-subtitle">
          Have queries? Reach out to our district coordinators.
        </p>

        <div className={`contact-grid fade-in ${isVisible ? 'visible' : ''}`}>
          
          {/* Info Column */}
          <div className="contact-info-col">
            <div className="contact-info-card glass">
              <h3 className="contact-info-title">Contact Information</h3>
              <p className="contact-info-desc">Feel free to message or call us for event collaborations or queries.</p>

              <div className="contact-details-list">
                <div className="contact-detail-item">
                  <div className="contact-icon"><Mail size={18} /></div>
                  <div>
                    <span>Email</span>
                    <strong>{CONTACT_INFO.email}</strong>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-icon"><Phone size={18} /></div>
                  <div>
                    <span>Phone</span>
                    <strong>{CONTACT_INFO.phone}</strong>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <div className="contact-icon"><MapPin size={18} /></div>
                  <div>
                    <span>Address</span>
                    <strong>{CONTACT_INFO.address}</strong>
                  </div>
                </div>
              </div>

              <div className="contact-social-icons">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="contact-social-btn">
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-col">
            <div className="contact-form-card glass">
              <h3 className="contact-form-title">Send a Message</h3>
              
              {success && (
                <div className="contact-success-banner">
                  <CheckCircle size={16} />
                  <span>Message sent successfully! We'll reply soon.</span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group" style={{ marginBottom: 18 }}>
                  <label className="form-label" htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your name"
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 18 }}>
                  <label className="form-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="your@email.com"
                    className="form-input"
                  />
                </div>

                <div className="form-group" style={{ marginBottom: 24 }}>
                  <label className="form-label" htmlFor="contact-msg">Message</label>
                  <textarea
                    id="contact-msg"
                    required
                    rows={4}
                    value={form.msg}
                    onChange={e => setForm(prev => ({ ...prev, msg: e.target.value }))}
                    placeholder="How can we help you?"
                    className="form-input"
                    style={{ resize: 'vertical', fontFamily: 'inherit' }}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message <Send size={16} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
