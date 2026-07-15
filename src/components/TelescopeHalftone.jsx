import { useRef, useEffect } from 'react';
import { renderHalftone } from '../utils/halftone';

const WIDTH = 140;
const HEIGHT = 200;
const CELL = 4;

function drawTelescope(ctx) {
  ctx.fillStyle = '#cfc6ad';

  // tripod legs
  ctx.beginPath();
  ctx.moveTo(50, 200); ctx.lineTo(65, 130); ctx.lineTo(72, 130); ctx.lineTo(60, 200);
  ctx.closePath(); ctx.fill();

  ctx.beginPath();
  ctx.moveTo(90, 200); ctx.lineTo(75, 130); ctx.lineTo(82, 130); ctx.lineTo(100, 200);
  ctx.closePath(); ctx.fill();

  ctx.beginPath();
  ctx.moveTo(70, 200); ctx.lineTo(70, 128); ctx.lineTo(78, 128); ctx.lineTo(80, 200);
  ctx.closePath(); ctx.fill();

  // mount hub
  ctx.beginPath();
  ctx.ellipse(74, 128, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // main tube, angled upward
  ctx.save();
  ctx.translate(74, 122);
  ctx.rotate(-0.65);
  ctx.beginPath();
  ctx.roundRect(-14, -95, 28, 100, 6);
  ctx.fill();
  ctx.restore();

  // eyepiece
  ctx.save();
  ctx.translate(74, 122);
  ctx.rotate(-0.65);
  ctx.beginPath();
  ctx.roundRect(-8, 2, 16, 18, 3);
  ctx.fill();
  ctx.restore();
}

export default function TelescopeHalftone({ width = 100, tint = '139, 143, 158', opacity = 1 }) {
  const canvasRef = useRef();

  useEffect(() => {
    const offscreen = document.createElement('canvas');
    offscreen.width = WIDTH;
    offscreen.height = HEIGHT;
    const offCtx = offscreen.getContext('2d');
    offCtx.clearRect(0, 0, WIDTH, HEIGHT);
    offCtx.fillStyle = '#000000';
    offCtx.fillRect(0, 0, WIDTH, HEIGHT);
    drawTelescope(offCtx);

    const canvas = canvasRef.current;
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    renderHalftone(offCtx, ctx, WIDTH, HEIGHT, CELL, tint);
  }, [tint]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height: (width * HEIGHT) / WIDTH, display: 'block', opacity }}
    />
  );
}