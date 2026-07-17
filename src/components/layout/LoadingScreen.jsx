import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
        <div className="loading-logo-wrapper" style={{
          width: 80, height: 80,
          background: 'var(--gradient-main)',
          borderRadius: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'bounceIn 0.8s ease, pulse-glow 2s ease infinite',
          boxShadow: '0 0 40px rgba(108, 99, 255, 0.5)',
        }}>
          <Zap size={36} color="white" />
        </div>
        <div className="loading-logo">TeenSpace</div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Thrissur District
        </p>
        <div className="loading-bar">
          <div className="loading-bar-fill" style={{ width: `${progress}%`, transition: 'width 0.1s ease' }} />
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Loading awesome experience...</p>
      </div>
    </div>
  );
}
