// Film grain. The noise is a small seamless SVG tile repeated as a background, so the
// browser rasterises it once; a full-screen feTurbulence filter (the previous version,
// at 5x the viewport) made every repaint and the palette cross-fade stutter.
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">' +
    '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch"/>' +
    '<feColorMatrix type="saturate" values="0"/></filter>' +
    '<rect width="100%" height="100%" filter="url(#n)"/></svg>',
)}")`;

const GrainOverlay = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden opacity-[0.05] mix-blend-soft-light">
      <div className="animate-grain absolute -inset-[200px]" style={{ backgroundImage: NOISE }} />

      <style>{`
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-40px, -40px); }
          20% { transform: translate(40px, 40px); }
          30% { transform: translate(-80px, 40px); }
          40% { transform: translate(40px, -80px); }
          50% { transform: translate(-40px, 80px); }
          60% { transform: translate(80px, 40px); }
          70% { transform: translate(-80px, -40px); }
          80% { transform: translate(40px, 80px); }
          90% { transform: translate(-40px, -80px); }
        }
        .animate-grain {
          animation: grain 1s steps(10) infinite;
        }
      `}</style>
    </div>
  );
};

export default GrainOverlay;
