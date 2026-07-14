import { useState, useEffect, useRef } from 'react';
import { Menu, X, ExternalLink, MessageSquare } from 'lucide-react';
import { owner, getInitials, isPlaceholder } from '../data/portfolio';
import type { SectionId } from '../hooks/useActiveSection';

interface HeaderProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId | 'drive' | 'feedback'; label: string }[] = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'tong-ket', label: 'Tổng kết' },
];

export function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
  const navRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  // Update active indicator position
  useEffect(() => {
    if (!navRef.current) return;
    const activeEl = navRef.current.querySelector(`[data-section="${activeSection}"]`) as HTMLElement;
    if (activeEl) {
      setIndicatorStyle({
        left: activeEl.offsetLeft + 'px',
        width: activeEl.offsetWidth + 'px',
        opacity: 1,
      });
    }
  }, [activeSection]);

  // Close mobile menu on escape
  useEffect(() => {
    if (!mobileOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileOpen]);

  // Trap focus in mobile menu
  useEffect(() => {
    if (!mobileOpen || !menuRef.current) return;
    const focusable = menuRef.current.querySelectorAll<HTMLElement>(
      'a, button, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length > 0) focusable[0].focus();
  }, [mobileOpen]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent, id: SectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    requestAnimationFrame(() => {
      onNavigate(id);
    });
  };

  const initials = getInitials(owner.fullName);
  const displayName = isPlaceholder(owner.fullName)
    ? 'Portfolio'
    : owner.fullName.split(' ').slice(-1)[0];

  return (
    <>
      <header
        className="glass-nav"
        role="banner"
        style={{
          position: 'fixed',
          top: '18px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          width: 'min(calc(100% - 36px), 1080px)',
          minHeight: '68px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 10px 8px 18px',
        }}
      >
        {/* Logo / Monogram */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', flexShrink: 0 }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-indigo))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.875rem',
              letterSpacing: '-0.02em',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {initials}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2, position: 'relative', zIndex: 2 }}>
            <span style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
              {displayName}
            </span>
            <span style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontWeight: 500 }}>
              Digital Portfolio
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          aria-label="Menu chính"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
            position: 'relative',
            padding: '4px',
            borderRadius: '999px',
            zIndex: 2,
          }}
          className="desktop-nav"
        >
          {/* Active indicator */}
          <div
            className="nav-indicator"
            style={{
              position: 'absolute',
              top: '4px',
              bottom: '4px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #F472B6 0%, #EC4899 55%, #FB7185 100%)',
              boxShadow: '0 10px 26px rgba(236, 72, 153, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.35)',
              transition: 'all var(--duration-nav) var(--ease-out-expo)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              opacity: 0,
              ...indicatorStyle,
            }}
          />

          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              data-section={item.id}
              onClick={(e) => handleNavClick(e, item.id as SectionId)}
              aria-current={activeSection === item.id ? 'page' : undefined}
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '8px 16px',
                borderRadius: '999px',
                fontSize: 'var(--font-size-caption)',
                fontWeight: 600,
                color: activeSection === item.id ? '#FFFFFF' : '#7A5A68',
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all var(--duration-hover) var(--ease-out-expo)',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.color = '#4A2533';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== item.id) {
                  e.currentTarget.style.color = '#7A5A68';
                }
              }}
            >
              {item.label}
            </button>
          ))}

          <div style={{ width: '1px', height: '24px', background: 'var(--glass-border)', margin: '0 8px' }} />

          {/* External links */}
          {!isPlaceholder(owner.googleDriveUrl) && (
            <a
              href={owner.googleDriveUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '8px 12px',
                borderRadius: '999px',
                fontSize: 'var(--font-size-caption)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
                transition: 'color var(--duration-hover) ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              <ExternalLink size={14} />
              Drive
            </a>
          )}

          {!isPlaceholder(owner.googleFormUrl) && (
            <a
              href={owner.googleFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                zIndex: 1,
                padding: '8px 12px',
                borderRadius: '999px',
                fontSize: 'var(--font-size-caption)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                textDecoration: 'none',
                transition: 'color var(--duration-hover) ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
            >
              <MessageSquare size={14} />
              Phản hồi
            </a>
          )}
        </nav>

        {/* Right side: Mobile toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0, position: 'relative', zIndex: 2 }}>
          <button
            ref={toggleBtnRef}
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              background: 'var(--glass-light)',
              border: '1px solid var(--glass-border-soft)',
              color: 'var(--text-primary)'
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="mobile-menu fade-in"
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-label="Menu điều hướng"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            paddingTop: '96px',
          }}
        >
          {/* Backdrop */}
          <div
            onClick={() => setMobileOpen(false)}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.3)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          />

          {/* Menu content */}
          <div
            className="glass-card"
            style={{
              position: 'relative',
              margin: '0 18px',
              padding: '24px 20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              zIndex: 1,
              animation: 'reveal var(--duration-dialog) var(--ease-out-expo) forwards',
            }}
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={(e) => handleNavClick(e, item.id as SectionId)}
                aria-current={activeSection === item.id ? 'page' : undefined}
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  textAlign: 'left',
                  color: activeSection === item.id ? '#fff' : 'var(--text-primary)',
                  background: activeSection === item.id
                    ? 'linear-gradient(135deg, #F472B6 0%, #EC4899 55%, #FB7185 100%)'
                    : 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  minHeight: '48px',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {item.label}
              </button>
            ))}

            <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border-soft)', margin: '12px 0' }} />

            {!isPlaceholder(owner.googleDriveUrl) && (
              <a
                href={owner.googleDriveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textDecoration: 'none',
                  minHeight: '48px',
                }}
              >
                <ExternalLink size={18} />
                Google Drive
              </a>
            )}

            {!isPlaceholder(owner.googleFormUrl) && (
              <a
                href={owner.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  textDecoration: 'none',
                  minHeight: '48px',
                }}
              >
                <MessageSquare size={18} />
                Gửi phản hồi
              </a>
            )}
          </div>
        </div>
      )}

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }

        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
