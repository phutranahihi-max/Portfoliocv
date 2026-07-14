import { useEffect, useRef, useCallback } from 'react';
import { X, ArrowUpRight, ChevronRight, FileText, ImageIcon, List, Code, Table } from 'lucide-react';
import type { Project } from '../data/projects';
import { isPlaceholder } from '../data/portfolio';

interface ProjectDetailProps {
  project: Project;
  onClose: () => void;
}

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus trap and escape handling
  useEffect(() => {
    closeButtonRef.current?.focus();
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const getDetailIcon = useCallback((type?: string) => {
    switch (type) {
      case 'image': return <ImageIcon size={18} />;
      case 'list': return <List size={18} />;
      case 'code': return <Code size={18} />;
      case 'table': return <Table size={18} />;
      default: return <FileText size={18} />;
    }
  }, []);

  return (
    <div
      className="project-detail-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết bài tập ${project.id}: ${project.title}`}
      ref={dialogRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        display: 'flex',
        justifyContent: 'center',
        overflowY: 'auto',
        animation: 'fade-in var(--duration-dialog) var(--ease-out-expo)',
      }}
    >
      {/* Backdrop */}
      <div
        className="project-detail-backdrop"
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(88, 40, 62, 0.28)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />

      {/* Content */}
      <div
        className="glass-card--strong"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '960px',
          margin: 'calc(var(--header-height) + 24px) 18px 64px',
          padding: '48px',
          zIndex: 1,
          animation: 'reveal var(--duration-dialog) var(--ease-out-expo) forwards',
        }}
      >
        {/* Close button */}
        <button
          className="project-detail-close"
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Đóng chi tiết"
          style={{
            position: 'absolute',
            top: '24px',
            right: '24px',
            width: '44px',
            height: '44px',
            borderRadius: '999px',
            background: 'var(--glass-light)',
            border: '1px solid var(--glass-border-soft)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            zIndex: 10,
            color: 'var(--text-primary)',
            transition: 'background var(--duration-hover) ease',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--glass-medium)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'var(--glass-light)'}
        >
          <X size={20} />
        </button>

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '32px', position: 'relative', zIndex: 2 }}>
          <ol style={{ display: 'flex', alignItems: 'center', gap: '8px', listStyle: 'none', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <li>
              <button
                onClick={onClose}
                style={{ color: 'var(--accent-blue)', fontWeight: 600, cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
              >
                Dự án
              </button>
            </li>
            <li><ChevronRight size={14} /></li>
            <li style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Bài {String(project.id).padStart(2, '0')}</li>
          </ol>
        </nav>

        {/* Header gradient representing the project */}
        <div
          style={{
            width: '100%',
            height: '140px',
            borderRadius: '24px',
            background: `linear-gradient(135deg, ${project.gradientFrom || '#F28DB6'}, ${project.gradientTo || '#D94D88'})`,
            marginBottom: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 2,
            boxShadow: 'inset 0 2px 10px rgba(255,255,255,0.4)',
          }}
        >
          <span style={{ 
            fontFamily: 'Georgia, serif', 
            fontStyle: 'italic', 
            fontSize: '4rem', 
            fontWeight: 800, 
            color: 'rgba(255,255,255,0.4)' 
          }}>
            {String(project.id).padStart(2, '0')}
          </span>
        </div>

        {/* Title area */}
        <div style={{ position: 'relative', zIndex: 2, marginBottom: '48px', maxWidth: '800px' }}>
          <h2 style={{ 
            fontSize: 'var(--font-size-section)', 
            fontWeight: 720, 
            lineHeight: 1.04, 
            letterSpacing: '-0.03em', 
            color: '#4A2533', 
            marginBottom: '16px' 
          }}>
            {project.title}
          </h2>
          <p style={{ 
            fontSize: '1.125rem', 
            fontWeight: 600, 
            color: 'var(--accent-blue)', 
            marginBottom: '24px' 
          }}>
            {project.subtitle}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="glass-pill"
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  padding: '4px 12px',
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Table of contents */}
        <div
          className="glass-card"
          style={{ padding: '32px', marginBottom: '64px', position: 'relative', zIndex: 2 }}
        >
          <p style={{ fontSize: '1rem', fontWeight: 700, color: '#4A2533', marginBottom: '16px' }}>
            Mục lục
          </p>
          <ol style={{ listStyle: 'decimal', paddingLeft: '24px' }}>
            {project.details.map((d, i) => (
              <li key={i} style={{ fontSize: '0.9375rem', color: 'var(--text-secondary)', marginBottom: '8px', lineHeight: 1.6 }}>
                <a
                  href={`#detail-${i}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(`detail-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  style={{ color: 'var(--accent-blue)', textDecoration: 'none', fontWeight: 500 }}
                  onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                >
                  {d.heading}
                </a>
              </li>
            ))}
          </ol>
        </div>

        {/* Detail sections */}
        <div className="prose project-detail-prose" style={{ position: 'relative', zIndex: 2, color: '#7A5A68' }}>
          {project.details.map((detail, index) => (
            <div key={index} id={`detail-${index}`} style={{ marginBottom: '56px' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: 0 }}>
                <span style={{ color: 'var(--accent-blue)', display: 'flex' }}>
                  {getDetailIcon(detail.type)}
                </span>
                {detail.heading}
              </h3>

              {/* Content or placeholder */}
              {detail.content && !isPlaceholder(detail.content) ? (
                <p>{detail.content}</p>
              ) : detail.type === 'list' && detail.items && detail.items.length > 0 ? (
                <ul>
                  {detail.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              ) : detail.placeholder ? (
                <div
                  style={{
                    padding: '32px',
                    borderRadius: '20px',
                    border: '2px dashed var(--glass-border-soft)',
                    background: 'var(--glass-ultra-light)',
                    color: 'var(--text-muted)',
                    fontSize: '0.9375rem',
                    textAlign: 'center',
                  }}
                >
                  {detail.type === 'image' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                      <ImageIcon size={36} strokeWidth={1.5} style={{ opacity: 0.5 }} />
                      <span>Sẽ cập nhật — {detail.placeholder}</span>
                    </div>
                  ) : (
                    <span>{detail.placeholder}</span>
                  )}
                </div>
              ) : (
                <div
                  style={{
                    padding: '32px',
                    borderRadius: '20px',
                    border: '2px dashed var(--glass-border-soft)',
                    background: 'var(--glass-ultra-light)',
                    color: 'var(--text-muted)',
                    fontSize: '0.9375rem',
                    textAlign: 'center',
                  }}
                >
                  Nội dung sẽ được cập nhật
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom actions */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            paddingTop: '40px',
            borderTop: '1px solid rgba(236, 72, 153, 0.16)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <button className="btn btn-glass btn-pill" onClick={onClose}>
            ← Quay lại danh sách
          </button>

          {!isPlaceholder(project.driveUrl) && (
            <a
              href={project.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-pill"
            >
              Mở Google Drive
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
      
      <style>{`
        @media (max-width: 768px) {
          .glass-card--strong {
            padding: 24px !important;
            margin: calc(var(--header-height) + 16px) 12px 32px !important;
          }
        }

        .project-detail-overlay .glass-card--strong {
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.88), rgba(255, 240, 247, 0.82)) !important;
          border: 1px solid rgba(255, 255, 255, 0.86) !important;
          box-shadow: 0 32px 100px rgba(236, 72, 153, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.95) !important;
        }
        
        .project-detail-prose h3 {
          color: #4A2533 !important;
        }
        .project-detail-prose strong {
          color: #4A2533 !important;
        }
      `}</style>
    </div>
  );
}
