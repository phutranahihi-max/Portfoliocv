import { useRef, useEffect, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { owner, getInitials, isPlaceholder, portfolioYear } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import type { SectionId } from '../hooks/useActiveSection';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useIntersectionReveal({ staggerDelay: 80 });
  const avatarRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Parallax effect for avatar (very subtle)
  useEffect(() => {
    if (reducedMotion) return;
    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8; // Max 4px
      const y = (e.clientY / window.innerHeight - 0.5) * 8; // Max 4px
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [reducedMotion]);

  const initials = getInitials(owner.fullName);
  const hasAvatar = owner.avatarUrl && !isPlaceholder(owner.avatarUrl);

  const infoPills = [
    { label: 'MSSV', value: owner.studentId },
    { label: 'Lớp', value: owner.className },
    { label: 'Ngành', value: owner.major },
  ];

  return (
    <section
      id="gioi-thieu"
      className="section hero"
      ref={containerRef}
      style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--header-height) + 60px)',
      }}
    >
      <div className="container">
        <div className="hero-grid" style={{ display: 'grid', gap: 'var(--space-8)', alignItems: 'center' }}>
          {/* Left column — Content */}
          <div className="hero-content">
            <p className="section-eyebrow reveal" style={{ marginBottom: 'var(--space-5)' }}>
              DIGITAL PORTFOLIO · {portfolioYear}
            </p>

            <h1
              className="hero-title reveal"
              style={{
                fontSize: 'var(--font-size-hero)',
                fontWeight: 780,
                lineHeight: 'var(--line-height-hero)',
                letterSpacing: 'var(--letter-spacing-hero)',
                marginBottom: 'var(--space-6)',
                maxWidth: '850px',
                color: '#4A2533',
              }}
            >
              Xin chào,
              <br />
              em là{' '}
              <span className="gradient-text">
                {isPlaceholder(owner.fullName) ? '[Điền họ và tên]' : owner.fullName}
              </span>.
            </h1>

            <div className="prose reveal" style={{ color: '#7A5A68' }}>
              <p>
                Em là sinh viên ngành{' '}
                <strong style={{ color: '#4A2533' }}>{isPlaceholder(owner.major) ? '[Ngành học]' : owner.major}</strong> tại{' '}
                <strong style={{ color: '#4A2533' }}>{isPlaceholder(owner.university) ? '[Tên trường]' : owner.university}</strong>.
                Portfolio này ghi lại quá trình học tập, các bài tập và sản phẩm thực hành của em
                trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.
              </p>
            </div>

            {/* Info pills */}
            <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              {infoPills.map((pill) => (
                <span key={pill.label} className="glass-pill">
                  <span style={{ fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                    {pill.label}
                  </span>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {isPlaceholder(pill.value) ? `[Điền ${pill.label}]` : pill.value}
                  </span>
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', marginTop: 'var(--space-7)' }}>
              <button
                className="btn btn-primary btn-lg btn-pill"
                onClick={() => onNavigate('du-an')}
                style={{
                  border: '1px solid rgba(255,255,255,0.2)',
                  minHeight: '52px',
                }}
              >
                Khám phá dự án
                <ArrowRight size={18} />
              </button>
              <button
                className="btn btn-glass btn-lg btn-pill"
                onClick={() => onNavigate('tong-ket')}
              >
                Xem tổng kết
              </button>
            </div>
          </div>

          {/* Right column — Avatar card */}
          <div className="hero-visual reveal" style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              ref={avatarRef}
              style={{
                position: 'relative',
                transform: reducedMotion
                  ? 'none'
                  : `translate(${mousePos.x}px, ${mousePos.y}px)`,
                transition: 'transform 0.1s linear',
              }}
            >
              {/* Glow layers behind avatar */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-10px',
                  borderRadius: '40px',
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.12))',
                  filter: 'blur(30px)',
                  zIndex: 0,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: '-5px',
                  borderRadius: '38px',
                  background: 'linear-gradient(225deg, rgba(34,211,238,0.10), rgba(244,114,182,0.08))',
                  filter: 'blur(20px)',
                  zIndex: 0,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: '-15px',
                  borderRadius: '42px',
                  background: 'rgba(255, 255, 255, 0.4)',
                  filter: 'blur(10px)',
                  zIndex: 0,
                  opacity: 0.2,
                }}
              />

              {/* Avatar card */}
              <div
                className="glass-card"
                style={{
                  position: 'relative',
                  width: '320px',
                  maxWidth: '100%',
                  aspectRatio: '4 / 5',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1,
                  padding: 'var(--space-6)',
                  overflow: 'hidden',
                  borderRadius: '36px',
                  background: 'linear-gradient(145deg, rgba(244, 114, 182, 0.24), rgba(253, 186, 116, 0.18), rgba(255, 255, 255, 0.66))',
                  border: '1px solid rgba(255, 255, 255, 0.82)',
                  boxShadow: '0 26px 70px rgba(236, 72, 153, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.90)',
                }}
              >
                {/* Highlight layer handled by .glass-card::before in CSS, but let's add a gradient overlay for this specific card */}
                <div style={{
                  position: 'absolute', inset: 0, 
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 100%)',
                  opacity: 0.3, pointerEvents: 'none'
                }} />

                {/* Avatar or placeholder */}
                <div
                  style={{
                    width: '180px',
                    height: '180px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    marginBottom: 'var(--space-5)',
                    position: 'relative',
                    zIndex: 2,
                    boxShadow: '0 12px 30px rgba(0,0,0,0.1), inset 0 2px 4px rgba(255,255,255,0.8)',
                    border: '4px solid rgba(255,255,255,0.5)',
                  }}
                >
                  {hasAvatar ? (
                    <img
                      src={owner.avatarUrl}
                      alt={`Ảnh đại diện của ${owner.fullName}`}
                      loading="lazy"
                      width={180}
                      height={180}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        letterSpacing: '-0.03em',
                      }}
                    >
                      {initials}
                    </div>
                  )}
                </div>

                {/* Badge */}
                <span
                  className="glass-pill"
                  style={{
                    fontSize: '0.75rem',
                    position: 'relative',
                    zIndex: 2,
                    fontWeight: 600,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  }}
                >
                  Sinh viên · Digital Learner
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="scroll-indicator print-hide"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-2)',
            marginTop: '100px',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ fontSize: 'var(--font-size-caption)', fontWeight: 500 }}>
            Cuộn để khám phá
          </span>
          <ChevronDown size={20} />
        </div>
      </div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 58% 42%;
          }
        }
        @media (max-width: 1023px) {
          .hero-visual {
            order: -1;
            margin-bottom: var(--space-4);
          }
        }
      `}</style>
    </section>
  );
}
