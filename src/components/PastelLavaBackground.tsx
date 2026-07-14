import { memo } from 'react';

/**
 * PastelLavaBackground
 *
 * A pure-CSS lava-lamp effect tuned to the portfolio's pink-pastel palette.
 * Four organic blobs drift inside a heavily-blurred container to produce a
 * metaball-style fusion effect without canvas or JS animation loops.
 *
 * Two soft ambient-glow pools sit outside the blurred field to add subtle
 * colour zoning around the hero and footer areas.
 *
 * Rendered once at the top of App, behind all content (z-index 0).
 * pointer-events: none ensures zero interference with user interaction.
 */
export const PastelLavaBackground = memo(function PastelLavaBackground() {
  return (
    <div className="pastel-lava-background" aria-hidden="true">
      {/* Blurred field – blobs merge here into organic metaball shapes */}
      <div className="lava-field">
        <span className="lava-blob lava-blob-1" />
        <span className="lava-blob lava-blob-2" />
        <span className="lava-blob lava-blob-3" />
        <span className="lava-blob lava-blob-4" />
      </div>

      {/* Ambient glow pools – outside the blurred field, very soft */}
      <div className="lava-glow lava-glow-1" />
      <div className="lava-glow lava-glow-2" />
    </div>
  );
});
