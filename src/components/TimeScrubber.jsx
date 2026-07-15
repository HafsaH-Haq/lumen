import { useRef, useEffect, useState, useCallback } from 'react';

const TIMELINE = [
  { years: 0, label: 'RIGHT NOW', caption: 'This is your present moment.' },
  { years: 8.6, label: '8.6 YEARS AGO', caption: "Sirius's light began its journey — around when your parents were born." },
  { years: 433, label: '433 YEARS AGO', caption: "Polaris's light left before the Mughal Empire existed." },
  { years: 548, label: '548 YEARS AGO', caption: "Betelgeuse's light left before Columbus sailed." },
  { years: 2600, label: '2,600 YEARS AGO', caption: "Deneb's light left around the founding of Rome." },
  { years: 2500000, label: '2.5 MILLION YEARS AGO', caption: "Andromeda's light left before humans were human." },
];

const STAR_COUNT = 260;

// Fixed five-point constellation, revealed together once the scrubber passes this tier
const CONSTELLATION_TIER = 2;
const CONSTELLATION = [
  { x: 150, y: 120 },
  { x: 280, y: 75 },
  { x: 420, y: 150 },
  { x: 540, y: 85 },
  { x: 670, y: 135 },
];

export default function TimeScrubber() {
  const canvasRef = useRef();
  const starsRef = useRef([]);
  const conOpacityRef = useRef(0);
  const [index, setIndex] = useState(0);
  const animRef = useRef();

  useEffect(() => {
    const w = 1000;
    const h = 500;
    starsRef.current = Array.from({ length: STAR_COUNT }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: Math.random() * 1.8 + 0.5,
      tier: Math.floor(Math.random() * TIMELINE.length),
      opacity: 0,
    }));
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    let stillAnimating = false;

    // ambient background stars
    starsRef.current.forEach((star) => {
      const target = star.tier <= index ? 1 : 0;
      const diff = target - star.opacity;
      if (Math.abs(diff) > 0.01) {
        star.opacity += diff * 0.08;
        stillAnimating = true;
      } else {
        star.opacity = target;
      }

      if (star.opacity <= 0.01) return;

      const px = (star.x / 1000) * w;
      const py = (star.y / 500) * h;

      ctx.beginPath();
      ctx.arc(px, py, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 223, 200, ${star.opacity})`;
      ctx.fill();
    });

    // constellation
    const conTarget = index >= CONSTELLATION_TIER ? 1 : 0;
    const conDiff = conTarget - conOpacityRef.current;
    if (Math.abs(conDiff) > 0.01) {
      conOpacityRef.current += conDiff * 0.06;
      stillAnimating = true;
    } else {
      conOpacityRef.current = conTarget;
    }

    const conOpacity = conOpacityRef.current;
    if (conOpacity > 0.01) {
      const points = CONSTELLATION.map((p) => ({
        x: (p.x / 1000) * w,
        y: (p.y / 500) * h,
      }));

      ctx.strokeStyle = `rgba(201, 169, 97, ${conOpacity * 0.7})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();

      points.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 223, 200, ${conOpacity})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 169, 97, ${conOpacity * 0.25})`;
        ctx.fill();
      });
    }

    if (stillAnimating) {
      animRef.current = requestAnimationFrame(draw);
    }
  }, [index]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      draw();
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [draw]);

  useEffect(() => {
    cancelAnimationFrame(animRef.current);
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [index, draw]);

  const current = TIMELINE[index];

  return (
    <div style={{ width: '100%', maxWidth: '900px' }}>
      <div style={{
        position: 'relative',
        width: '100%',
        height: '320px',
        background: 'var(--bg-deep)',
        borderRadius: '4px',
        overflow: 'hidden',
        border: '1px solid rgba(139,143,158,0.2)',
      }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div style={{ textAlign: 'center', margin: '32px 0 24px' }}>
        <p className="mono" style={{ fontSize: '0.75rem', color: 'var(--gold)', letterSpacing: '0.1em', marginBottom: '8px' }}>
          {current.label}
        </p>
        <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', fontWeight: 300 }}>
          {current.caption}
        </p>
      </div>

      <input
        type="range"
        min={0}
        max={TIMELINE.length - 1}
        step={1}
        value={index}
        onChange={(e) => setIndex(Number(e.target.value))}
        style={{
          width: '100%',
          accentColor: '#C9A961',
          cursor: 'pointer',
        }}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
        <span className="mono" style={{ fontSize: '0.65rem' }}>NOW</span>
        <span className="mono" style={{ fontSize: '0.65rem' }}>DRAG TO REWIND</span>
        <span className="mono" style={{ fontSize: '0.65rem' }}>2.5M YEARS AGO</span>
      </div>
    </div>
  );
}