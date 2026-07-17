import { ShieldCheck, Award, Smile } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Features.css';

export default function Features() {
  const { ref, isVisible } = useScrollAnimation();

  const features = [
    {
      title: 'Youth Leadership Program',
      desc: 'Our flagship leadership development course designed to build confidence, public speaking, and project management skills.',
      badge: 'Certified',
      icon: <Award size={20} />,
      points: ['Public Speaking Bootcamps', 'Peer Project Management', 'Teamwork Dynamics'],
      gradient: 'var(--gradient-blue)',
    },
    {
      title: 'Safe Community Spaces',
      desc: 'A peer network strictly moderated to ensure a secure, supporting environment for youngsters to talk, share challenges, and express ideas.',
      badge: 'Safe & Secure',
      icon: <ShieldCheck size={20} />,
      points: ['Strict Moderation', 'Peer Support Networks', 'Ethical & Values Focused'],
      gradient: 'var(--gradient-purple)',
    },
    {
      title: 'Creative Skill Laboratories',
      desc: 'Hands-on training sessions focusing on future skill sets like graphic design, content writing, presentation design, and technology.',
      badge: 'Skill Up',
      icon: <Smile size={20} />,
      points: ['Interactive Workshops', 'Live Project Work', 'Expert Reviews'],
      gradient: 'var(--gradient-main)',
    },
  ];

  return (
    <section className="section features-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">
          Everything You Need to <span className="gradient-text">Thrive</span>
        </h2>
        <p className="section-subtitle">
          Explore specialized programs and spaces curated for teenagers.
        </p>

        <div className="features-list">
          {features.map((f, idx) => (
            <div
              key={f.title}
              className={`feature-row ${idx % 2 === 1 ? 'reverse' : ''} fade-in ${isVisible ? 'visible' : ''}`}
            >
              {/* Text Side */}
              <div className="feature-text-side">
                <span className="feature-badge" style={{ background: f.gradient }}>
                  {f.icon}
                  {f.badge}
                </span>
                <h3 className="feature-row-title">{f.title}</h3>
                <p className="feature-row-desc">{f.desc}</p>
                <ul className="feature-points">
                  {f.points.map(p => (
                    <li key={p}>
                      <span className="bullet">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decorative Card Side */}
              <div className="feature-card-side">
                <div className="decor-card-outer">
                  <div className="decor-card-inner glass" style={{ borderLeft: `4px solid ${idx === 0 ? '#3B82F6' : idx === 1 ? '#A855F7' : '#EC4899'}` }}>
                    <div className="decor-circle" style={{ background: f.gradient }}></div>
                    <h4>{f.title} Overview</h4>
                    <p>Designed for young minds in Thrissur seeking growth, friendship, and positive action.</p>
                    <div className="decor-metric">
                      <span>Interactive Sessions</span>
                      <strong>100% Free</strong>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
