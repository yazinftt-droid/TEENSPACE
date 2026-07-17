import { Palette, ShieldAlert, Award, Star, Users, MessageSquare } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './WhyJoin.css';

export default function WhyJoin() {
  const { ref, isVisible } = useScrollAnimation();

  const benefits = [
    { icon: <Star size={24} />, title: 'Leadership Camps', desc: 'Step out of your comfort zone and lead group activities, planning sessions, and initiatives.' },
    { icon: <Palette size={24} />, title: 'Skill Bootcamps', desc: 'Learn design, programming, public speaking, and digital skills through interactive workshops.' },
    { icon: <Users size={24} />, title: 'Interactive Meetups', desc: 'Connect with peers from different schools across Thrissur to share ideas and projects.' },
    { icon: <MessageSquare size={24} />, title: 'Mentoring Circles', desc: 'Get personal guidance from experienced university students and young professionals.' },
    { icon: <ShieldAlert size={24} />, title: 'Social Action', desc: 'Lead community awareness campaigns, volunteering, and eco-friendly projects.' },
    { icon: <Award size={24} />, title: 'Talent Showcase', desc: 'Exhibit your writing, public speaking, art, or technology projects in annual festivals.' },
  ];

  return (
    <section className="section why-join-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">
          Why Join <span className="gradient-text">TeenSpace</span>?
        </h2>
        <p className="section-subtitle">
          Discover a platform built to help you grow, gain confidence, and create memorable experiences.
        </p>

        <div className="why-join-grid">
          {benefits.map((b, idx) => (
            <div
              key={b.title}
              className={`why-card glass fade-in delay-${(idx % 3) + 1} ${isVisible ? 'visible' : ''}`}
            >
              <div className="why-card-icon-wrapper">{b.icon}</div>
              <h3 className="why-card-title">{b.title}</h3>
              <p className="why-card-desc">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
