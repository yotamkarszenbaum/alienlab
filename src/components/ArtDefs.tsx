// Shared SVG definitions for every drawing in the game, rendered once.
// "item-shade" gives all item drawings the same soft, rounded look, lit from
// the top-left: a shine along the upper inner edge and a soft shadow along the
// lower one, inside the ink outline so the outlines stay crisp.
export function ArtDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <defs>
        <filter id="item-shade" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          {/* work inside the ink outline only, so outlines stay crisp */}
          <feMorphology in="SourceAlpha" operator="erode" radius="2.6" result="inner" />
          {/* shine along the top-left inner edge */}
          <feOffset in="inner" dx="4" dy="5" result="downRight" />
          <feComposite in="inner" in2="downRight" operator="out" result="rimLight" />
          <feGaussianBlur in="rimLight" stdDeviation="2.2" result="rimLightBlur" />
          <feFlood floodColor="#ffffff" floodOpacity=".55" />
          <feComposite in2="rimLightBlur" operator="in" />
          <feComposite in2="inner" operator="in" result="light" />
          {/* soft shadow along the bottom-right inner edge */}
          <feOffset in="inner" dx="-4" dy="-6" result="upLeft" />
          <feComposite in="inner" in2="upLeft" operator="out" result="rimShade" />
          <feGaussianBlur in="rimShade" stdDeviation="2.6" result="rimShadeBlur" />
          <feFlood floodColor="#2b2350" floodOpacity=".24" />
          <feComposite in2="rimShadeBlur" operator="in" />
          <feComposite in2="inner" operator="in" result="shade" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="shade" />
            <feMergeNode in="light" />
          </feMerge>
        </filter>
      </defs>
    </svg>
  );
}
