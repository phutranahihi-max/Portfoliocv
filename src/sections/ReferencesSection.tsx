import { BookOpen, AlertCircle } from 'lucide-react';
import { references } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';

export function ReferencesSection() {
  const containerRef = useIntersectionReveal();

  return (
    <section className="section" ref={containerRef} aria-label="Tài liệu tham khảo và liêm chính học thuật">
      <div className="container">
        <div className="reveal">
          <p className="section-eyebrow">TÀI LIỆU THAM KHẢO</p>
          <h2 className="section-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Nguồn tài liệu đã sử dụng
          </h2>
        </div>

        {/* References list */}
        <div className="glass-card reveal" style={{ padding: '32px', marginTop: '32px', position: 'relative', zIndex: 1 }}>
          {references.length > 0 ? (
            <ol style={{ listStyle: 'decimal', paddingLeft: '24px', position: 'relative', zIndex: 2 }}>
              {references.map((ref, i) => (
                <li
                  key={i}
                  style={{
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                    marginBottom: '16px',
                  }}
                >
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {ref.author} ({ref.year}).
                  </span>{' '}
                  <em>{ref.title}</em>.{' '}
                  {ref.source}.
                  {ref.url && (
                    <>
                      {' '}
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--accent-blue)' }}>
                        {ref.url}
                      </a>
                    </>
                  )}
                  {ref.accessDate && (
                    <span style={{ color: 'var(--text-muted)' }}>
                      {' '}(Truy cập: {ref.accessDate})
                    </span>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '16px',
                padding: '48px',
                textAlign: 'center',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <BookOpen size={42} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9375rem', maxWidth: '420px', lineHeight: 1.6 }}>
                Bổ sung các tài liệu đã sử dụng theo định dạng trích dẫn do giảng viên yêu cầu.
              </p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                Chỉnh sửa tại file <code style={{ background: 'var(--glass-ultra-light)', padding: '2px 8px', borderRadius: '4px' }}>src/data/portfolio.ts</code>
              </p>
            </div>
          )}
        </div>

        {/* AI Disclaimer */}
        <div
          className="glass-card reveal"
          style={{
            padding: '24px 32px',
            marginTop: '24px',
            display: 'flex',
            gap: '16px',
            alignItems: 'flex-start',
            position: 'relative',
            zIndex: 1,
            background: 'var(--glass-ultra-light)'
          }}
        >
          <AlertCircle
            size={24}
            strokeWidth={2}
            style={{
              color: 'var(--accent-blue)',
              flexShrink: 0,
              marginTop: '2px',
              position: 'relative',
              zIndex: 2,
            }}
          />
          <p
            style={{
              fontSize: '0.9375rem',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              position: 'relative',
              zIndex: 2,
              fontWeight: 500,
            }}
          >
            Các công cụ AI được sử dụng với vai trò hỗ trợ. Nội dung cuối cùng đã được người
            thực hiện kiểm tra, chỉnh sửa và chịu trách nhiệm.
          </p>
        </div>
      </div>
    </section>
  );
}
