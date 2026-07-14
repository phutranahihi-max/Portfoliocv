import { ArrowUp, ExternalLink, MessageSquare, Printer, Mail } from 'lucide-react';
import { owner, isPlaceholder, courseName, portfolioYear } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export function Footer() {
  const containerRef = useIntersectionReveal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <footer className="footer section" ref={containerRef} role="contentinfo">
      <div className="container">
        {/* Main footer card */}
        <div
          className="glass-card--strong reveal"
          style={{
            padding: '64px',
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
            {/* Name */}
            <h2
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)',
                fontWeight: 780,
                letterSpacing: '-0.04em',
                color: 'var(--text-primary)',
                marginBottom: '16px',
              }}
            >
              {isPlaceholder(owner.fullName) ? '[Họ và tên]' : owner.fullName}{' '}
              <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>·</span>{' '}
              <span className="gradient-text">Digital Portfolio</span>
            </h2>

            <p
              style={{
                fontSize: '1.125rem',
                color: 'var(--text-secondary)',
                marginBottom: '32px',
                fontWeight: 500,
              }}
            >
              {courseName}
            </p>

            {/* Contact info */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '16px',
                marginBottom: '48px',
              }}
            >
              {!isPlaceholder(owner.email) && (
                <a
                  href={`mailto:${owner.email}`}
                  className="glass-pill"
                  style={{ textDecoration: 'none', transition: 'background 0.2s ease' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--glass-medium)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'var(--glass-light)'}
                >
                  <Mail size={16} />
                  {owner.email}
                </a>
              )}
            </div>

            {/* Submission info */}
            <div
              className="glass-card"
              style={{
                padding: '32px',
                marginBottom: '48px',
                textAlign: 'left',
                maxWidth: '600px',
                marginInline: 'auto',
              }}
            >
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: '16px',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                Hình thức nộp bài
              </h3>
              <ul
                style={{
                  listStyle: 'disc',
                  paddingLeft: '24px',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <li
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '8px',
                    lineHeight: 1.6,
                  }}
                >
                  Nộp URL website hoặc blog Portfolio.
                </li>
                <li
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  Lưu Portfolio dưới dạng PDF để lưu trữ và làm căn cứ chấm điểm.
                </li>
              </ul>
            </div>

            {/* Action buttons */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '16px',
              }}
            >
              {!isPlaceholder(owner.googleDriveUrl) && (
                <a
                  href={owner.googleDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-pill"
                  style={{ padding: '12px 24px', fontSize: '1rem' }}
                >
                  Mở Google Drive
                  <ExternalLink size={18} />
                </a>
              )}

              {!isPlaceholder(owner.googleFormUrl) && (
                <a
                  href={owner.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass btn-pill"
                  style={{ padding: '12px 24px', fontSize: '1rem' }}
                >
                  Gửi phản hồi
                  <MessageSquare size={18} />
                </a>
              )}

              <button className="btn btn-glass btn-pill print-hide" onClick={handlePrint} style={{ padding: '12px 24px', fontSize: '1rem' }}>
                Xuất Portfolio thành PDF
                <Printer size={18} />
              </button>

              <button className="btn btn-glass btn-pill print-hide back-to-top" onClick={scrollToTop} style={{ padding: '12px 24px', fontSize: '1rem' }}>
                Quay lại đầu trang
                <ArrowUp size={18} />
              </button>
            </div>

            {/* Year */}
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                marginTop: '64px',
                fontWeight: 500,
              }}
            >
              © {portfolioYear} · Digital Portfolio
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .glass-card--strong {
            padding: 32px !important;
          }
        }
        
        .footer .glass-card--strong {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.76), rgba(255, 236, 246, 0.64)) !important;
          border: 1px solid rgba(255, 255, 255, 0.84) !important;
          box-shadow: 0 22px 64px rgba(236, 72, 153, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.92) !important;
        }
      `}</style>
    </footer>
  );
}
