import { Bell, Calendar, ChevronRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './NoticeBoard.css';

const NOTICES_DATA = [
  {
    id: 1,
    tag: 'Urgent',
    tagClass: 'urgent',
    title: 'Summit Registrations Closing Soon!',
    date: 'July 25, 2026',
    desc: 'Registration seats for the Youth Leadership Summit at Town Hall are 85% full. Register now to confirm your kit and certificates.',
  },
  {
    id: 2,
    tag: 'New',
    tagClass: 'new',
    title: 'Volunteer Applications Open',
    date: 'July 18, 2026',
    desc: 'Want to help coordinate the upcoming summit? Volunteer applications are open for registered members. Contact the district coordinator.',
  },
  {
    id: 3,
    tag: 'Update',
    tagClass: 'update',
    title: 'Arts Fest Postponed',
    date: 'July 12, 2026',
    desc: 'Please note the creative arts exhibition has been rescheduled to September 5 due to weather alerts. New venue information is sent to registered emails.',
  },
];

export default function NoticeBoard() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section notice-section" ref={ref}>
      <div className="container">
        
        {/* Ticker at the top */}
        <div className="notice-ticker glass">
          <div className="ticker-label">
            <Bell size={14} className="bell-pulse" />
            <span>Latest News</span>
          </div>
          <div className="ticker-content">
            <div className="ticker-track">
              <span>★ Summit Registrations open for students in Thrissur ★ Digital media workshop seats are filling fast ★ Contact coordination office for inquiries ★</span>
              <span>★ Summit Registrations open for students in Thrissur ★ Digital media workshop seats are filling fast ★ Contact coordination office for inquiries ★</span>
            </div>
          </div>
        </div>

        <h2 className="section-title">Notice <span className="gradient-text">Board</span></h2>
        <p className="section-subtitle">
          Stay updated with official declarations, changes, and event updates.
        </p>

        <div className={`notices-list fade-in ${isVisible ? 'visible' : ''}`}>
          {NOTICES_DATA.map(notice => (
            <div key={notice.id} className="notice-item glass">
              <div className="notice-item-left">
                <span className={`notice-badge-label ${notice.tagClass}`}>{notice.tag}</span>
                <h3 className="notice-item-title">{notice.title}</h3>
                <p className="notice-item-desc">{notice.desc}</p>
              </div>

              <div className="notice-item-right">
                <div className="notice-item-date">
                  <Calendar size={14} />
                  <span>{notice.date}</span>
                </div>
                <button className="notice-btn-arrow" aria-label="View detail">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
