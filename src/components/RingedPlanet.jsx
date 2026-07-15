import PlanetHalftone from './PlanetHalftone';

export default function RingedPlanet({ size = 120, cellSize = 4, tint = '222, 178, 122' }) {
  return (
    <div style={{ position: 'relative', width: size * 1.9, height: size }}>
      <svg
        viewBox="0 0 100 100"
        style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '60%', opacity: 0.55 }}
      >
        <ellipse cx="50" cy="50" rx="48" ry="12" fill="none" stroke="#C9A961" strokeWidth="2.5" />
        <ellipse cx="50" cy="50" rx="40" ry="9.5" fill="none" stroke="#C9A961" strokeWidth="1.5" />
      </svg>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 1 }}>
        <PlanetHalftone size={size} cellSize={cellSize} tint={tint} bands={false} />
      </div>
    </div>
  );
}