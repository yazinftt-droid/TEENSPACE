import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, Calendar, Users, School, ArrowDown } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Hero.css';

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // Set target date: Aug 15 2026
    const target = new Date('2026-08-15T00:00:00');
    
    const interval = setInterval(() => {
      const difference = target.getTime() - new Date().getTime();
      if (difference <= 0) {
        clearInterval(interval);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section" ref={ref}>
      {/* Animated Orbs */}
      <div className="hero-orb orb-1"></div>
      <div className="hero-orb orb-2"></div>
      <div className="hero-orb orb-3"></div>

      <div className="container hero-container">
        <div className={`hero-content fade-in ${isVisible ? 'visible' : ''}`}>
          {/* Tagline */}
          <div className="hero-badge-tag">
            <Zap size={14} />
            <span>Thrissur's Youth Revolution</span>
          </div>

          <h1 className="hero-headline">
            Empowering Youth of <span className="gradient-text">Thrissur District</span>
          </h1>
          
          <p className="hero-subheadline">
            TeenSpace — A vibrant platform for students to grow, connect, express, and lead. 
            Join us to build your skills and shape a brighter future.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="btn-primary">
              Register Now <Zap size={16} />
            </Link>
            <a href="#about" className="btn-outline">
              Learn More
            </a>
          </div>

          {/* Countdown Timer */}
          <div className="countdown-container">
            <h3 className="countdown-title">Next Big Event Countdown</h3>
            <div className="countdown-grid">
              <div className="countdown-item">
                <span className="countdown-num">{String(timeLeft.days).padStart(2, '0')}</span>
                <span className="countdown-label">Days</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-num">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-num">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="countdown-label">Mins</span>
              </div>
              <div className="countdown-item">
                <span className="countdown-num">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="countdown-label">Secs</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual side */}
        <div className={`hero-visual fade-in delay-2 ${isVisible ? 'visible' : ''}`}>
          <div className="main-glow-card glass">
            <div className="card-accent-bar"></div>
            <h3>Why TeenSpace?</h3>
            <p>Empowering the next generation with future-ready skills, cultural space, and leadership training.</p>
            
            <div className="floating-stat stat-1 glass">
              <Users size={18} className="stat-icon-blue" />
              <div>
                <span className="stat-count">500+</span>
                <span className="stat-name">Members</span>
              </div>
            </div>

            <div className="floating-stat stat-2 glass">
              <Calendar size={18} className="stat-icon-purple" />
              <div>
                <span className="stat-count">20+</span>
                <span className="stat-name">Events</span>
              </div>
            </div>

            <div className="floating-stat stat-3 glass">
              <School size={18} className="stat-icon-pink" />
              <div>
                <span className="stat-count">15+</span>
                <span className="stat-name">Schools</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator">
        <ArrowDown size={20} />
      </div>
    </section>
  );
}
