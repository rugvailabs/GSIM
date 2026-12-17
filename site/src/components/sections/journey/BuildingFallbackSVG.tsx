// Static-capable fallback for devices without WebGL — same stage data,
// same activeStage prop contract as BuildingScene, just rendered as a flat
// line-art elevation instead of a 3D scene.
const MUTED = 'stroke-[#D8D2C2]';
const BUILT = 'stroke-[#F9AB10]';
const MUTED_FILL = 'fill-[#D8D2C2]';
const BUILT_FILL = 'fill-[#F9AB10]';

export function BuildingFallbackSVG({activeStage}: {activeStage: number}) {
  const built = (index: number) => activeStage >= index;
  const cls = (index: number) => `transition-colors duration-500 ${built(index) ? BUILT : MUTED}`;

  return (
    <svg viewBox="0 0 240 680" width="100%" aria-hidden="true" className="block max-h-[640px]">
      {/* 01 Foundation */}
      <g className={cls(0)} fill="none" strokeWidth="3">
        <rect x="30" y="600" width="180" height="18" />
        <line x1="45" y1="618" x2="35" y2="636" />
        <line x1="85" y1="618" x2="75" y2="636" />
        <line x1="125" y1="618" x2="115" y2="636" />
        <line x1="165" y1="618" x2="155" y2="636" />
        <line x1="205" y1="618" x2="195" y2="636" />
      </g>

      {/* 02 Structural Framework */}
      <g className={cls(1)} fill="none" strokeWidth="3">
        <line x1="50" y1="600" x2="50" y2="200" />
        <line x1="120" y1="600" x2="120" y2="200" />
        <line x1="190" y1="600" x2="190" y2="200" />
      </g>

      {/* 03 Floor Slabs */}
      <g className={cls(2)} fill="none" strokeWidth="3">
        <line x1="35" y1="470" x2="205" y2="470" />
        <line x1="35" y1="335" x2="205" y2="335" />
      </g>

      {/* 04 Walls & Building Envelope */}
      <g className={cls(3)} fill="none" strokeWidth="3">
        <rect x="30" y="200" width="180" height="400" />
      </g>

      {/* 05 Interior Surfaces */}
      <g className={cls(4)} fill="none" strokeWidth="2.5">
        <rect x="52" y="230" width="30" height="36" />
        <rect x="158" y="230" width="30" height="36" />
        <rect x="52" y="365" width="30" height="36" />
        <rect x="158" y="365" width="30" height="36" />
        <rect x="100" y="520" width="40" height="80" />
      </g>

      {/* 06 Final Finishing — roof + driveway pavers */}
      <g className={cls(5)} fill="none" strokeWidth="3" strokeLinejoin="round">
        <path d="M 20 200 L 120 110 L 220 200" />
        <g className={built(5) ? BUILT_FILL : MUTED_FILL}>
          <rect x="10" y="640" width="30" height="10" />
          <rect x="50" y="640" width="30" height="10" />
          <rect x="90" y="640" width="30" height="10" />
          <rect x="130" y="640" width="30" height="10" />
          <rect x="170" y="640" width="30" height="10" />
          <rect x="210" y="640" width="20" height="10" />
        </g>
      </g>
    </svg>
  );
}
