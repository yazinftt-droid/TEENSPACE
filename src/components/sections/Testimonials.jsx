import { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Testimonials.css';

const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: 'Adil Mohammed',
    school: 'G.H.S.S. Thrissur',
    text: 'TeenSpace changed the way I look at public speaking. Before joining, I was terrified of stages. The mentoring circles and supportive friends helped me overcome my fear!',
    initials: 'AM',
  },
  {
    id: 2,
    name: 'Fathima Riza',
    school: 'Vimala College, Thrissur',
    text: 'I participated in the Digital Media Bootcamp. Learning Graphic Design and Canva made me the design lead in my college department. The certificate holds great value!',
    initials: 'FR',
  },
  {
    id: 3,
    name: 'Sidhardh K',
    school: 'St. Thomas College, Thrissur',
    text: 'Being a part of the leadership summit was an eye-opener. Connecting with peer leaders from other schools and brainstorming solutions for social issues was inspiring.',
    initials: 'SK',
  },
];

export default function Testimonials() {
  const { ref, isVisible } = useScrollAnimation();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex(prev => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setIndex(prev => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const current = TESTIMONIALS_DATA[index];

  return (
    <section className="section testimonials-section" ref={ref}>
      <div className="container">
        <h2 className="section-title">What Our <span className="gradient-text">Members</span> Say</h2>
        <p className="section-subtitle">
          Real feedback from students who transformed their skills and built lasting networks.
        </p>

        <div className={`testimonial-carousel-container fade-in ${isVisible ? 'visible' : ''}`}>
          {/* Card */}
          <div className="testimonial-card glass">
            <Quote size={48} className="quote-decor" />
            
            <p className="testimonial-quote">"{current.text}"</p>

            <div className="testimonial-profile">
              <div className="testimonial-avatar">
                {current.initials}
              </div>
              <div className="testimonial-meta">
                <strong className="profile-name">{current.name}</strong>
                <span className="profile-school">{current.school}</span>
              </div>
            </div>

            {/* Navigation Arrows */}
            <div className="carousel-nav">
              <button onClick={handlePrev} className="carousel-nav-btn" aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <button onClick={handleNext} className="carousel-nav-btn" aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="testimonial-dots">
            {TESTIMONIALS_DATA.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === index ? 'active' : ''}`}
                onClick={() => setIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
