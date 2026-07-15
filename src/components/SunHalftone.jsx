import PlanetHalftone from './PlanetHalftone';

export default function SunHalftone({ size = 200, cellSize = 5 }) {
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg
        viewBox="0 0 200 200"
        style={{
          position: 'absolute', top: -40, left: -40,
          width: size + 80, height: size + 80, opacity: 0.4
        }}
      >
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const x1 = 100 + Math.cos(angle) * 70;
          const y1 = 100 + Math.sin(angle) * 70;
          const x2 = 100 + Math.cos(angle) * 95;
          const y2 = 100 + Math.sin(angle) * 95;
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#E8C77A" strokeWidth="1.4" />
          );
        })}
      </svg>
      <div style={{ filter: 'drop-shadow(0 0 20px rgba(232,199,122,0.5))' }}>
        <PlanetHalftone size={size} cellSize={cellSize} tint="232, 199, 122" bands={false} />
      </div>
    </div>
  );
}