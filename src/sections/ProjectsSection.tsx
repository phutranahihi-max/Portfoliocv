import { ArrowUpRight, FolderOpen, SearchCheck, MessageSquareText, UsersRound, Sparkles, ShieldCheck } from 'lucide-react';
import { projects } from '../data/projects';
import { isPlaceholder } from '../data/portfolio';
import { useIntersectionReveal } from '../hooks/useIntersectionReveal';
import type { SectionId } from '../hooks/useActiveSection';

interface ProjectsSectionProps {
  onNavigate: (id: SectionId) => void;
}

// Map specific icons for each project as requested
const getProjectIcon = (id: number) => {
  switch (id) {
    case 1: return <FolderOpen size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    case 2: return <SearchCheck size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    case 3: return <MessageSquareText size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    case 4: return <UsersRound size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    case 5: return <Sparkles size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    case 6: return <ShieldCheck size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
    default: return <FolderOpen size={20} strokeWidth={2} style={{ color: 'var(--project-icon)' }} />;
  }
};

export function ProjectsSection({ onNavigate: _onNavigate }: ProjectsSectionProps) {
  const containerRef = useIntersectionReveal({ staggerDelay: 70 });

  return (
    <>
      <section id="du-an" className="section" ref={containerRef}>
        <div className="container">
          <div className="reveal" style={{ maxWidth: '800px' }}>
            <p className="section-eyebrow">06 BÀI TẬP THÀNH PHẦN</p>
            <h2 className="section-title">Hành trình học tập của em</h2>
            <p className="section-description">
              Mỗi bài tập trình bày mục tiêu, quá trình thực hiện, sản phẩm cuối cùng,
              minh chứng và những điều em học được.
            </p>
          </div>

          <div className="projects-grid reveal" style={{ marginTop: 'var(--space-8)' }}>
            {projects.map((project) => {
              return (
                <div
                  key={project.id}
                  className="project-card"
                >
                  {/* Top section: Number & Title */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                      <span
                        style={{
                          fontFamily: 'Georgia, "Times New Roman", serif',
                          fontStyle: 'italic',
                          fontWeight: 700,
                          fontSize: '1.8rem',
                          color: 'var(--project-number)',
                          lineHeight: 1,
                        }}
                      >
                        {String(project.id).padStart(2, '0')}.
                      </span>
                      {getProjectIcon(project.id)}
                    </div>
                    
                    <h3
                      style={{
                        fontSize: 'var(--font-size-card-title)',
                        fontWeight: 700,
                        lineHeight: 'var(--line-height-card-title)',
                        color: 'var(--project-title)',
                        marginBottom: '12px',
                      }}
                    >
                      {project.title}
                    </h3>
                    
                    <p
                      style={{
                        fontSize: '0.9375rem',
                        lineHeight: 1.6,
                        color: 'var(--project-description)',
                      }}
                    >
                      {project.description}
                    </p>
                  </div>

                  {/* Bottom section: Actions */}
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginTop: 'auto',
                      paddingTop: '32px',
                    }}
                  >
                    <button
                      className="project-btn-detail"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      Chi tiết
                    </button>
                    
                    {!isPlaceholder(project.driveUrl) ? (
                      <a
                        href={project.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-btn-drive"
                        onClick={(e) => e.stopPropagation()}
                      >
                        GG Drive
                        <ArrowUpRight size={16} />
                      </a>
                    ) : (
                      <span className="project-btn-drive project-btn-drive--disabled">
                        Chưa có Drive
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }
        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }
        @media (min-width: 1024px) {
          .projects-grid {
            gap: 28px;
          }
        }
        
        .project-card {
          display: flex;
          flex-direction: column;
          min-height: 245px;
          padding: 28px;
          border-radius: 28px;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.78), rgba(255, 236, 246, 0.68));
          backdrop-filter: blur(24px) saturate(145%);
          -webkit-backdrop-filter: blur(24px) saturate(145%);
          border: 1px solid rgba(255, 255, 255, 0.86);
          box-shadow: 0 18px 52px rgba(236, 72, 153, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.94);
          transition: transform var(--duration-hover) var(--ease-out-expo), 
                      background-color var(--duration-hover) var(--ease-out-expo),
                      border-color var(--duration-hover) var(--ease-out-expo),
                      box-shadow var(--duration-hover) var(--ease-out-expo);
          position: relative;
        }

        /* Highlight overlay */
        .project-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.62) 0%, rgba(255, 255, 255, 0.10) 35%, transparent 58%);
          opacity: 0.55;
          pointer-events: none;
          border-radius: inherit;
          z-index: 0;
        }

        .project-card > div {
          position: relative;
          z-index: 1;
        }

        .project-card:hover {
          transform: translateY(-6px) scale(1.01);
          background: linear-gradient(145deg, rgba(255, 255, 255, 0.92), rgba(255, 225, 241, 0.78));
          border-color: rgba(236, 72, 153, 0.38);
          box-shadow: 0 26px 72px rgba(236, 72, 153, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.96);
        }

        .project-btn-detail {
          display: inline-flex;
          align-items: center;
          justifyContent: center;
          background: rgba(255, 240, 247, 0.92);
          border: 1px solid rgba(244, 114, 182, 0.30);
          color: #C0266C;
          border-radius: 999px;
          min-height: 42px;
          padding: 0 18px;
          font-weight: 600;
          font-size: 0.875rem;
          transition: background var(--duration-hover) ease, border-color var(--duration-hover) ease;
        }

        .project-btn-drive {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #F472B6 0%, #EC4899 55%, #FB7185 100%);
          color: #FFFFFF;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.42);
          box-shadow: 0 10px 26px rgba(236, 72, 153, 0.28);
          min-height: 42px;
          padding: 0 18px;
          font-weight: 600;
          font-size: 0.875rem;
          text-decoration: none;
          transition: transform var(--duration-hover) ease, box-shadow var(--duration-hover) ease;
        }

        .project-btn-drive:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(236, 72, 153, 0.35);
          color: #fff;
        }

        .project-btn-drive--disabled {
          background: var(--glass-medium);
          border: 1px solid var(--glass-border-soft);
          color: var(--text-muted);
          box-shadow: none;
          cursor: not-allowed;
          pointer-events: none;
        }
        
        @supports not (backdrop-filter: blur(1px)) {
          .project-card {
            background: #FAFAFA;
          }
        }
      `}</style>
    </>
  );
}
