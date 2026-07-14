import * as LucideIcons from 'lucide-react';
import { summaryCards } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export function SummarySection() {
  const containerRef = useIntersectionReveal({ staggerDelay: 70 });

  return (
    <section id="tong-ket" className="section" ref={containerRef}>
      <div className="container">
        <div className="reveal" style={{ maxWidth: '800px' }}>
          <p className="section-eyebrow">TỔNG KẾT HÀNH TRÌNH</p>
          <h2 className="section-title">Những điều em học được</h2>
          <p className="section-description">
            Portfolio không chỉ là nơi lưu trữ bài tập mà còn giúp em nhìn lại quá trình phát
            triển kỹ năng số của bản thân.
          </p>
        </div>

        {/* Summary Bento Grid */}
        <div className="summary-grid reveal" style={{ marginTop: 'var(--space-8)' }}>
          {summaryCards.map((card, index) => {
            const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; strokeWidth?: number }>>)[card.icon] || LucideIcons.Star;

            // Make the first card span 2 columns on desktop for bento effect
            const isWide = index === 0;

            return (
              <div
                key={card.id}
                className={`summary-card glass-card ${isWide ? 'summary-card--wide' : ''}`}
                style={{
                  padding: '32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  transition: 'transform var(--duration-hover) var(--ease-out-expo), box-shadow var(--duration-hover) var(--ease-out-expo)',
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-indigo))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    flexShrink: 0,
                    position: 'relative',
                    zIndex: 2,
                    boxShadow: 'var(--shadow-blue)',
                  }}
                >
                  <IconComponent size={24} strokeWidth={2} />
                </div>

                <div style={{ position: 'relative', zIndex: 2 }}>
                  <h3
                    style={{
                      fontSize: 'var(--font-size-card-title)',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      lineHeight: 'var(--line-height-card-title)',
                      marginBottom: '12px',
                    }}
                  >
                    {card.title}
                  </h3>

                  {/* Content or skills list */}
                  {card.id === 'skills' && 'skills' in card ? (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px',
                      }}
                    >
                      {(card as typeof summaryCards[2]).skills.map((skill) => (
                        <span
                          key={skill}
                          className="glass-pill"
                          style={{
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            padding: '6px 14px',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p
                      style={{
                        fontSize: '1rem',
                        lineHeight: 1.6,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {card.content}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .summary-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 768px) {
          .summary-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .summary-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 28px;
          }
          .summary-card--wide {
            grid-column: span 2;
          }
        }
        
        .summary-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 28px 76px rgba(236, 72, 153, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.92);
        }
      `}</style>
    </section>
  );
}
