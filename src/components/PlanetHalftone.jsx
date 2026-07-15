import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

export default function PlanetHalftone({ size = 180, cellSize = 5, tint = '232, 223, 200', bands = false }) {
  const canvasRef = useRef();

  useEffect(() => {
    const W = size;
    const H = size;
    const offscreen = document.createElement('canvas');
    offscreen.width = W;
    offscreen.height = H;
    const offCtx = offscreen.getContext('2d');

    offCtx.clearRect(0, 0, W, H);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, W, H);

    const cx = W / 2;
    const cy = H / 2;
    const r = W * 0.42;

    const grad = offCtx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.6, '#999999');
    grad.addColorStop(1, '#1a1a1a');

    offCtx.save();
    offCtx.beginPath();
    offCtx.arc(cx, cy, r, 0, Math.PI * 2);
    offCtx.clip();
    offCtx.fillStyle = grad;
    offCtx.fillRect(0, 0, W, H);

    if (bands) {
      const bandCount = 7;
      for (let i = 0; i < bandCount; i++) {
        const bandY = (H / bandCount) * i;
        offCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.18)';
        offCtx.fillRect(0, bandY, W, H / bandCount);
      }
    }
    offCtx.restore();

    const canvas = canvasRef.current;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, W, H, cellSize, tint);
  }, [size, cellSize, tint, bands]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, display: 'block' }}
    />
  );
}