import { useState } from 'react';
import { Image, X, ZoomIn } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './Gallery.css';

const GALLERY_PHOTOS = [
  { id: 1, title: 'Leadership Bootcamp 2025', desc: 'Camp leaders group discussion session', tag: 'Leadership', grad: 'var(--gradient-blue)', tall: true },
  { id: 2, title: 'Digital Skills Laboratory', desc: 'Working on poster design projects', tag: 'Workshop', grad: 'var(--gradient-purple)', tall: false },
  { id: 3, title: 'Cultural Fest Presentation', desc: 'Students hosting the inauguration stage', tag: 'Cultural', grad: 'var(--gradient-main)', tall: false },
  { id: 4, title: 'Interactive Peer Circle', desc: 'Outdoor mentorship group meetup', tag: 'Mentoring', grad: 'linear-gradient(135deg, #3B82F6 0%, #10B981 100%)', tall: true },
  { id: 5, title: 'Poster Design Exhibition', desc: 'Showcasing tech designs by teenagers', tag: 'Showcase', grad: 'linear-gradient(135deg, #F59E0B 0%, #EC4899 100%)', tall: false },
  { id: 6, title: 'Thrissur District Youth Meet', desc: 'Representative students assembly', tag: 'Summit', grad: 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)', tall: false },
];

export default function Gallery() {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section className="section gallery-section" id="gallery" ref={ref}>
      <div className="container">
        <h2 className="section-title">Moments That <span className="gradient-text">Matter</span></h2>
        <p className="section-subtitle">
          Take a look at memories from our workshops, bootcamps, and volunteer campaigns.
        </p>

        <div className={`gallery-grid fade-in ${isVisible ? 'visible' : ''}`}>
          {GALLERY_PHOTOS.map(p => (
            <div
              key={p.id}
              className={`gallery-item glass ${p.tall ? 'tall' : ''}`}
              onClick={() => setSelectedPhoto(p)}
            >
              <div className="gallery-photo-placeholder" style={{ background: p.grad }}>
                <Image size={36} className="placeholder-icon" />
              </div>
              <div className="gallery-overlay">
                <ZoomIn size={24} className="zoom-icon" />
                <span className="gallery-tag">{p.tag}</span>
                <h4 className="gallery-item-title">{p.title}</h4>
                <p className="gallery-item-desc">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div className="lightbox-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-card" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
              <X size={24} />
            </button>
            <div className="lightbox-image-area" style={{ background: selectedPhoto.grad }}>
              <Image size={64} style={{ color: 'white', opacity: 0.8 }} />
            </div>
            <div className="lightbox-info">
              <span className="gallery-tag">{selectedPhoto.tag}</span>
              <h3 className="lightbox-title">{selectedPhoto.title}</h3>
              <p className="lightbox-desc">{selectedPhoto.desc}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
