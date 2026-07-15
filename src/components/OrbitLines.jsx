export default function OrbitLines() {
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        opacity: 0.4, pointerEvents: 'none'
      }}
    >
      <ellipse cx="500" cy="480" rx="420" ry="160" fill="none" stroke="#C9A961" strokeWidth="1.1" />
      <ellipse cx="500" cy="480" rx="330" ry="115" fill="none" stroke="#C9A961" strokeWidth="1.1" />
      <ellipse cx="500" cy="480" rx="240" ry="75" fill="none" stroke="#C9A961" strokeWidth="1.1" />
    </svg>
  );
}