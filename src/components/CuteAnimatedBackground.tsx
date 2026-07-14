import { memo } from 'react';

// Sparkle SVG component
const SparkleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0C12 0 12 10.5 24 12C12 13.5 12 24 12 24C12 24 12 13.5 0 12C12 10.5 12 0 12 0Z" fill="currentColor"/>
  </svg>
);

// Heart SVG component
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"/>
  </svg>
);

const sparkles = [
  { id: 1, top: '15%', left: '10%', size: '8px', color: '#FBCFE8', opacity: 0.55, delay: '0s', duration: '3.5s' },
  { id: 2, top: '8%', right: '20%', size: '6px', color: '#FFFFFF', opacity: 0.65, delay: '1s', duration: '4s' },
  { id: 3, top: '25%', right: '15%', size: '10px', color: '#FFF7ED', opacity: 0.60, delay: '0.5s', duration: '3.2s' },
  { id: 4, top: '40%', left: '5%', size: '7px', color: '#F9A8D4', opacity: 0.45, delay: '2s', duration: '4.5s' },
  { id: 5, top: '45%', right: '8%', size: '5px', color: '#FFFFFF', opacity: 0.65, delay: '1.5s', duration: '3.8s' },
  { id: 6, top: '60%', left: '15%', size: '9px', color: '#FBCFE8', opacity: 0.55, delay: '0.8s', duration: '5s' },
  { id: 7, top: '75%', right: '12%', size: '6px', color: '#FFF7ED', opacity: 0.60, delay: '2.5s', duration: '3.6s' },
  { id: 8, top: '85%', left: '20%', size: '8px', color: '#F9A8D4', opacity: 0.45, delay: '1.2s', duration: '4.2s' },
  { id: 9, top: '92%', right: '25%', size: '10px', color: '#FFFFFF', opacity: 0.65, delay: '0.2s', duration: '3.9s' },
  { id: 10, top: '30%', left: '25%', size: '5px', color: '#FBCFE8', opacity: 0.55, delay: '3s', duration: '4.8s' },
];

const hearts = [
  { id: 1, top: '20%', right: '28%', size: '16px', color: 'rgba(244, 114, 182, 0.24)', delay: '0s', duration: '15s' },
  { id: 2, top: '50%', left: '12%', size: '20px', color: 'rgba(251, 207, 232, 0.34)', delay: '2s', duration: '18s' },
  { id: 3, top: '78%', right: '18%', size: '14px', color: 'rgba(236, 72, 153, 0.18)', delay: '5s', duration: '16s' },
  { id: 4, top: '85%', left: '8%', size: '18px', color: 'rgba(244, 114, 182, 0.20)', delay: '1s', duration: '19s' },
];

export const CuteAnimatedBackground = memo(function CuteAnimatedBackground() {
  return (
    <div className="cute-background" aria-hidden="true">
      <span className="blob blob-1"></span>
      <span className="blob blob-2"></span>
      <span className="blob blob-3"></span>
      <span className="blob blob-4"></span>

      {sparkles.map((s) => (
        <span
          key={`sparkle-${s.id}`}
          className="sparkle hidden-mobile" // optional: you can write a CSS class to hide some on mobile if desired, though we're mostly relying on rendering a small number
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            color: s.color,
            animation: `sparkleTwinkle ${s.duration} ease-in-out ${s.delay} infinite`,
            opacity: s.opacity,
          }}
        >
          <SparkleIcon />
        </span>
      ))}

      {hearts.map((h) => (
        <span
          key={`heart-${h.id}`}
          className="heart hidden-mobile-small"
          style={{
            top: h.top,
            left: h.left,
            right: h.right,
            width: h.size,
            height: h.size,
            color: h.color,
            animation: `heartFloat ${h.duration} ease-in-out ${h.delay} infinite alternate`,
          }}
        >
          <HeartIcon />
        </span>
      ))}
      
      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile:nth-child(even) {
            display: none !important;
          }
          .hidden-mobile-small:nth-child(n+3) {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
});
