import { Star, Award, Zap, Compass } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Introduction.css';

export default function Introduction() {
  const { ref, isVisible } = useScrollAnimation();

  const cards = [
    { icon: <Compass size={24} />, title: 'Leadership & Guidance', desc: 'Shape your future through expert guidance, peer support, and leadership programs.' },
    { icon: <Zap size={24} />, title: 'Creative Innovation', desc: 'Unleash your true creative potential with hands-on skill workshops and exhibitions.' },
    { icon: <Star size={24} />, title: 'Youth Community', desc: 'Be part of a thriving network of ambitious teenagers and youth across Thrissur.' },
    { icon: <Award size={24} />, title: 'Certificates & Growth', desc: 'Get recognized for your active participation and build a stellar portfolio.' },
  ];

  return (
    <section className="section intro-section" id="about" ref={ref}>
      <div className="container">
        <div className={`intro-grid fade-in ${isVisible ? 'visible' : ''}`}>
          
          <div className="intro-left">
            <h2 className="section-title text-left">
              What is <span className="gradient-text">TeenSpace</span>?
            </h2>
            <p className="intro-p">
              TeenSpace is a unique, premium initiative by Wisdom Students designed exclusively for teenagers 
              and young adults across Thrissur District. We aim to bridge the gap between classroom education 
              and real-world skills.
            </p>
            <p className="intro-p">
              Through creative arts, technical skill bootcamps, leadership training sessions, and community service projects, 
              TeenSpace offers a supportive space to help you discover your passions, develop essential life skills, 
              and find your voice.
            </p>
          </div>

          <div className="intro-right">
            <div className="intro-cards-grid">
              {cards.map((card, idx) => (
                <div key={card.title} className={`intro-card glass fade-in delay-${idx + 1} ${isVisible ? 'visible' : ''}`}>
                  <div className="intro-card-icon">{card.icon}</div>
                  <h4 className="intro-card-title">{card.title}</h4>
                  <p className="intro-card-desc">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
