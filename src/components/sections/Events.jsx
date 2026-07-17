import { useEffect, useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Events.css';

const EVENTS_DATA = [
  {
    id: 1,
    title: 'Youth Leadership Summit 2026',
    date: '2026-08-15T09:00:00',
    dateLabel: 'August 15, 2026',
    time: '9:30 AM - 4:00 PM',
    place: 'Town Hall, Thrissur',
    desc: 'Join district-level leaders, interact, and develop leadership qualities through team sessions.',
    gradient: 'var(--gradient-blue)',
  },
  {
    id: 2,
    title: 'Digital Media Workshop',
    date: '2026-09-05T10:00:00',
    dateLabel: 'September 5, 2026',
    time: '10:00 AM - 1:00 PM',
    place: 'Wisdom Hall, Thrissur',
    desc: 'Hands-on bootcamp on content creation, canvas designing, and professional presentation tools.',
    gradient: 'var(--gradient-purple)',
  },
  {
    id: 3,
    title: 'TeenSpeak Public Speaking',
    date: '2026-10-02T14:00:00',
    dateLabel: 'October 2, 2026',
    time: '2:00 PM - 5:30 PM',
    place: 'Regional Theatre, Thrissur',
    desc: 'An inspiring contest and mentoring session designed to banish stage fear and build powerful speaker traits.',
    gradient: 'var(--gradient-main)',
  },
];

function EventCard({ event }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const target = new Date(event.date);
    const updateCountdown = () => {
      const diff = target.getTime() - new Date().getTime();
      if (diff <= 0) return;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      setTimeLeft({ days, hours, minutes });
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 60000);
    return () => clearInterval(interval);
  }, [event.date]);

  return (
    <div className="event-card glass">
      <div className="event-header-bg" style={{ background: event.gradient }}>
        <span className="event-tag">Upcoming</span>
        <h4 className="event-card-title">{event.title}</h4>
      </div>

      <div className="event-body">
        <p className="event-desc">{event.desc}</p>
        
        <div className="event-details">
          <div className="event-detail-item">
            <Calendar size={15} />
            <span>{event.dateLabel}</span>
          </div>
          <div className="event-detail-item">
            <Clock size={15} />
            <span>{event.time}</span>
          </div>
          <div className="event-detail-item">
            <MapPin size={15} />
            <span>{event.place}</span>
          </div>
        </div>

        {/* Inner Card Timer */}
        <div className="event-timer">
          <span>Starts In:</span>
          <strong>{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m</strong>
        </div>
      </div>
    </div>
  );
}

export default function Events() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="section events-section" id="events" ref={ref}>
      <div className="container">
        <h2 className="section-title">Upcoming <span className="gradient-text">Events</span></h2>
        <p className="section-subtitle">
          Participate in our upcoming premium offline meetups, workshops, and leadership camps.
        </p>

        <div className={`events-grid fade-in ${isVisible ? 'visible' : ''}`}>
          {EVENTS_DATA.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
