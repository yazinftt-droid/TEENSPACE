import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, QrCode } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './QRCodeSection.css';

export default function QRCodeSection() {
  const { ref, isVisible } = useScrollAnimation();
  const qrRef = useRef(null);

  const regUrl = window.location.origin + '/register';

  const downloadQR = () => {
    const svgEl = qrRef.current.querySelector('svg');
    if (!svgEl) return;
    const svgString = new XMLSerializer().serializeToString(svgEl);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = 'teenspace_register_qr.svg';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <section className="section qr-section" ref={ref}>
      <div className="container">
        <div className={`qr-grid fade-in ${isVisible ? 'visible' : ''}`}>
          
          <div className="qr-left">
            <div className="qr-logo-icon">
              <QrCode size={24} />
            </div>
            <h2 className="section-title text-left" style={{ marginBottom: 16 }}>
              Scan to <span className="gradient-text">Register</span>
            </h2>
            <p className="qr-desc">
              Hosting a regional campaign or presenting in your school? Use this official QR code 
              to quickly direct teenagers to our digital registration form.
            </p>
            <p className="qr-desc">
              Simply scan with any smartphone camera or QR reader application. You can also download the SVG version 
              to print on pamphlets, notices, or posters.
            </p>

            <button onClick={downloadQR} className="btn-primary qr-download-btn">
              Download QR SVG <Download size={16} />
            </button>
          </div>

          <div className="qr-right">
            <div className="qr-card-wrapper">
              <div className="qr-card-glow"></div>
              <div className="qr-card-glass glass" ref={qrRef}>
                <div className="qr-holder">
                  <QRCodeSVG
                    value={regUrl}
                    size={200}
                    bgColor="transparent"
                    fgColor="#ffffff"
                    level="H"
                    includeMargin={false}
                  />
                </div>
                <div className="qr-card-meta">
                  <strong>TEENSPACE REGISTRATION</strong>
                  <span>{regUrl}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
