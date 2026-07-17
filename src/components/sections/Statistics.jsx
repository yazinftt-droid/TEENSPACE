import { Users, Award, School, MapPin } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp';
import './Statistics.css';

function StatItem({ target, suffix, label, desc, icon }) {
  const { count, ref } = useCountUp(target);

  return (
    <div className="stat-item-card glass" ref={ref}>
      <div className="stat-card-top">
        <div className="stat-card-icon">{icon}</div>
        <span className="stat-number-display gradient-text">
          {count}
          {suffix}
        </span>
      </div>
      <h4 className="stat-label-title">{label}</h4>
      <p className="stat-desc-text">{desc}</p>
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="section stats-section">
      <div className="stats-bg-glow"></div>
      <div className="container">
        <div className="stats-grid-container">
          
          <StatItem
            target={500}
            suffix="+"
            label="Teenagers Reached"
            desc="Active students enrolled from high schools and colleges."
            icon={<Users size={20} />}
          />

          <StatItem
            target={20}
            suffix="+"
            label="Events Completed"
            desc="Workshops, leadership camps, and cultural presentations."
            icon={<Award size={20} />}
          />

          <StatItem
            target={15}
            suffix="+"
            label="Partner Institutions"
            desc="Schools and colleges collaborating for skill programs."
            icon={<School size={20} />}
          />

          <StatItem
            target={8}
            suffix="+"
            label="Places Covered"
            desc="Active local committees driving regional meetups."
            icon={<MapPin size={20} />}
          />

        </div>
      </div>
    </section>
  );
}
