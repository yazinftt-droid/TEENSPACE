import { Eye, Target } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './VisionMission.css';

export default function VisionMission() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section vision-mission-section" ref={ref}>
      <div className="vm-orb"></div>
      <div className="container">
        <div className={`vm-grid fade-in ${isVisible ? 'visible' : ''}`}>
          
          {/* Vision Card */}
          <div className="vm-card glass">
            <div className="vm-icon-wrapper vision-icon">
              <Eye size={28} />
            </div>
            <h3 className="vm-card-title">Our Vision</h3>
            <p className="vm-card-text">
              To build a vibrant generation of self-aware, socially responsible, and highly skilled youth in 
              Thrissur District, empowering them to drive creative, educational, and ethical transformation 
              in society.
            </p>
          </div>

          {/* Mission Card */}
          <div className="vm-card glass">
            <div className="vm-icon-wrapper mission-icon">
              <Target size={28} />
            </div>
            <h3 className="vm-card-title">Our Mission</h3>
            <p className="vm-card-text">
              To create an engaging ecosystem offering workshops, mentoring sessions, leadership camps, 
              and value-oriented programs that nurture unique individual talents and cultivate essential life 
              competencies.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
