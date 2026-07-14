import { useReducedMotion } from '../hooks/useReducedMotion';

export function LiquidBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="liquid-background" aria-hidden="true">
      {/* Base gradient */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -3,
          background: 'linear-gradient(135deg, #FFF7FB 0%, #FFEAF4 44%, #FFF8F1 100%)',
        }}
      />

      {/* Blob container */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -2,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {/* Pink blob */}
        <div
          className="blob blob-1"
          style={{
            position: 'absolute',
            top: '-120px',
            left: '-120px',
            width: '560px',
            height: '560px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(244, 114, 182, 0.26) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animation: reducedMotion ? 'none' : 'blob-float-1 22s ease-in-out infinite alternate',
          }}
        />

        {/* Peach blob */}
        <div
          className="blob blob-2"
          style={{
            position: 'absolute',
            top: '18%',
            right: '-180px',
            width: '620px',
            height: '620px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(253, 186, 116, 0.22) 0%, transparent 70%)',
            filter: 'blur(110px)',
            animation: reducedMotion ? 'none' : 'blob-float-2 26s ease-in-out infinite alternate',
          }}
        />

        {/* Cream/Soft pink blob */}
        <div
          className="blob blob-3"
          style={{
            position: 'absolute',
            bottom: '20%',
            left: '-100px',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(251, 207, 232, 0.30) 0%, transparent 70%)',
            filter: 'blur(90px)',
            animation: reducedMotion ? 'none' : 'blob-float-3 24s ease-in-out infinite alternate',
          }}
        />
        
        {/* Fourth blob removed or made transparent */}
      </div>

      {/* Noise overlay — SVG-based */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: -1,
          opacity: 0.02,
          pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />
    </div>
  );
}
